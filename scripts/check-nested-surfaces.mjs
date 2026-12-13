// Warns about a bordered, ringed or shadowed surface inside another one (docs/VISUALS.md, "Containers"). Never fails on a finding: it prints warnings and exits 0.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const SKIPPED = ["src/components/ui"];
const SURFACE_TAGS = new Set(["Card", "GlassPanel"]);
// A dialog or sheet restarts the count: what sits inside is on its own page.
const OVERLAY_TAGS = new Set([
	"AlertDialogContent",
	"DialogContent",
	"SheetContent",
	"PopoverContent",
]);
const CONTROL_TAGS = new Set([
	"button",
	"input",
	"textarea",
	"select",
	"summary",
]);

const RADIUS =
	/^rounded-(?:lg|xl|2xl|3xl|\[(?:\d*\.?\d+rem|var\(--radius\))\])$/;
// border-0, ring-0 and shadow-none are no edge.
const EDGE =
	/^(?:border(?:-[1-9]\d*|-\[[1-9]\d*px\])?|ring(?:-[1-9]\d*)?|shadow(?:-(?!none$)\w+)?)$/;
const PADDING = /^p-(?:3|4|5|6|8)$/;

/** One file per entry, each with the reason it may hold a nested surface. */
const ALLOWED = {
	"src/features/landing/components/sections/pwa-section.tsx":
		"owner decision 2026-12-13: install pitch stays in the glass panel",
};

function sourceFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name).replaceAll("\\", "/");

		if (SKIPPED.includes(path)) {
			return [];
		}

		if (entry.isDirectory()) {
			return sourceFiles(path);
		}

		return entry.name.endsWith(".tsx") ? [path] : [];
	});
}

function topLevelInitializers(sourceFile) {
	const initializers = new Map();

	for (const statement of sourceFile.statements) {
		if (!ts.isVariableStatement(statement)) {
			continue;
		}

		for (const declaration of statement.declarationList.declarations) {
			if (ts.isIdentifier(declaration.name) && declaration.initializer) {
				initializers.set(declaration.name.text, declaration.initializer);
			}
		}
	}

	return initializers;
}

function classTokens(node, constants, seen = new Set()) {
	const tokens = [];

	function visit(child) {
		if (
			ts.isStringLiteralLike(child) ||
			ts.isTemplateHead(child) ||
			ts.isTemplateMiddle(child) ||
			ts.isTemplateTail(child)
		) {
			tokens.push(...child.text.split(/\s+/).filter(Boolean));
		} else if (
			ts.isIdentifier(child) &&
			constants.has(child.text) &&
			!seen.has(child.text)
		) {
			seen.add(child.text);
			visit(constants.get(child.text));
		}

		ts.forEachChild(child, visit);
	}

	visit(node);

	return tokens;
}

function openingOf(node) {
	return ts.isJsxElement(node) ? node.openingElement : node;
}

function isSurface(opening, constants) {
	const name = opening.tagName.getText();

	if (SURFACE_TAGS.has(name)) {
		return true;
	}

	if (CONTROL_TAGS.has(name)) {
		return false;
	}

	const classAttribute = opening.attributes.properties.find(
		(attribute) =>
			ts.isJsxAttribute(attribute) && attribute.name.text === "className",
	);

	if (!classAttribute?.initializer) {
		return false;
	}

	// Variant classes (sm:, dark:, hover:) are ignored: only the base look counts.
	const plain = classTokens(classAttribute.initializer, constants).filter(
		(token) => !token.includes(":"),
	);

	return (
		plain.some((token) => RADIUS.test(token)) &&
		plain.some((token) => PADDING.test(token)) &&
		plain.some((token) => EDGE.test(token))
	);
}

function isFunctionLike(node) {
	return (
		ts.isFunctionDeclaration(node) ||
		ts.isFunctionExpression(node) ||
		ts.isArrowFunction(node)
	);
}

