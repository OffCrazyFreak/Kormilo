import { DEFAULT_LOCALE } from "../../src/lib/i18n/locales.ts";
import { COURSE_SLUG } from "../lib-load-content.mjs";

export const ENTITIES = [
	{ name: "areas", field: "slug" },
	{ name: "lessons", field: "slug" },
	{ name: "questions", field: "id" },
	{ name: "studyCards", field: "id" },
	{ name: "glossary", field: "id" },
	{ name: "recurringTopics", field: "id" },
	{ name: "examOffices", field: "id" },
];

function nonemptyString(value) {
	return typeof value === "string" && value.trim().length > 0;
}

function validId(id) {
	return nonemptyString(id) && id === id.trim();
}

export function uniqueIds(ids, label, problems) {
	const seen = new Set();

	for (const [index, id] of ids.entries()) {
		if (!validId(id)) {
			problems.push(
				`${label} item ${index + 1}: give it a nonempty identifier without surrounding whitespace`,
			);
		} else if (seen.has(id)) {
			problems.push(
				`${label}/${id}: duplicate identifier at item ${index + 1}. Give each record in this list a distinct identifier.`,
			);
		}

		seen.add(id);
	}
}

function isRecord(item) {
	return item !== null && typeof item === "object" && !Array.isArray(item);
}

function checkRecords(records, field, label, problems) {
	if (!Array.isArray(records)) {
		problems.push(`${label}: supply an array of records`);
		return [];
	}

	if (!records.every(isRecord)) {
		reportMalformedRecords(records, field, label, problems);
		return [];
	}

	uniqueIds(
		records.map((record) => record[field]),
		label,
		problems,
	);
	return records;
}

function reportMalformedRecords(records, field, label, problems) {
	for (const [index, record] of records.entries()) {
		if (!isRecord(record)) {
			problems.push(
				`${label} item ${index + 1}: supply an object with the "${field}" field`,
			);
		}
	}
}

function checkQuestionIds(data, label, problems) {
	const questions = checkRecords(
		data.questions,
		"id",
		`${label}/questions`,
		problems,
	);

	for (const question of questions) {
		checkRecords(
			question.options,
			"id",
			`${label}/questions/${question.id}/options`,
			problems,
		);
	}
}

export function localeIdentifierProblems(data, label) {
	const problems = [];

	if (!isRecord(data)) {
		return [`${label}: supply a course content object`];
	}

	for (const { name, field } of ENTITIES) {
		if (name !== "questions") {
			checkRecords(data[name], field, `${label}/${name}`, problems);
		}
	}

	checkQuestionIds(data, label, problems);
	checkSubjectLabels(data.subjectLabels, label, problems);

	return problems;
}

function checkLessonBlocks(lessons, problems) {
	for (const { slug, blocks } of lessons) {
		if (!Array.isArray(blocks) || !blocks.every(isRecord)) {
			problems.push(
				`${COURSE_SLUG}/lessons/${slug}: supply a list of lesson blocks`,
			);
		}
	}
}

function checkTopicLists(topics, problems) {
	for (const { id, questionIds, cardIds } of topics) {
		if (!Array.isArray(questionIds) || !Array.isArray(cardIds)) {
			problems.push(
				`${COURSE_SLUG}/recurringTopics/${id}: supply questionIds and cardIds arrays`,
			);
		}
	}
}

function checkBaseShape(course, problems) {
	checkLessonBlocks(course.lessons, problems);
	checkTopicLists(course.recurringTopics, problems);

	if (![course.examFormats?.A, course.examFormats?.B].every(isRecord)) {
		problems.push(`${COURSE_SLUG}: supply examFormats A and B`);
	}
}

function checkSubjectLabels(labels, label, problems) {
	if (!isRecord(labels)) {
		problems.push(`${label}/subjectLabels: supply named subject labels`);
		return;
	}
	for (const [id, value] of Object.entries(labels)) {
		if (!nonemptyString(value)) {
			problems.push(
				`${label}/subjectLabels/${id}: supply a nonempty subject name`,
			);
		}
	}
}

export function identifierProblems(modules) {
	const problems = Object.entries(modules).flatMap(([key, data]) => {
		const locale = key === "base" ? DEFAULT_LOCALE : key;
		return localeIdentifierProblems(data, `${COURSE_SLUG}/${locale}`);
	});
	if (!problems.length) checkBaseShape(modules.base, problems);
	return problems;
}
