import type { ExamLevel, ICourse } from "@/content/course-types";
import { courseLessonOrder } from "@/lib/content/lesson-order";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IProgressState } from "@/lib/progress/progress-schema";

/** Lessons finished and in all for the level; the intro lesson is counted apart, as on the progress page. */
export function lessonProgress(
	course: ICourse,
	progress: IProgressState,
	level: ExamLevel,
): { done: number; total: number } {
	const lessons = courseLessonOrder(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	}).filter((lesson) => lesson.slug !== course.introLessonSlug);

	return {
		done: lessons.filter(
			(lesson) => progress.lessonsDone[lesson.slug] !== undefined,
		).length,
		total: lessons.length,
	};
}
