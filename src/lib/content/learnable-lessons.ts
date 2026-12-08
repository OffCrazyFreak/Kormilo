import type { ICourse } from "@/content/course-types";
import type { ILesson } from "@/content/types";

/** The lessons a learner has to go through: the first-aid lessons drop out for a learner the exam does not ask about them. */
export function learnableLessons(
	course: ICourse,
	lessons: ILesson[],
	firstAidExempt: boolean,
): ILesson[] {
	return firstAidExempt
		? lessons.filter(
				(lesson) => !course.firstAidLessonSlugs.includes(lesson.slug),
			)
		: lessons;
}
