// Checks the message files: every message is valid ICU, and every language has the keys of Croatian and the same placeholders.
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

// The parser is a dependency of use-intl, so it is found from there.
const requireFromIntl = createRequire(
	createRequire(import.meta.url).resolve("use-intl"),
);
const { parse, TYPE } = requireFromIntl("@formatjs/icu-messageformat-parser");

const ROOT = "src/messages";
const SOURCE = "hr";
const IN_APP = "inApp.";

function jsonFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);

		if (entry.isDirectory()) {
			return jsonFiles(path);
		}

		return entry.name.endsWith(".json") ? [path] : [];
	});
}

function flatten(object, prefix = "") {
	return Object.entries(object).flatMap(([key, value]) =>
		typeof value === "string"
			? [[`${prefix}${key}`, value]]
			: flatten(value, `${prefix}${key}.`),
	);
}

function placeholders(elements, found = new Set()) {
	for (const element of elements) {
		if (element.type !== TYPE.literal && element.type !== TYPE.pound) {
			found.add(element.value);
		}

		if (element.options) {
			for (const option of Object.values(element.options)) {
				placeholders(option.value, found);
			}
		}

		if (element.children) {
			placeholders(element.children, found);
		}
	}

	return found;
}

function load(locale) {
	const dir = join(ROOT, locale);
	const messages = new Map();

	for (const file of jsonFiles(dir)) {
		const namespace = file
			.slice(dir.length + 1, -".json".length)
			.replaceAll("/", ".");

		for (const [key, text] of flatten(JSON.parse(readFileSync(file, "utf8")))) {
			messages.set(`${namespace}.${key}`, text);
		}
	}

	return messages;
}

const problems = [];
const source = load(SOURCE);
const parsed = new Map();

for (const [key, text] of source) {
	try {
		parsed.set(key, placeholders(parse(text)));
	} catch (error) {
		problems.push(`${SOURCE}: ${key} is not valid ICU: ${error.message}`);
	}
}

// The store apps' own wording replaces the website's text under the same key, so a renamed key would silently bring the website's text back.
for (const key of source.keys()) {
	if (key.startsWith(IN_APP) && !source.has(key.slice(IN_APP.length))) {
		problems.push(`${SOURCE}: ${key} replaces a text that does not exist`);
	}
}

for (const entry of readdirSync(ROOT, { withFileTypes: true })) {
	if (!entry.isDirectory() || entry.name === SOURCE) {
		continue;
	}

	const messages = load(entry.name);

	for (const key of source.keys()) {
		if (!messages.has(key)) {
			problems.push(`${entry.name}: ${key} is missing`);
		}
	}

	for (const [key, text] of messages) {
		if (!source.has(key)) {
			problems.push(`${entry.name}: ${key} does not exist in ${SOURCE}`);
			continue;
		}

		try {
			const names = placeholders(parse(text));
			const expected = parsed.get(key) ?? new Set();

			if ([...names].sort().join() !== [...expected].sort().join()) {
				problems.push(
					`${entry.name}: ${key} has placeholders {${[...names].sort()}} but ${SOURCE} has {${[...expected].sort()}}`,
				);
			}
		} catch (error) {
			problems.push(`${entry.name}: ${key} is not valid ICU: ${error.message}`);
		}
	}
}

if (problems.length > 0) {
	console.error(
		`${problems.length} message problems:\n${problems.slice(0, 40).join("\n")}`,
	);
	process.exit(1);
}
