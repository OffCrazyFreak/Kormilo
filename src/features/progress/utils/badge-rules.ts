import {
	badgeProgress,
	type IBadgeContext,
	type IBadgeProgress,
} from "@/features/progress/utils/badge-types";
import { subjectStanding } from "@/features/progress/utils/subject-standing";
import { getLessonsByArea } from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";
import { courseLessonOrder } from "@/lib/content/lesson-order";
import { subjectGroups } from "@/lib/content/question-groups";
import { addDays } from "@/lib/dates/study-day";
import { firstAttempts, measuredAttempts } from "@/lib/progress/accuracy";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IAttempt, IProgressState } from "@/lib/progress/progress-schema";

const SUBJECT_ACCURACY_GOAL = 0.8;

// Different questions a subject needs before its accuracy says anything, a little above the 10 readiness needs.
const SUBJECT_MIN_QUESTIONS = 15;

const CORRECT_RUN_GOAL = 20;

const STUDY_WINDOW_DAYS = 14;

const STUDY_WINDOW_GOAL = 7;

const ANSWER_GOAL = 100;

export function introDone({ progress, course }: IBadgeContext): IBadgeProgress {
	return badgeProgress(
		progress.lessonsDone[course.introLessonSlug] === undefined ? 0 : 1,
		1,
	);
}

export function anyAreaDone({
	progress,
	course,
	level,
}: IBadgeContext): IBadgeProgress {
	const exempt = isFirstAidExempt(progress, level);

	const done = course.areas.some((area) => {
		const lessons = learnableLessons(
			course,
			getLessonsByArea(course, area.slug, level),
			exempt,
		);

		return (
			lessons.length > 0 &&
			lessons.every((lesson) => progress.lessonsDone[lesson.slug] !== undefined)
		);
	});

	return badgeProgress(done ? 1 : 0, 1);
}

export function allLessonsDone({
	progress,
	course,
	level,
}: IBadgeContext): IBadgeProgress {
	const lessons = courseLessonOrder(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	});

	const done = lessons.filter(
		(lesson) => progress.lessonsDone[lesson.slug] !== undefined,
	).length;

	// Without a lesson to finish there is nothing to earn.
	return badgeProgress(done, Math.max(lessons.length, 1));
}

// A subject counts with enough different questions answered, so a handful of easy ones cannot carry it.
export function everySubjectAt80({
	progress,
	course,
	level,
}: IBadgeContext): IBadgeProgress {
	const groups = subjectGroups(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	});

	const attempts = measuredAttempts(progress.attempts);

	const reached = groups.filter((group) => {
		const { distinct, accuracy } = subjectStanding(attempts, group.questionIds);

		return (
			distinct >= SUBJECT_MIN_QUESTIONS &&
			accuracy !== null &&
			accuracy >= SUBJECT_ACCURACY_GOAL
		);
	});

	return badgeProgress(reached.length, Math.max(groups.length, 1));
}

export function passedMockExam({ progress }: IBadgeContext): IBadgeProgress {
	const passed = progress.examSessions.some(
		(session) => session.finishedAt !== null && session.passed === true,
	);

	return badgeProgress(passed ? 1 : 0, 1);
}

// A run lives inside one practice set and counts each question once, so repeating the same few questions in new sets cannot build it.
function byTime(first: IAttempt, second: IAttempt) {
	return first.answeredAt - second.answeredAt;
}

function longestCorrectRun(progress: IProgressState): number {
	const practice = progress.attempts.filter(
		(attempt) => attempt.mode === "practice",
	);

	const sessions = Map.groupBy(
		firstAttempts(practice),
		(attempt) => attempt.sessionId,
	);

	let longest = 0;

	for (const attempts of sessions.values()) {
		let current = 0;

		for (const attempt of attempts.sort(byTime)) {
			current = attempt.correct ? current + 1 : 0;
			longest = Math.max(longest, current);
		}
	}

	return longest;
}

export function correctRunReached({ progress }: IBadgeContext) {
	return badgeProgress(longestCorrectRun(progress), CORRECT_RUN_GOAL);
}

function mostStudyDaysInWindow(studyDays: readonly string[]): number {
	const days = [...new Set(studyDays)].sort();

	return days.reduce((best, start, index) => {
		const end = addDays(start, STUDY_WINDOW_DAYS - 1);
		const inWindow = days.slice(index).filter((day) => day <= end).length;

		return Math.max(best, inWindow);
	}, 0);
}

export function studiedSevenOfFourteen({ progress }: IBadgeContext) {
	return badgeProgress(
		mostStudyDaysInWindow(progress.studyDays),
		STUDY_WINDOW_GOAL,
	);
}

export function answeredHundred({ progress }: IBadgeContext): IBadgeProgress {
	const distinct = new Set(
		measuredAttempts(progress.attempts).map((attempt) => attempt.questionId),
	);

	return badgeProgress(distinct.size, ANSWER_GOAL);
}
