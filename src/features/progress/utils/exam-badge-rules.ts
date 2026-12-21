import {
	badgeProgress,
	type IBadgeContext,
	type IBadgeProgress,
} from "@/features/progress/utils/badge-types";
import { totalQuestions } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";

const NEAR_PERFECT_PERCENT = 90;

const PASSED_EXAMS_GOAL = 2;

function passedSessions(sessions: readonly IExamSession[]): IExamSession[] {
	return sessions.filter(
		(session) => session.finishedAt !== null && session.passed === true,
	);
}

export function passedMockExam({ progress }: IBadgeContext): IBadgeProgress {
	return badgeProgress(
		passedSessions(progress.examSessions).length > 0 ? 1 : 0,
		1,
	);
}

export function passedTwoMockExams({ progress }: IBadgeContext) {
	return badgeProgress(
		passedSessions(progress.examSessions).length,
		PASSED_EXAMS_GOAL,
	);
}

// Only a passed exam counts, because 90 % overall can still hide one failed subject; the saved total skips questions removed since, like the score does.
export function nearlyPerfectExam({ progress }: IBadgeContext) {
	const best = Math.max(
		0,
		...passedSessions(progress.examSessions).map((session) =>
			session.score === null || totalQuestions(session) === 0
				? 0
				: Math.floor((session.score / totalQuestions(session)) * 100 + 1e-9),
		),
	);

	return badgeProgress(best, NEAR_PERFECT_PERCENT, "percent");
}

export function realExamPassed({ progress }: IBadgeContext): IBadgeProgress {
	return badgeProgress(progress.passedAt === null ? 0 : 1, 1);
}
