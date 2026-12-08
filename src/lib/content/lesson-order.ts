import type { ExamLevel, ICourse } from "@/content/course-types";
import type { ILesson } from "@/content/types";
import { getLesson, getLessonsByArea } from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";

interface ILessonOrderOptions {
	/** Leaves the first-aid lessons out, for a learner the exam does not ask about them. */
	firstAidExempt?: boolean;
}

/** The intro lesson first, then every area's lessons for the level (every lesson without one), in area order. */
export function courseLessonOrder(
	course: ICourse,
	level?: ExamLevel,
	{ firstAidExempt = false }: ILessonOrderOptions = {},
): ILesson[] {
	const intro = getLesson(course, course.introLessonSlug);
	const areas = [...course.areas].sort(
		(first, second) => first.order - second.order,
	);

	return learnableLessons(
		course,
		[
			...(intro ? [intro] : []),
			...areas.flatMap((area) => getLessonsByArea(course, area.slug, level)),
		],
		firstAidExempt,
	);
}

function nextInOrder(order: ILesson[], slug: string) {
	const index = order.findIndex((lesson) => lesson.slug === slug);

	return index === -1
		? { found: false, next: undefined }
		: { found: true, next: order[index + 1] };
}

// A lesson outside the learner's level, such as a B lesson an A learner opened, still gets its next lesson from the full order.
export function nextLesson(
	course: ICourse,
	slug: string,
	level: ExamLevel,
	options?: ILessonOrderOptions,
): ILesson | undefined {
	const inLevel = nextInOrder(courseLessonOrder(course, level, options), slug);

	return inLevel.found
		? inLevel.next
		: nextInOrder(courseLessonOrder(course), slug).next;
}

export function firstUnreadLesson(
	course: ICourse,
	level: ExamLevel,
	lessonsDone: Record<string, number>,
	options?: ILessonOrderOptions,
): ILesson | undefined {
	return courseLessonOrder(course, level, options).find(
		(lesson) => lessonsDone[lesson.slug] === undefined,
	);
}
