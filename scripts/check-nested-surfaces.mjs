// Warns about a bordered, ringed or shadowed surface inside another one (docs/VISUALS.md, "Containers"). Never fails the check.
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
const EDGE =
	/^(?:border(?:-\d+|-\[\d+px\])?|ring(?:-\d+)?|shadow(?:-(?!none)\w+)?)$/;
const PADDING = /^p-(?:3|4|5|6|8)$/;

/** One file per entry, each with the reason it may hold a nested surface. */
const ALLOWED = {
	"src/features/landing/components/sections/pwa-section.tsx":
		"owner decision 2026-12-13: install pitch stays in the glass panel",
};

function sourceFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);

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

function enclosingFunctionName(node) {
	for (let parent = node.parent; parent; parent = parent.parent) {
		if (ts.isFunctionDeclaration(parent) && parent.name) {
			return parent.name.text;
		}

		if (ts.isVariableDeclaration(parent) && ts.isIdentifier(parent.name)) {
			return parent.name.text;
		}
	}

	return undefined;
}

function isReturnedRoot(node) {
	let parent = node.parent;

	while (
		ts.isParenthesizedExpression(parent) ||
		ts.isConditionalExpression(parent)
	) {
		parent = parent.parent;
	}

	return ts.isReturnStatement(parent) || ts.isArrowFunction(parent);
}

function readFile(file) {
	const sourceFile = ts.createSourceFile(
		file,
		readFileSync(file, "utf8"),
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

				if (!SURFACE_TAGS.has(name) && isReturnedRoot(node)) {
					found.surfaceComponents.push(enclosingFunctionName(node));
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
		(ALLOWED[file] ? allowed : real).push(`${file}:${line}`);
	}
}

console.warn(
	`Nested surfaces: ${real.length} warnings, ${allowed.length} allowlisted (docs/DEVELOPMENT.md, "Nested surface check")`,
);

for (const entry of real) {
	console.warn(`  ${entry}  surface inside a surface`);
}

for (const [file, reason] of Object.entries(ALLOWED)) {
	if (!files.has(file)) {
		console.warn(
			`  ${file}  is on the allowlist but the file is gone, remove it (${reason})`,
		);
	}
}
