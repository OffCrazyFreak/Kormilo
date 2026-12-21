import "../alias-loader.mjs";

const { EXAM_SUBJECT_IDS } = await import("@/content/active-course");
const { SYNC_LIMITS } = await import("@/features/account/utils/sync-schema");

function checkSyncSize(level, total, problems) {
	if (total > SYNC_LIMITS.questionsPerExam) {
		problems.push(
			`examFormats/${level}: ${total} questions exceed the sync limit of ${SYNC_LIMITS.questionsPerExam}. Reduce the total exam size`,
		);
	}
}

function positiveInteger(value) {
	return Number.isSafeInteger(value) && value > 0;
}

export function checkFormats(formats, problems) {
	const { A, B } = formats;
	checkFormatSize("A", A.questions, A.minutes, problems);
	checkFormatSize("B", B.questionsPerSubject, B.minutes, problems);
	checkPercentage(A.passPercent, problems);
	checkSubjectThreshold(B, problems);
	checkSyncSize("A", A.questions, problems);
	checkSyncSize("B", B.questionsPerSubject * EXAM_SUBJECT_IDS.length, problems);
}

function checkSubjectThreshold(
	{ passPerSubject, questionsPerSubject },
	problems,
) {
	if (
		!positiveInteger(passPerSubject) ||
		passPerSubject > questionsPerSubject
	) {
		problems.push(
			"examFormats/B: set a positive integer passing threshold no higher than questionsPerSubject",
		);
	}
}

function checkPercentage(percent, problems) {
	if (typeof percent !== "number" || !(percent > 0 && percent <= 100)) {
		problems.push(
			"examFormats/A: set the passing percentage above 0 and at most 100",
		);
	}
}

function checkFormatSize(level, count, minutes, problems) {
	if (!positiveInteger(count) || !positiveInteger(minutes)) {
		problems.push(
			`examFormats/${level}: use positive integer question counts and time limits`,
		);
	}
}
