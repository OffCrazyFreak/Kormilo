import ExemptBadge from "@/features/learn/components/exempt-badge";
import useLessonExempt from "@/features/learn/hooks/use-lesson-exempt";

interface IExemptLessonBadgeProps {
	lessonSlug: string;
	/** "small" fits the meta line of a lesson row, "normal" the chips under a lesson title. */
	size?: "small" | "normal";
}

/** Marks a first-aid lesson for a B learner with a driving licence; the lesson stays open to read. */
export default function ExemptLessonBadge({
	lessonSlug,
	size = "normal",
}: IExemptLessonBadgeProps) {
	return useLessonExempt(lessonSlug) ? <ExemptBadge size={size} /> : null;
}
