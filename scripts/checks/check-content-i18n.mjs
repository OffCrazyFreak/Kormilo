// Compare raw translations before the course loader fills missing items with Croatian.
// `--update-hashes` records which Croatian text each translation was made from; a later Croatian change then shows up as stale.
// `--report` lists what is missing without failing; by default only a language that is live (ENABLED_LOCALES) must be complete.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { DEFAULT_LOCALE, ENABLED_LOCALES } from "../../src/lib/i18n/locales.ts";
import {
	COURSE_SLUG,
	loadModules,
	OWN_KEYS,
	ROOT,
	TEXT_KEYS,
	TRANSLATED_LOCALES,
} from "../lib-load-content.mjs";

import {
	ENTITIES,
	identifierProblems,
	localeIdentifierProblems,
} from "./course-identifiers.mjs";

// A translation that is the same as its Croatian text is only suspicious above this length.
const SAME_TEXT_LENGTH = 40;

// Lists that read the same in every language (wind names, the ITU alphabet, the coast radio call signs), so a copy is correct.
const SAME_ON_PURPOSE = new Set([
	"N tramontana, NE bura, E levanat, SE jugo.",
	"S oštro, SW lebić, W ponente, NW maestral.",
	"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
	"9AS Split radio, 9AR Rijeka radio, 9AD Dubrovnik radio",
]);

function blank(value) {
	if (typeof value === "string") {
		return "";
	}

	return Array.isArray(value) ? value.map(blank) : value;
}

/** The item with every text emptied, so two items match when only their texts differ. */
function skeleton(value) {
	if (Array.isArray(value)) {
		return value.map(skeleton);
	}

	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !OWN_KEYS.has(key))
				.map(([key, inner]) => [
					key,
					TEXT_KEYS.has(key) ? blank(inner) : skeleton(inner),
				]),
		);
	}

	return value;
}

/** Only the texts of the item, in a stable order. */
function texts(value, found = []) {
	if (Array.isArray(value)) {
		value.forEach((item) => {
			texts(item, found);
		});
	} else if (value && typeof value === "object") {
		Object.entries(value).forEach(([key, item]) => {
			collectTextField(key, item, found);
		});
	}

	return found;
}

function collectTextField(key, value, found) {
	if (TEXT_KEYS.has(key)) {
		flat(value, found);
	} else if (!OWN_KEYS.has(key)) {
		texts(value, found);
	}
}

function flat(value, found) {
	if (typeof value === "string") {
		found.push(value);
	} else if (Array.isArray(value)) {
		for (const inner of value) {
			flat(inner, found);
		}
	}
}

function hash(item) {
	return createHash("sha1")
		.update(JSON.stringify(texts(item)))
		.digest("hex")
		.slice(0, 12);
}

function sorted(value) {
	if (Array.isArray(value)) {
		return value.map(sorted);
	}

	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.keys(value)
				.sort()
				.map((key) => [key, sorted(value[key])]),
		);
	}

	return value;
}

// The order of an item's fields does not matter, only which fields it has and what the non-text ones hold.
function sameShape(first, second) {
	return (
		JSON.stringify(sorted(skeleton(first))) ===
		JSON.stringify(sorted(skeleton(second)))
	);
}

function readHashes(path) {
	try {
		return JSON.parse(readFileSync(path, "utf8"));
	} catch {
		return {};
	}
}

function repeatedText(item, copy) {
	const target = texts(copy);
	return texts(item).find(
		(text, index) =>
			text.length >= SAME_TEXT_LENGTH &&
			text === target[index] &&
			!SAME_ON_PURPOSE.has(text),
	);
}

function becameBlank(item, copy) {
	return typeof item === "string" && item.trim() && !copy.trim();
}

function checkBlankTexts(item, copy, path, problems, isText = false) {
	if (isText && becameBlank(item, copy)) {
		problems.push(`${path}: translation must contain text`);
	}

	if (item && typeof item === "object") {
		for (const [key, value] of Object.entries(item)) {
			if (!OWN_KEYS.has(key)) {
				checkBlankTexts(
					value,
					copy[key],
					`${path}/${key}`,
					problems,
					isText || TEXT_KEYS.has(key),
				);
			}
		}
	}
}

function checkItem(id, item, copy, check) {
	if (!copy) {
		check.pending.push(id);
		return;
	}

	check.done += 1;

	if (!sameShape(item, copy)) {
		check.problems.push(`${id}: structure differs from the Croatian original`);
	} else {
		checkBlankTexts(item, copy, id, check.problems);
	}

	recordRepeatedText(id, repeatedText(item, copy), check);
	const current = hash(item);
	check.next[id] = current;
	checkHash(id, current, check);
}

function recordRepeatedText(id, text, check) {
	if (!text) {
		return;
	}

	check.sameAsCroatian.push(id);

	if (check.showSame) {
		console.log(`  same: ${id}: ${text.slice(0, 120)}`);
	}
}

