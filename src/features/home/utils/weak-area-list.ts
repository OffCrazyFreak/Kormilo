import type { ExamLevel, ICourse } from "@/content/course-types";
import type { IArea } from "@/content/types";
import { getArea } from "@/lib/content/course-selectors";
import { areaGroups } from "@/lib/content/question-groups";
import { measuredAttempts, weakGroups } from "@/lib/progress/metrics/accuracy";
import type { IProgressState } from "@/lib/progress/progress-schema";

export interface IWeakArea {
	area: IArea;
	accuracy: number;
	answered: number;
}

/** The areas under 70 percent with at least 5 answers, weakest first. */
export function weakAreaList(
	course: ICourse,
	level: ExamLevel,
	progress: IProgressState,
	firstAidExempt: boolean,
): IWeakArea[] {
	return weakGroups(
		areaGroups(course, level, { firstAidExempt }),
		measuredAttempts(progress.attempts),
	).flatMap<IWeakArea>((group) => {
		const area = getArea(course, group.id as IWeakArea["area"]["slug"]);

		return area
			? [{ area, accuracy: group.accuracy, answered: group.answered }]
			: [];
	});
}
