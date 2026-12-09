import { Repeat } from "lucide-react";
import { useTranslations } from "use-intl";
import useCourse from "@/lib/content/course-context";
import { isRecurringLesson } from "@/lib/content/recurring";
import { cn } from "@/lib/utils";

interface IRecurringLessonBadgeProps {
	lessonSlug: string;
	/** "small" fits the meta line of a lesson row, "normal" the chips under a lesson title, "tiny" the quick review headings. */
	size?: "tiny" | "small" | "normal";
}

/** Marks a lesson whose questions the examiners ask at (nearly) every exam; shows nothing for other lessons. */
export default function RecurringLessonBadge({
	lessonSlug,
	size = "normal",
}: IRecurringLessonBadgeProps) {
	const course = useCourse();

	const t = useTranslations("learn");

	if (!isRecurringLesson(course, lessonSlug)) {
		return null;
	}

	return (
		<span
			className={cn(
				"inline-flex w-fit items-center gap-1 rounded-full bg-amber-100 font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200",
				size === "normal"
					? "gap-2 px-3 py-1 text-[0.85rem]"
					: "px-2 py-px text-[0.72rem]",
			)}
		>
			<Repeat
				className={size === "normal" ? "size-3.5" : "size-3"}
				aria-hidden="true"
			/>
			{size === "tiny" ? t("recurring.short") : t("recurring.long")}
		</span>
	);
}
