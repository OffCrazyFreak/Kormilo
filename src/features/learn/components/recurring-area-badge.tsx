import { Repeat } from "lucide-react";
import type { AreaSlug } from "@/content/types";
import course from "@/content/voditelj-brodice";
import { countRecurringLessons } from "@/lib/content/recurring";
import { pluralHr } from "@/lib/plural";
import useProgress from "@/lib/progress/use-progress";

interface IRecurringAreaBadgeProps {
	area: AreaSlug;
}

/** Tells how many lessons of a chapter hold questions the examiners ask at (nearly) every exam; shows nothing when none do. Short enough to sit beside the lesson count. */
export default function RecurringAreaBadge({ area }: IRecurringAreaBadgeProps) {
	const { level } = useProgress();
	const count = countRecurringLessons(course, area, level);

	if (count === 0) {
		return null;
	}

	return (
		<span className="inline-flex w-fit items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[0.75rem] font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
			<Repeat className="size-3" aria-hidden="true" />
			<span aria-hidden="true">
				{count} {pluralHr(count, "redovita", "redovite", "redovitih")}
			</span>
			<span className="sr-only">
				{count} {pluralHr(count, "lekcija", "lekcije", "lekcija")} redovito na
				ispitu
			</span>
		</span>
	);
}
