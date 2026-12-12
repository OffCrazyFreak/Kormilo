import {
	badgeProgress,
	type IBadgeContext,
	type IBadgeProgress,
} from "@/features/progress/utils/badge-types";
import { getLessonsByArea } from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";
import { courseLessonOrder } from "@/lib/content/lesson-order";
import { subjectGroups } from "@/lib/content/question-groups";
import { addDays } from "@/lib/dates/study-day";
import {
	firstAttempts,
	measuredAttempts,
	recentAccuracy,
} from "@/lib/progress/accuracy";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IProgressState } from "@/lib/progress/progress-schema";
import { MIN_ANSWERS } from "@/lib/progress/readiness";

const SUBJECT_ACCURACY_GOAL = 0.8;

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

	return badgeProgress(done, lessons.length);
}

// Each subject needs enough answers to be measured, the same floor readiness uses.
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
		const { answered, accuracy } = recentAccuracy(attempts, group.questionIds);

		return (
			answered >= MIN_ANSWERS &&
			accuracy !== null &&
			accuracy >= SUBJECT_ACCURACY_GOAL
		);
	});

	return badgeProgress(reached.length, groups.length);
}

export function passedMockExam({ progress }: IBadgeContext): IBadgeProgress {
	const passed = progress.examSessions.some(
		(session) => session.finishedAt !== null && session.passed === true,
	);

	return badgeProgress(passed ? 1 : 0, 1);
}

// Only first answers count, so answering a question again right after its explanation cannot build the run.
function longestCorrectRun(progress: IProgressState): number {
	const ordered = firstAttempts(measuredAttempts(progress.attempts)).sort(
		(first, second) => first.answeredAt - second.answeredAt,
	);

	let longest = 0;
	let current = 0;

	for (const attempt of ordered) {
		current = attempt.correct ? current + 1 : 0;
		longest = Math.max(longest, current);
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
	return badgeProgress(measuredAttempts(progress.attempts).length, ANSWER_GOAL);
}
