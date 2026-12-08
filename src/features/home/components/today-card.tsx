import { CalendarDays } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	DAILY_QUESTION_GOAL,
	type ITodayActivity,
} from "@/lib/progress/daily-goal";
import type { IStreak } from "@/lib/progress/streak";

interface ITodayCardProps {
	today: ITodayActivity;
	/** Null once the exam is passed: the days of learning are no longer counted. */
	streak: IStreak | null;
}

const RING_RADIUS = 22;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

export default function TodayCard({ today, streak }: ITodayCardProps) {
	const t = useTranslations("home.today");
	const share = today.goalMet ? 1 : today.questions / DAILY_QUESTION_GOAL;

	function goalText(): string {
		if (today.goalMet) {
			return today.lessons > 0 ? t("goalMetByLesson") : t("goalMet");
		}

		return t("progress", {
			answered: today.questions,
			goal: DAILY_QUESTION_GOAL,
		});
	}

	return (
		<section
			aria-labelledby="today-title"
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<div className="flex items-center gap-4">
				<svg
					viewBox="0 0 56 56"
					className="size-16 shrink-0 -rotate-90"
					aria-hidden="true"
				>
					<circle
						cx="28"
						cy="28"
						r={RING_RADIUS}
						fill="none"
						stroke="currentColor"
						strokeOpacity="0.12"
						strokeWidth="6"
					/>
					<circle
						cx="28"
						cy="28"
						r={RING_RADIUS}
						fill="none"
						stroke="#ffb43c"
						strokeWidth="6"
						strokeLinecap="round"
						strokeDasharray={RING_LENGTH}
						strokeDashoffset={RING_LENGTH * (1 - share)}
						style={{
							transition:
								"stroke-dashoffset var(--motion-slow) var(--motion-ease-out)",
						}}
					/>
				</svg>

				<div className="min-w-0">
					<h2
						id="today-title"
						className="font-mono text-[0.72rem] tracking-[0.18em] text-ocean dark:text-[#4cc2ff]"
					>
						{t("title")}
					</h2>
					<p className="mt-1 text-[1.05rem] font-semibold">{goalText()}</p>
					<p className="text-[0.85rem] text-muted-foreground">
						{t("rule", { goal: DAILY_QUESTION_GOAL })}
					</p>
				</div>
			</div>

			{streak && (
				<p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-[0.9rem]">
					<span className="inline-flex items-center gap-2 font-semibold">
						<CalendarDays
							className="size-4 text-ocean dark:text-[#4cc2ff]"
							aria-hidden="true"
						/>
						{t("thisWeek", { count: streak.daysThisWeek })}
					</span>
					{streak.run > 1 && (
						<span className="text-muted-foreground">
							{t("run", { count: streak.run })}
						</span>
					)}
				</p>
			)}
		</section>
	);
}
