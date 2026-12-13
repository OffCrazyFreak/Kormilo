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
import { groupBy } from "@/lib/group-by";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IAttempt } from "@/lib/progress/progress-schema";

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
	measured,
	firstMeasured,
}: IBadgeContext): IBadgeProgress {
	const groups = subjectGroups(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	});

	const reached = groups.filter((group) => {
		const { distinct, accuracy } = subjectStanding(
			measured,
			firstMeasured,
			group.questionIds,
		);

		return (
			distinct >= SUBJECT_MIN_QUESTIONS &&
			accuracy !== null &&
			accuracy >= SUBJECT_ACCURACY_GOAL
		);
	});

	return badgeProgress(reached.length, Math.max(groups.length, 1));
}

// A run lives inside one practice set and counts each question once, so repeating the same few questions in new sets cannot build it.
function longestCorrectRun(firstMeasured: readonly IAttempt[]): number {
	const sessions = groupBy(
		firstMeasured.filter((attempt) => attempt.mode === "practice"),
		(attempt) => attempt.sessionId,
	);

	let longest = 0;

	for (const attempts of sessions.values()) {
		let current = 0;

		for (const attempt of attempts) {
			current = attempt.correct ? current + 1 : 0;
			longest = Math.max(longest, current);
		}
	}

	return longest;
}

export function correctRunReached({ firstMeasured }: IBadgeContext) {
	return badgeProgress(longestCorrectRun(firstMeasured), CORRECT_RUN_GOAL);
}

function mostStudyDaysInWindow(studyDays: readonly string[]): number {
	const days = [...new Set(studyDays)].sort();

	let best = 0;
	let end = 0;

	days.forEach((start, index) => {
		const last = addDays(start, STUDY_WINDOW_DAYS - 1);

		end = Math.max(end, index);

		while (end < days.length && (days[end] ?? "") <= last) {
			end += 1;
		}

		best = Math.max(best, end - index);
	});

	return best;
}

export function studiedSevenOfFourteen({ progress }: IBadgeContext) {
	return badgeProgress(
		mostStudyDaysInWindow(progress.studyDays),
		STUDY_WINDOW_GOAL,
	);
}

export function answeredHundred({ measured }: IBadgeContext): IBadgeProgress {
	const distinct = new Set(measured.map((attempt) => attempt.questionId));

	return badgeProgress(distinct.size, ANSWER_GOAL);
}
