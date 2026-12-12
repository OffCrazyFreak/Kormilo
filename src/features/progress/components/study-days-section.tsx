import { Anchor, CalendarDays } from "lucide-react";
import { useId } from "react";
import { useTranslations } from "use-intl";
import { Switch } from "@/components/ui/switch";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import type { IStreak } from "@/lib/progress/streak";

interface IStudyDaysSectionProps {
	streak: IStreak;
	totalDays: number;
	passedAt: number | null;
	onPassedChange: (passed: boolean) => void;
}

// The audience learns for one exam, so once it is passed the streak has done its job and disappears (UX research section 7).
export default function StudyDaysSection({
	streak,
	totalDays,
	passedAt,
	onPassedChange,
}: IStudyDaysSectionProps) {
	const t = useTranslations("progress.studyDays");
	const locale = useAppLocale();
	const switchId = useId();

	return (
		<section
			aria-labelledby="study-days-title"
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<h2 id="study-days-title" className="font-serif text-xl">
				{passedAt === null ? t("title") : t("passedTitle")}
			</h2>

			{passedAt === null ? (
				<div className="mt-2 space-y-1">
					<p className="inline-flex items-center gap-2 text-[1.05rem] font-semibold">
						<CalendarDays
							className="size-5 text-ocean dark:text-[#4cc2ff]"
							aria-hidden="true"
						/>
						{t("thisWeek", { count: streak.daysThisWeek })}
					</p>
					<p className="text-[0.9rem] text-muted-foreground">
						{streak.run > 1 && `${t("run", { count: streak.run })} `}
						{t("total", { count: totalDays })}
					</p>
				</div>
			) : (
				<p className="mt-2 flex gap-2 text-[0.95rem] leading-relaxed">
					<Anchor
						className="mt-1 size-5 shrink-0 text-[#a35f00] dark:text-[#ffd48a]"
						aria-hidden="true"
					/>
					{t("congratulations", { date: formatDay(passedAt, locale) })}
				</p>
			)}

			<div className="mt-4 flex min-h-12 items-center justify-between gap-4 border-t border-border pt-3">
				<label htmlFor={switchId} className="min-w-0">
					<span className="block font-semibold">{t("passedSwitch")}</span>
					<span className="block text-[0.85rem] text-muted-foreground">
						{t("passedSwitchHint")}
					</span>
				</label>
				<Switch
					id={switchId}
					checked={passedAt !== null}
					onCheckedChange={onPassedChange}
				/>
			</div>
		</section>
	);
}
