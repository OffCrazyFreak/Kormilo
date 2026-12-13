import { Check } from "lucide-react";
import { useTranslations } from "use-intl";
import { addDays } from "@/lib/dates/study-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { cn } from "@/lib/utils";

interface IStudyWeekProps {
	studyDays: readonly string[];
	today: string;
	className?: string;
}

const WEEK = 7;

function weekdayAt(day: string, locale: string, width: "narrow" | "long") {
	return new Intl.DateTimeFormat(locale, {
		weekday: width,
		timeZone: "UTC",
	}).format(new Date(`${day}T12:00:00Z`));
}

/** The last seven days as dots, today on the right; a filled dot is a study day. */
export default function StudyWeek({
	studyDays,
	today,
	className,
}: IStudyWeekProps) {
	const t = useTranslations("progress.studyDays");
	const locale = useAppLocale();

	const week = Array.from({ length: WEEK }, (_, index) =>
		addDays(today, index - (WEEK - 1)),
	);

	return (
		<ul className={cn("flex justify-between gap-1", className)}>
			{week.map((day) => {
				const studied = studyDays.includes(day);

				return (
					<li key={day} className="flex flex-col items-center gap-1">
						<span
							className={cn(
								"grid size-8 place-items-center rounded-full",
								studied
									? "bg-[#0a63b0] text-white dark:border dark:border-mark-border dark:bg-mark dark:text-mark-foreground"
									: "bg-tint dark:bg-accent",
							)}
						>
							{studied && <Check className="size-4" aria-hidden="true" />}
						</span>
						<span
							aria-hidden="true"
							className="text-[0.75rem] text-muted-foreground uppercase"
						>
							{weekdayAt(day, locale, "narrow")}
						</span>
						<span className="sr-only">
							{t(studied ? "dayDone" : "dayMissed", {
								day: weekdayAt(day, locale, "long"),
							})}
						</span>
					</li>
				);
			})}
		</ul>
	);
}
