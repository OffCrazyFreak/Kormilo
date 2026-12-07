import { Repeat } from "lucide-react";
import course from "@/content/voditelj-brodice";
import { isRecurring } from "@/lib/content/recurring";

interface IRecurringBadgeProps {
	/** Id of a question or a study card. */
	itemId: string;
}

/** Marks what the examiners ask at (nearly) every exam; shows nothing for other items. */
export default function RecurringBadge({ itemId }: IRecurringBadgeProps) {
	if (!isRecurring(course, itemId)) {
		return null;
	}

	return (
		<span className="flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-[0.78rem] font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
			<Repeat className="size-3.5" aria-hidden="true" />
			Redovito na ispitu
		</span>
	);
}
