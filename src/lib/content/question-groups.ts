import { examPool, type IExamPoolOptions } from "@/content/active-assessment";
import type { ExamLevel, ICourse } from "@/content/course-types";
import type { AreaSlug } from "@/content/types";

interface ICourseQuestionGroup<Id extends string> {
	id: Id;
	questionIds: string[];
}

export function areaGroups(
	course: ICourse,
	level: ExamLevel,
	options: IExamPoolOptions = {},
): ICourseQuestionGroup<AreaSlug>[] {
	const pool = examPool(course, level, options);

	return course.areas
		.map((area) => ({
			id: area.slug,
			questionIds: pool
				.filter((question) => question.area === area.slug)
				.map((question) => question.id),
		}))
		.filter((group) => group.questionIds.length > 0);
}
