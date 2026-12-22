import type { ICourse, IExamOffice } from "@/content/course-types";

type OptionalCollections =
	"studyCards" | "recurringTopics" | "firstAidLessonSlugs" | "firstAidCardIds";

type CourseDefinition = Omit<
	ICourse,
	OptionalCollections | "examOffices" | "examOfficesCheckedOn"
> &
	Partial<Pick<ICourse, OptionalCollections>> &
	(
		| { examOffices: IExamOffice[]; examOfficesCheckedOn: string }
		| { examOffices?: never; examOfficesCheckedOn?: never }
	);

// Normalize optional course material once so selectors never need placeholder lessons or cards.
export function defineCourse(definition: CourseDefinition): ICourse {
	return {
		...definition,
		studyCards: definition.studyCards ?? [],
		recurringTopics: definition.recurringTopics ?? [],
		firstAidLessonSlugs: definition.firstAidLessonSlugs ?? [],
		firstAidCardIds: definition.firstAidCardIds ?? [],
		examOffices: definition.examOffices ?? [],
	};
}
