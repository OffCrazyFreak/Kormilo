// Writes review packs of one language to a folder: stripped questions for answer tests, and Croatian and translated texts side by side for meaning checks.
// Usage: node scripts/dump-translation-packs.mjs <locale> <out folder>
import { mkdirSync, writeFileSync } from "node:fs";
import { loadModules } from "./lib-load-content.mjs";

const [locale, out] = process.argv.slice(2);
const modules = await loadModules();
const base = modules.base;
const translation = modules[locale];
mkdirSync(out, { recursive: true });

function byId(items, key) {
	return new Map(items.map((item) => [key(item), item]));
}

const questions = byId(translation.questions, (item) => item.id);
const areas = [...new Set(base.questions.map((question) => question.area))];

for (const area of areas) {
	const source = base.questions.filter((question) => question.area === area);
	const stripped = (question) => ({
		id: question.id,
		type: question.type,
		prompt: question.prompt,
		options: question.options.map((option) => ({
			id: option.id,
			text: option.text,
		})),
	});

	writeFileSync(
		`${out}/answers-${area}-hr.json`,
		JSON.stringify(source.map(stripped), null, 1),
	);
	writeFileSync(
		`${out}/answers-${area}-${locale}.json`,
		JSON.stringify(
			source.map((question) => stripped(questions.get(question.id))),
			null,
			1,
		),
	);
	writeFileSync(
		`${out}/key-${area}.json`,
		JSON.stringify(
			Object.fromEntries(
				source.map((question) => [
					question.id,
					question.options
						.filter((option) => option.correct)
						.map((option) => option.id),
				]),
			),
		),
	);
	writeFileSync(
		`${out}/pairs-questions-${area}.json`,
		JSON.stringify(
			source.map((question) => {
				const copy = questions.get(question.id);
				const view = (item) => ({
					prompt: item.prompt,
					options: item.options.map((option) => option.text),
					explanation: item.explanation,
					ruleRef: item.ruleRef,
				});

				return { id: question.id, hr: view(question), [locale]: view(copy) };
			}),
			null,
			1,
		),
	);
}

function texts(value, path = "", found = []) {
	if (typeof value === "string") {
		found.push([path, value]);
	} else if (Array.isArray(value)) {
		for (const [index, inner] of value.entries())
			texts(inner, `${path}[${index}]`, found);
	} else if (value && typeof value === "object") {
		for (const [key, inner] of Object.entries(value)) {
			if (
				[
					"title",
					"summary",
					"markdown",
					"caption",
					"columns",
					"rows",
					"items",
					"cheatSheet",
					"prompt",
					"answer",
					"correction",
					"ref",
					"name",
					"text",
					"when",
				].includes(key)
			) {
				texts(inner, `${path}.${key}`, found);
			} else if (typeof inner === "object") {
				texts(inner, `${path}.${key}`, found);
			}
		}
	}

	return found;
}

const lessons = byId(translation.lessons, (item) => item.slug);
const lessonAreas = [...new Set(base.lessons.map((lesson) => lesson.area))];

for (const area of lessonAreas) {
	const pairs = base.lessons
		.filter((lesson) => lesson.area === area)
		.map((lesson) => {
			const copy = lessons.get(lesson.slug);
			const hr = texts(lesson);
			const other = texts(copy);

			return {
				slug: lesson.slug,
				pairs: hr.map(([path, text], index) => ({
					path,
					hr: text,
					[locale]: other[index]?.[1],
				})),
			};
		});

	writeFileSync(
		`${out}/pairs-lessons-${area}.json`,
		JSON.stringify(pairs, null, 1),
	);
}

const cards = byId(translation.studyCards, (item) => item.id);
const cardGroups = [];

for (let index = 0; index < base.studyCards.length; index += 30) {
	cardGroups.push(base.studyCards.slice(index, index + 30));
}

cardGroups.forEach((group, number) => {
	writeFileSync(
		`${out}/pairs-cards-${number + 1}.json`,
		JSON.stringify(
			group.map((card) => ({
				id: card.id,
				hr: {
					prompt: card.prompt,
					answer: card.answer,
					correction: card.correction,
				},
				[locale]: {
					prompt: cards.get(card.id).prompt,
					answer: cards.get(card.id).answer,
					correction: cards.get(card.id).correction,
				},
			})),
			null,
			1,
		),
	);
});

console.log(`packs written to ${out}`);
