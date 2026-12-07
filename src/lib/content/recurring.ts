import type { ICourse } from "@/content/course-types";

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
