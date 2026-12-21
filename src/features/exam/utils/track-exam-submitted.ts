import { track } from "@/lib/analytics/track";
import {
	answeredCount,
	endedByClock,
	totalQuestions,
} from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";

export function trackExamSubmitted(session: IExamSession) {
	if (session.score == null || session.passed == null) return;

	track("exam_submitted", {
		level: session.level,
		passed: session.passed,
		correct: session.score,
		total: totalQuestions(session),
		answered: answeredCount(session),
		ended_by_clock: endedByClock(session),
	});
}
