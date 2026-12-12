import type { ReadinessSubjectId } from "@/content/voditelj-brodice/subjects";
import useCourse from "@/lib/content/course-context";

/** The learner-facing name of a readiness subject, falling back to its id. */
export default function useSubjectLabel(): (id: string) => string {
	const course = useCourse();

	return (id) => course.subjectLabels[id as ReadinessSubjectId] ?? id;
}
