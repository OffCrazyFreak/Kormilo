import course from "@/content/voditelj-brodice";
import useFirstAidExempt from "@/features/learn/hooks/use-first-aid-exempt";

/** True when the lesson is a first-aid lesson and the learner does not need it for the exam. */
export default function useLessonExempt(lessonSlug: string): boolean {
	const exempt = useFirstAidExempt();

	return exempt && course.firstAidLessonSlugs.includes(lessonSlug);
}