function checkHash(id, current, { updateHashes, recorded, problems }) {
	if (updateHashes || recorded[id] === current) {
		return;
	}

	problems.push(
		recorded[id]
			? `${id}: the Croatian text changed after it was translated`
			: `${id}: no recorded source hash (run with --update-hashes)`,
	);
}

function checkEntities(name, field, base, translation, check) {
	const original = new Map(base[name].map((item) => [item[field], item]));
	const translated = new Map(
		translation[name].map((item) => [item[field], item]),
	);
	check.total += original.size;

	for (const id of translated.keys()) {
		if (!original.has(id)) {
			check.problems.push(
				`${name}/${id}: has no Croatian original. Use an existing ID`,
			);
		}
	}

	for (const [id, item] of original) {
		checkItem(`${name}/${id}`, item, translated.get(id), check);
	}
}

function checkSubjectLabels(base, translation, problems) {
	const source = new Set(Object.keys(base.subjectLabels));
	const target = new Set(Object.keys(translation.subjectLabels ?? {}));

	if (!isDeepStrictEqual(source, target)) {
		problems.push(
			`subjectLabels: use the same keys as Croatian (${[...source].join(", ")})`,
		);
	}
}

function printProblems(problems) {
	if (problems.length === 0) {
		return;
	}

	console.error(`  ${problems.length} problems:`);
	for (const problem of problems.slice(0, 30)) {
		console.error(`    ${problem}`);
	}
}

function printStats(label, isLive, { done, total, sameAsCroatian }) {
	console.log(
		`${label}: ${done} of ${total} items translated${isLive ? " (live)" : ""}`,
	);

	if (sameAsCroatian.length > 0) {
		console.log(
			`  ${sameAsCroatian.length} items still contain Croatian text of 40 characters or more, for example ${sameAsCroatian.slice(0, 3).join(", ")}`,
		);
	}
}

function reportTranslation(label, isLive, check) {
	printStats(label, isLive, check);
	printProblems(check.problems);

	if (check.reportOnly) {
		return true;
	}

	if (isLive && check.pending.length > 0) {
		console.error(
			`  ${check.pending.length} items are missing, for example ${check.pending.slice(0, 5).join(", ")}`,
		);
		return false;
	}

	return check.problems.length === 0;
}

function checkTranslation(base, translation, locale, options) {
	const hashPath = `${ROOT}/translations/${locale}/source-hashes.json`;
	const check = {
		...options,
		recorded: readHashes(hashPath),
		next: {},
		problems: [],
		pending: [],
		sameAsCroatian: [],
		done: 0,
		total: 0,
	};

	for (const { name, field } of ENTITIES) {
		checkEntities(name, field, base, translation, check);
	}

	checkSubjectLabels(base, translation, check.problems);

	if (check.updateHashes) {
		writeFileSync(hashPath, `${JSON.stringify(check.next, null, "\t")}\n`);
	}

	return reportTranslation(
		`${COURSE_SLUG}/${locale}`,
		ENABLED_LOCALES.includes(locale),
		check,
	);
}

export function checkContentTranslations(
	modules,
	{ updateHashes = false, reportOnly = false, showSame = false } = {},
) {
	return TRANSLATED_LOCALES.filter((locale) => Object.hasOwn(modules, locale))
		.map((locale) =>
			checkTranslation(modules.base, modules[locale], locale, {
				updateHashes,
				reportOnly,
				showSame,
			}),
		)
		.every(Boolean);
}

function printIdentifierProblems(problems) {
	for (const problem of problems) {
		console.error(problem);
	}
}

function reportableModules(modules) {
	const baseProblems = localeIdentifierProblems(
		modules.base,
		`${COURSE_SLUG}/${DEFAULT_LOCALE}`,
	);

	if (baseProblems.length > 0) {
		printIdentifierProblems(baseProblems);
		return { base: modules.base };
	}

	return {
		base: modules.base,
		...validTranslations(modules),
	};
}

function validTranslations(modules) {
	const valid = {};

	for (const locale of TRANSLATED_LOCALES) {
		const problems = localeIdentifierProblems(
			modules[locale],
			`${COURSE_SLUG}/${locale}`,
		);

		if (problems.length > 0) {
			printIdentifierProblems(problems);
		} else {
			valid[locale] = modules[locale];
		}
	}

	return valid;
}

function checkStandalone(modules, { updateHashes, reportOnly, showSame }) {
	if (reportOnly && !updateHashes) {
		return checkContentTranslations(reportableModules(modules), {
			reportOnly,
			showSame,
		});
	}

	const problems = identifierProblems(modules);
	if (problems.length > 0) {
		printIdentifierProblems(problems);
		return false;
	}

	return checkContentTranslations(modules, {
		updateHashes,
		reportOnly,
		showSame,
	});
}

if (import.meta.main) {
	const modules = await loadModules();
	process.exitCode = checkStandalone(modules, {
		updateHashes: process.argv.includes("--update-hashes"),
		reportOnly: process.argv.includes("--report"),
		showSame: process.argv.includes("--show-same"),
	})
		? 0
		: 1;
}
