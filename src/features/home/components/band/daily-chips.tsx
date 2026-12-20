import { CalendarDays, Check, Target } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	DAILY_QUESTION_GOAL,
	type ITodayActivity,
} from "@/lib/progress/metrics/daily-goal";
import type { IStreak } from "@/lib/progress/metrics/streak";

interface IDailyChipsProps {
	today: ITodayActivity;
	/** Null once the exam is passed: the days of learning are no longer counted. */
	streak: IStreak | null;
}

/** Today's goal and the run of study days, as two plain facts. */
export default function DailyChips({ today, streak }: IDailyChipsProps) {
	const t = useTranslations("home.chips");

	function goalText(): string {
		if (!today.goalMet) {
			return t("goalProgress", {
				answered: today.questions,
				goal: DAILY_QUESTION_GOAL,
			});
		}

		return today.lessons > 0 ? t("goalMetByLesson") : t("goalMet");
	}

	return (
		<>
			<span className="inline-flex items-center gap-2">
				{today.goalMet ? (
					<Check className="size-4" aria-hidden="true" />
				) : (
					<Target className="size-4" aria-hidden="true" />
				)}
				{goalText()}
			</span>

			{streak && streak.run > 1 && (
				<span className="inline-flex items-center gap-2">
					<CalendarDays className="size-4" aria-hidden="true" />
					{t("run", { count: streak.run })}
				</span>
			)}
		</>
	);
}
