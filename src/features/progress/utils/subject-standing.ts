import { recentAccuracy } from "@/lib/progress/accuracy";
import type { IAttempt } from "@/lib/progress/progress-schema";

interface ISubjectStanding {
	/** Different questions of the subject answered so far. */
	distinct: number;
	/** Share correct over the last 20 first answers, or null with none yet. */
	accuracy: number | null;
}

/** Expects measured attempts, so lesson checks never count. */
export function subjectStanding(
	attempts: readonly IAttempt[],
	questionIds: readonly string[],
): ISubjectStanding {
	const inSubject = new Set(questionIds);

	const distinct = new Set(
		attempts
			.filter((attempt) => inSubject.has(attempt.questionId))
			.map((attempt) => attempt.questionId),
	);

	return {
		distinct: distinct.size,
		accuracy: recentAccuracy(attempts, questionIds).accuracy,
	};
}
