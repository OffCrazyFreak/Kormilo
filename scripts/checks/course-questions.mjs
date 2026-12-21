import { isDeepStrictEqual } from "node:util";
import "../alias-loader.mjs";

const { SYNC_LIMITS, syncAttemptSchema } = await import(
	"@/features/account/utils/sync-schema"
);

export function levelsInclude(available, required) {
	return available === "common" || available === required;
}

function checkSyncIds(question, label, problems) {
	const schema = syncAttemptSchema.shape.questionId;
	for (const id of [
		question.id,
		...question.options.map((option) => option.id),
	]) {
		if (!schema.safeParse(id).success) {
			problems.push(
				`${label}: shorten "${id}" to fit the sync ID limit of ${schema.maxLength} characters`,
			);
		}
	}
}
function checkSelectionSize(question, label, problems) {
	if (
		question.type === "multi" &&
		question.options.length > SYNC_LIMITS.optionsPerAnswer
	) {
		problems.push(
			`${label}: keep multi questions within the sync limit of ${SYNC_LIMITS.optionsPerAnswer} selectable options`,
		);
	}
}

export function checkQuestionId(id, area, label, problems) {
	if (
		!id.startsWith(`${area}-`) ||
		!/^\d{3,}$/.test(id.slice(area.length + 1))
	) {
		problems.push(
			`${label}: use the area slug followed by a question number with at least three digits`,
		);
	}
}

export function checkQuestionLesson(question, lesson, label, problems) {
	if (!lesson) {
		problems.push(
			`${label}: unknown lesson "${question.lesson}". Use an existing lesson slug`,
		);
	} else if (
		question.area !== lesson.area ||
		!levelsInclude(lesson.level, question.level)
	) {
		problems.push(
			`${label}: incompatible area or level for lesson "${lesson.slug}". Match its area and use a level it teaches`,
		);
	}
}

export function checkOptions(question, label, problems) {
	const { options, type } = question;
	checkSyncIds(question, label, problems);
	checkSelectionSize(question, label, problems);
	if (!["single", "multi", "true-false"].includes(type)) {
		problems.push(
			`${label}: use question type single, multi or true-false. Found "${type}"`,
		);
		return;
	}

	if (
		options.length < 2 ||
		options.some((option) => typeof option.correct !== "boolean")
	) {
		problems.push(
			`${label}: provide at least two options and set correct to true or false on each`,
		);
	}

	checkCorrectCount(options, type, label, problems);
	checkTrueFalseIds(options, type, label, problems);
}

function checkCorrectCount(options, type, label, problems) {
	const correct = options.filter((option) => option.correct === true).length;

	if (type === "multi") {
		if (correct < 2) {
			problems.push(
				`${label}: multi requires at least two correct options. Found ${correct}`,
			);
		}
	} else if (correct !== 1) {
		problems.push(
			`${label}: ${type} requires exactly one correct option. Found ${correct}`,
		);
	}
}

function checkTrueFalseIds(options, type, label, problems) {
	if (
		type === "true-false" &&
		!isDeepStrictEqual(
			options.map((option) => option.id),
			["t", "f"],
		)
	) {
		problems.push(
			`${label}: true-false requires exactly the option IDs "t" and "f" in that order`,
		);
	}
}
