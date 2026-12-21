import {
	checkOptions,
	checkQuestionId,
	checkQuestionLesson,
	levelsInclude,
} from "./course-questions.mjs";
import "../alias-loader.mjs";
import { checkCatalog } from "./course-catalog.mjs";
import { uniqueIds } from "./course-identifiers.mjs";

const { VISUALS } = await import("@/components/custom/visuals/visual-registry");

function checkLevel(level, label, problems) {
	if (!["A", "B", "common"].includes(level)) {
		problems.push(`${label}: use level A, B or common. Found "${level}"`);
	}
}

function checkSource(source, allowed, label, problems) {
	if (!allowed.includes(source)) {
		problems.push(
			`${label}: use source ${allowed.join(" or ")}. Found "${source}"`,
		);
	}
}

function checkVisual(visual, label, problems) {
	if (!Object.hasOwn(VISUALS, visual)) {
		problems.push(
			`${label}: unknown visual "${visual}". Use an ID registered in visual-registry.ts`,
		);
	}
}

function checkQuestion(question, lesson, problems) {
	const { id, area, level, media, lesson: lessonSlug } = question;
	const label = `questions/${id}`;
	checkLevel(level, label, problems);
	checkSource(question.source, ["original", "qa-doc"], label, problems);
	checkQuestionId(id, area, label, problems);
	if (lessonSlug !== undefined) {
		checkQuestionLesson(question, lesson, label, problems);
	}

	checkOptions(question, label, problems);

	if (media) {
		checkVisual(media.visual, label, problems);
	}
}

function checkLesson(lesson, questions, problems) {
	const label = `lessons/${lesson.slug}`;
	checkLevel(lesson.level, label, problems);
	checkSource(lesson.source, ["original", "qa-doc"], label, problems);

	lesson.blocks.forEach((block, index) => {
		const location = `${label}/blocks/${index + 1}`;
		checkBlockLevel(block, lesson, location, problems);

		if (block.type === "visual") {
			checkVisual(block.visual, location, problems);
		}

		if (block.type === "check") {
			checkLessonQuestion(
				questions.get(block.questionId),
				block,
				lesson.slug,
				location,
				problems,
			);
		}
	});
}

function checkBlockLevel(block, lesson, label, problems) {
	checkLevel(block.level, label, problems);

	if (!levelsInclude(lesson.level, block.level)) {
		problems.push(
			`${label}: block level "${block.level}" is incompatible with lesson level "${lesson.level}". Use a level the lesson teaches`,
		);
	}
}

function checkLessonQuestion(question, block, lessonSlug, label, problems) {
	if (!question) {
		problems.push(
			`${label}: unknown question "${block.questionId}". Use an existing question ID`,
		);
	} else if (
		question.lesson !== lessonSlug ||
		!levelsInclude(question.level, block.level)
	) {
		problems.push(
			`${label}: question "${question.id}" must link to this lesson and cover block level "${block.level}"`,
		);
	}
}

function checkAreas(course, problems) {
	const areas = new Set(course.areas.map((area) => area.slug));

	for (const [name, field] of [
		["lessons", "slug"],
		["questions", "id"],
		["studyCards", "id"],
		["glossary", "id"],
	]) {
		for (const record of course[name]) {
			if (!areas.has(record.area)) {
				problems.push(
					`${name}/${record[field]}: unknown area "${record.area}". Use a registered area slug`,
				);
			}
		}
	}
}

function checkCards(cards, problems) {
	for (const card of cards) {
		const label = `studyCards/${card.id}`;
		checkLevel(card.level, label, problems);
		checkSource(card.source, ["qa-doc-question"], label, problems);
	}
}

function checkGlossary(glossary, lessons, problems) {
	for (const term of glossary) {
		if (term.lesson !== undefined && !lessons.has(term.lesson)) {
			problems.push(
				`glossary/${term.id}: unknown lesson "${term.lesson}". Use an existing lesson slug`,
			);
		}
	}
}

function validExemption(item, id, intro) {
	return ["B", "common"].includes(item?.level) && id !== intro;
}

function checkExemptions(ids, items, label, intro, problems) {
	if (!Array.isArray(ids)) {
		problems.push(`${label}: supply an array of exemption IDs`);
		return;
	}
	uniqueIds(ids, label, problems);

	for (const id of ids) {
		if (!validExemption(items.get(id), id, intro)) {
			problems.push(
				`${label}/${id}: the exemption must refer to existing category B material outside the introduction`,
			);
		}
	}
}

export function referenceProblems(course) {
	const problems = [];
	const lessons = new Map(
		course.lessons.map((lesson) => [lesson.slug, lesson]),
	);
	const questions = new Map(
		course.questions.map((question) => [question.id, question]),
	);
	const cards = new Map(course.studyCards.map((card) => [card.id, card]));

	checkCatalog(course, lessons, questions, problems);
	checkAreas(course, problems);
	checkCards(course.studyCards, problems);
	checkGlossary(course.glossary, lessons, problems);
	checkExemptions(
		course.firstAidLessonSlugs,
		lessons,
		"firstAidLessonSlugs",
		course.introLessonSlug,
		problems,
	);
	checkExemptions(
		course.firstAidCardIds,
		cards,
		"firstAidCardIds",
		undefined,
		problems,
	);
	for (const lesson of course.lessons) {
		checkLesson(lesson, questions, problems);
	}

	for (const question of course.questions) {
		checkQuestion(question, lessons.get(question.lesson), problems);
	}

	return problems;
}
