import type { ExamLevel, ICourse } from "@/content/course-types";
import type { AreaSlug } from "@/content/types";
import { getLessonsByArea } from "@/lib/content/course-selectors";

const recurringIds = new WeakMap<ICourse, Set<string>>();

/** Ids of the questions and study cards the examiners ask at (nearly) every exam. */
export function getRecurringIds(course: ICourse): Set<string> {
	let ids = recurringIds.get(course);

	if (!ids) {
		ids = new Set(
			course.recurringTopics.flatMap((topic) => [
				...topic.questionIds,
				...topic.cardIds,
			]),
		);
		recurringIds.set(course, ids);
	}

	return ids;
}

export function isRecurring(course: ICourse, id: string): boolean {
	return getRecurringIds(course).has(id);
}

const recurringLessonSlugs = new WeakMap<ICourse, Set<string>>();

/** Slugs of the lessons that hold at least one question the examiners ask at (nearly) every exam. */
export function getRecurringLessonSlugs(course: ICourse): Set<string> {
	let slugs = recurringLessonSlugs.get(course);

	if (!slugs) {
		const recurring = getRecurringIds(course);

		slugs = new Set(
			course.questions.flatMap((question) =>
				question.lesson && recurring.has(question.id) ? [question.lesson] : [],
			),
		);
		recurringLessonSlugs.set(course, slugs);
	}

	return slugs;
}

export function isRecurringLesson(
	course: ICourse,
	lessonSlug: string,
): boolean {
	return getRecurringLessonSlugs(course).has(lessonSlug);
}

export function countRecurringLessons(
	course: ICourse,
	area: AreaSlug,
	level?: ExamLevel,
): number {
	return getLessonsByArea(course, area, level).filter((lesson) =>
		isRecurringLesson(course, lesson.slug),
	).length;
}
