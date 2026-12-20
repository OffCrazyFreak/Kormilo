import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "use-intl";
import StudyWeek from "@/components/custom/study/study-week";
import type { IStreak } from "@/lib/progress/metrics/streak";

interface IWeekSectionProps {
	studyDays: readonly string[];
	today: string;
	/** Null once the exam is passed: the days of learning are no longer counted. */
	streak: IStreak | null;
	lessonsDone: number;
	lessonsTotal: number;
}

/** The last seven days and how far the lessons are, with a thin line instead of a box. */
export default function WeekSection({
	studyDays,
	today,
	streak,
	lessonsDone,
	lessonsTotal,
}: IWeekSectionProps) {
	const t = useTranslations("home.week");
	const share = lessonsTotal === 0 ? 0 : lessonsDone / lessonsTotal;

	return (
		<section aria-labelledby="week-title">
			<h2 id="week-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			{streak && (
				<>
					<p className="mt-2 text-[0.95rem] text-muted-foreground">
						{t("summary", { count: streak.daysThisWeek })}
					</p>
					<StudyWeek studyDays={studyDays} today={today} className="mt-3" />
				</>
			)}

			<p className="mt-4 flex items-baseline justify-between gap-3">
				<span>{t("lessons")}</span>
				<span className="font-semibold tabular-nums">
					{t("lessonsValue", { done: lessonsDone, total: lessonsTotal })}
				</span>
			</p>
			<div
				aria-hidden="true"
				className="mt-2 h-1 rounded-full bg-tint dark:bg-accent"
			>
				<div
					className="h-full rounded-full bg-[#0a63b0] dark:bg-[#4cc2ff]"
					style={{ width: `${share * 100}%` }}
				/>
			</div>

			<Link
				to="/napredak"
				className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0a63b0] underline-offset-2 focus-visible:outline-hidden hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:text-[#4cc2ff]"
			>
				{t("allProgress")}
				<ArrowRight className="size-4" aria-hidden="true" />
			</Link>
		</section>
	);
}
