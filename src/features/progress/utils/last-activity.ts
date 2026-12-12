import type { IProgressState } from "@/lib/progress/progress-schema";

/** The newest time the store records the learner doing something, or null for an empty store. */
export function lastActivityAt(progress: IProgressState): number | null {
	const times = [
		...progress.attempts.map((attempt) => attempt.answeredAt),
		...Object.values(progress.lessonsDone),
		...progress.examSessions.map((session) => session.finishedAt ?? 0),
		progress.passedAt ?? 0,
	];

	const newest = Math.max(0, ...times);

	return newest > 0 ? newest : null;
}
