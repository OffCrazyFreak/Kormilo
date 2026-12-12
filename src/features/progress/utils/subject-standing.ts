import type { IAttempt } from "@/lib/progress/progress-schema";

const RECENT_ANSWER_COUNT = 20;

interface ISubjectStanding {
	/** Different questions of the subject answered so far. */
	distinct: number;
	/** Share correct over the last 20 first answers, or null with none yet. */
	accuracy: number | null;
}

/** Expects the context's attempts, measured and oldest first, so lesson checks never count. */
export function subjectStanding(
	measured: readonly IAttempt[],
	firstMeasured: readonly IAttempt[],
	questionIds: readonly string[],
): ISubjectStanding {
	const inSubject = new Set(questionIds);

	const distinct = new Set(
		measured
			.filter((attempt) => inSubject.has(attempt.questionId))
			.map((attempt) => attempt.questionId),
	);

	const recent = firstMeasured
		.filter((attempt) => inSubject.has(attempt.questionId))
		.slice(-RECENT_ANSWER_COUNT);

	return {
		distinct: distinct.size,
		accuracy:
			recent.length === 0
				? null
				: recent.filter((attempt) => attempt.correct).length / recent.length,
	};
}
