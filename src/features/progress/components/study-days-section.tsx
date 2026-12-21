import { Anchor } from "lucide-react";
import { useTranslations } from "use-intl";
import StudyWeek from "@/components/custom/study/study-week";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import type { IStreak } from "@/lib/progress/metrics/streak";

interface IStudyDaysSectionProps {
	streak: IStreak;
	studyDays: readonly string[];
	today: string;
	passedAt: number | null;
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

					<StudyWeek studyDays={studyDays} today={today} className="mt-3" />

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
