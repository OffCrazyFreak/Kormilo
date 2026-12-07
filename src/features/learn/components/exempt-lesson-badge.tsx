import { CarFront } from "lucide-react";
import course from "@/content/voditelj-brodice";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";
import { cn } from "@/lib/utils";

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
	const { progress, ready, level } = useProgress();

	if (
		!ready ||
		!isFirstAidExempt(progress, level) ||
		!course.firstAidLessonSlugs.includes(lessonSlug)
	) {
		return null;
	}

	return (
		<span
			className={cn(
				"inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
				size === "normal"
					? "gap-1.5 px-3 py-1 text-[0.85rem]"
					: "px-2 py-px text-[0.72rem]",
			)}
		>
			<CarFront
				className={size === "normal" ? "size-3.5" : "size-3"}
				aria-hidden="true"
			/>
			Uz vozačku se ne polaže
		</span>
	);
}
