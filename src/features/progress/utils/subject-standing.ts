import type { IAttempt } from "@/lib/progress/progress-schema";

const RECENT_ANSWER_COUNT = 20;

interface ISubjectStanding {
	/** Different questions of the subject answered so far. */
	distinct: number;
	/** Share correct over the last 20 first answers, or null with none yet. */
	accuracy: number | null;
}

// Walks back from the newest first answer and stops at 20, so a long history is not scanned in full.
function newestInSubject(
	firstMeasured: readonly IAttempt[],
	inSubject: ReadonlySet<string>,
): IAttempt[] {
	const recent: IAttempt[] = [];

	for (const attempt of firstMeasured.slice().reverse()) {
		if (recent.length === RECENT_ANSWER_COUNT) {
			break;
		}

		if (inSubject.has(attempt.questionId)) {
			recent.push(attempt);
		}
	}

	return recent;
}

function recentShareCorrect(
	firstMeasured: readonly IAttempt[],
	inSubject: ReadonlySet<string>,
): number | null {
	const recent = newestInSubject(firstMeasured, inSubject);

	return recent.length === 0
		? null
		: recent.filter((attempt) => attempt.correct).length / recent.length;
}

/** Expects the context's attempts, measured and oldest first, so lesson checks never count. */
export function subjectStanding(
	measured: readonly IAttempt[],
	firstMeasured: readonly IAttempt[],
	questionIds: readonly string[],
): ISubjectStanding {
	const inSubject = new Set(questionIds);

	const distinct = new Set<string>();

	for (const attempt of measured) {
		if (inSubject.has(attempt.questionId)) {
			distinct.add(attempt.questionId);
		}
	}

	return {
		distinct: distinct.size,
		accuracy: recentShareCorrect(firstMeasured, inSubject),
	};
}