// The component a surface is the root of: the element is what the nearest function returns, and that function is a named declaration or a variable initializer.
function componentNameOfRoot(node) {
	let child = node;
	let parent = node.parent;

	while (
		ts.isParenthesizedExpression(parent) ||
		ts.isConditionalExpression(parent) ||
		(ts.isBinaryExpression(parent) &&
			[
				ts.SyntaxKind.AmpersandAmpersandToken,
				ts.SyntaxKind.BarBarToken,
				ts.SyntaxKind.QuestionQuestionToken,
			].includes(parent.operatorToken.kind))
	) {
		child = parent;
		parent = parent.parent;
	}

	let fn;

	if (ts.isArrowFunction(parent) && parent.body === child) {
		fn = parent;
	} else if (ts.isReturnStatement(parent)) {
		fn = parent.parent;

		while (fn && !isFunctionLike(fn)) {
			fn = fn.parent;
		}
	}

	if (!fn) {
		return undefined;
	}

	if (ts.isFunctionDeclaration(fn)) {
		return fn.name?.text;
	}

	return ts.isVariableDeclaration(fn.parent) && ts.isIdentifier(fn.parent.name)
		? fn.parent.name.text
		: undefined;
}

function readFile(file) {
	let text;

	try {
		text = readFileSync(file, "utf8");
	} catch (error) {
		console.warn(`  ${file}  could not be read, skipped (${error.message})`);

		return { nested: [], usages: [], surfaceComponents: [] };
	}

	const sourceFile = ts.createSourceFile(
		file,
		text,
		ts.ScriptTarget.Latest,
		true,
		ts.ScriptKind.TSX,
	);
	const constants = topLevelInitializers(sourceFile);
	const found = { nested: [], usages: [], surfaceComponents: [] };

	function lineOf(node) {
		return sourceFile.getLineAndCharacterOfPosition(node.getStart()).line + 1;
	}

	function visit(node, insideSurface) {
		const isElement = ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node);
		let inside = insideSurface;

		if (isElement) {
			const opening = openingOf(node);
			const name = opening.tagName.getText();

			found.usages.push({ name, line: lineOf(node), insideSurface });

			if (OVERLAY_TAGS.has(name)) {
				inside = false;
			} else if (isSurface(opening, constants)) {
				if (insideSurface) {
					found.nested.push(lineOf(node));
				}

				const component = SURFACE_TAGS.has(name)
					? undefined
					: componentNameOfRoot(node);

				if (component) {
					found.surfaceComponents.push(component);
				}

				inside = true;
			}
		}

		ts.forEachChild(node, (child) => visit(child, inside));
	}

	visit(sourceFile, false);

	return found;
}

const files = new Map(sourceFiles("src").map((file) => [file, readFile(file)]));
const surfaceComponents = new Set(SURFACE_TAGS);

for (const { surfaceComponents: names } of files.values()) {
	for (const name of names) {
		if (name) {
			surfaceComponents.add(name);
		}
	}
}

const real = [];
const allowed = [];
const allowedFiles = new Set();

for (const [file, { nested, usages }] of files) {
	const lines = [
		...nested,
		...usages
			.filter(
				({ name, insideSurface }) =>
					insideSurface && surfaceComponents.has(name),
			)
			.map(({ line }) => line),
	];

	for (const line of [...new Set(lines)].sort((a, b) => a - b)) {
		if (ALLOWED[file]) {
			allowed.push(`${file}:${line}`);
			allowedFiles.add(file);
		} else {
			real.push(`${file}:${line}`);
		}
	}
}

console.warn(
	`Nested surfaces: ${real.length} warnings, ${allowed.length} allowlisted (docs/DEVELOPMENT.md, "Nested surface check")`,
);

for (const entry of real) {
	console.warn(`  ${entry}  surface inside a surface`);
}

for (const [file, reason] of Object.entries(ALLOWED)) {
	if (!allowedFiles.has(file)) {
		console.warn(
			`  ${file}  is on the allowlist but has no nested surface any more, remove it (${reason})`,
		);
	}
}
