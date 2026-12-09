import { Repeat } from "lucide-react";
import { useTranslations } from "use-intl";
import useCourse from "@/lib/content/course-context";
import { isRecurring } from "@/lib/content/recurring";

interface IRecurringBadgeProps {
	/** Id of a question or a study card. */
	itemId: string;
}

/** Marks what the examiners ask at (nearly) every exam; shows nothing for other items. */
export default function RecurringBadge({ itemId }: IRecurringBadgeProps) {
	const course = useCourse();

	const t = useTranslations("question");

	if (!isRecurring(course, itemId)) {
		return null;
	}

	return (
		<span className="flex w-fit items-center gap-2 rounded-full bg-amber-100 px-2.5 py-1 text-[0.78rem] font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
			<Repeat className="size-3.5" aria-hidden="true" />
			{t("recurring")}
		</span>
	);
}
