import { Repeat } from "lucide-react";
import { useTranslations } from "use-intl";
import type { AreaSlug } from "@/content/types";
import useCourse from "@/lib/content/course-context";
import { countRecurringLessons } from "@/lib/content/recurring";
import useProgress from "@/lib/progress/use-progress";

interface IRecurringAreaBadgeProps {
	area: AreaSlug;
}

/** Tells how many lessons of a chapter hold questions the examiners ask at (nearly) every exam; shows nothing when none do. Short enough to sit beside the lesson count. */
export default function RecurringAreaBadge({ area }: IRecurringAreaBadgeProps) {
	const course = useCourse();

	const { level } = useProgress();
	const t = useTranslations("learn");
	const count = countRecurringLessons(course, area, level);

	if (count === 0) {
		return null;
	}

	return (
		<span className="inline-flex w-fit items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[0.75rem] font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
			<Repeat className="size-3" aria-hidden="true" />
			<span aria-hidden="true">{t("recurring.areaCount", { count })}</span>
			<span className="sr-only">
				{t("recurring.areaCountLabel", { count })}
			</span>
		</span>
	);
}
