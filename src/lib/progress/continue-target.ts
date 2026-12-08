import type { ExamLevel, ICourse } from "@/content/course-types";
import type { ILesson } from "@/content/types";
import { getLesson } from "@/lib/content/course-selectors";
import { firstUnreadLesson } from "@/lib/content/lesson-order";
import { isFirstAidExempt } from "./progress-actions";
import type { IProgressState } from "./progress-schema";

export interface IContinueTarget {
	lesson: ILesson;
	/** Share of the lesson already read, 0 to 1. */
	percent: number;
}

/** The lesson last opened and not finished, else the first unread one; null when every lesson is done. */
export function continueTarget(
	course: ICourse,
	progress: IProgressState,
	level: ExamLevel,
): IContinueTarget | null {
	const last = progress.lastLesson
		? getLesson(course, progress.lastLesson.slug)
		: undefined;

	const firstAidExempt = isFirstAidExempt(progress, level);
	const skipped =
		firstAidExempt && last && course.firstAidLessonSlugs.includes(last.slug);

	if (last && !skipped && progress.lessonsDone[last.slug] === undefined) {
		return { lesson: last, percent: progress.lastLesson?.percent ?? 0 };
	}

	const unread = firstUnreadLesson(course, level, progress.lessonsDone, {
		firstAidExempt,
	});

	return unread ? { lesson: unread, percent: 0 } : null;
}
