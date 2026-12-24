import { activeExamSession } from "@/lib/progress/exam/exam-session-selectors";
import type { IProgressState } from "@/lib/progress/progress-schema";

/** True once the learner has done something: an answer, a graded oral card, a finished lesson, a running mock exam or a passed mark. Choosing a category or a date does not count. */
export function hasStarted(progress: IProgressState): boolean {
	return (
		progress.attempts.length > 0 ||
		Object.keys(progress.lessonsDone).length > 0 ||
		Object.keys(progress.cardBoxes).length > 0 ||
		progress.passedAt !== null ||
		activeExamSession(progress) !== undefined
	);
}
