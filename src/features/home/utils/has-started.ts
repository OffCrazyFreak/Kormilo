import type { IProgressState } from "@/lib/progress/progress-schema";

/** True once there is a first answer or a finished lesson; choosing a category or a date does not count. */
export function hasStarted(progress: IProgressState): boolean {
	return (
		progress.attempts.length > 0 || Object.keys(progress.lessonsDone).length > 0
	);
}
