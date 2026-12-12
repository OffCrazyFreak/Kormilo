import {
	hasAnyProgress,
	type IProgressState,
} from "@/lib/progress/progress-schema";

/** The newest time the store records the learner doing something, or null for an empty store. */
export function lastActivityAt(progress: IProgressState): number | null {
	const times = [
		...progress.attempts.map((attempt) => attempt.answeredAt),
		...Object.values(progress.lessonsDone),
		...progress.examSessions.map((session) => session.finishedAt ?? 0),
		...Object.values(progress.cardBoxes).map((entry) => entry.reviewedAt ?? 0),
		progress.passedAt ?? 0,
	];

	const newest = Math.max(0, ...times);

	return newest > 0 ? newest : null;
}

/** Whether the store holds anything a badge rule reads. */
export function hasBadgeInputs(progress: IProgressState): boolean {
	return hasAnyProgress(progress) || progress.passedAt !== null;
}
