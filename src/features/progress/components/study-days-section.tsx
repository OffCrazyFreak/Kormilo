import { Anchor, Check } from "lucide-react";
import { useTranslations } from "use-intl";
import { formatDay } from "@/lib/dates/format-day";
import { addDays } from "@/lib/dates/study-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import type { IStreak } from "@/lib/progress/streak";
import { cn } from "@/lib/utils";

interface IStudyDaysSectionProps {
	streak: IStreak;
	studyDays: readonly string[];
	today: string;
	passedAt: number | null;
}

const WEEK = 7;

function weekdayAt(day: string, locale: string, width: "narrow" | "long") {
	return new Intl.DateTimeFormat(locale, {
		weekday: width,
		timeZone: "UTC",
	}).format(new Date(`${day}T12:00:00Z`));
}

// The audience learns for one exam, so once it is passed the streak has done its job and disappears (UX research section 7).
export default function StudyDaysSection({
	streak,
	studyDays,
	today,
	passedAt,
}: IStudyDaysSectionProps) {
	const t = useTranslations("progress.studyDays");
	const locale = useAppLocale();

	const week = Array.from({ length: WEEK }, (_, index) =>
		addDays(today, index - (WEEK - 1)),
	);

	return (
		<section aria-labelledby="study-days-title">
			<h2 id="study-days-title" className="font-serif text-xl">
				{passedAt === null ? t("title") : t("passedTitle")}
			</h2>

			{passedAt === null ? (
				<>
					<p className="mt-2 font-semibold">
						{t("thisWeek", { count: streak.daysThisWeek })}
					</p>

					<ul className="mt-3 flex justify-between gap-1">
						{week.map((day) => {
							const studied = studyDays.includes(day);

							return (
								<li key={day} className="flex flex-col items-center gap-1">
									<span
										className={cn(
											"grid size-8 place-items-center rounded-full",
											studied
												? "bg-[#0a63b0] text-white dark:bg-[#4cc2ff] dark:text-[#04142e]"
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

					<p className="mt-3 text-[0.9rem] text-muted-foreground">
						{streak.run > 1 && `${t("run", { count: streak.run })} `}
						{studyDays.length !== streak.run &&
							`${t("total", { count: studyDays.length })} `}
						{t("rule")}
					</p>
				</>
			) : (
				<p className="mt-2 flex gap-2 text-[0.95rem] leading-relaxed">
					<Anchor
						className="mt-1 size-5 shrink-0 text-[#a35f00] dark:text-[#ffd48a]"
						aria-hidden="true"
					/>
					{t("congratulations", { date: formatDay(passedAt, locale) })}
				</p>
			)}
		</section>
	);
}
