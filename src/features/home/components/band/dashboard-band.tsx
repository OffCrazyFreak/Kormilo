import type { ExamLevel } from "@/content/course-types";
import type { ILesson } from "@/content/types";
import BandActions from "@/features/home/components/band/band-actions";
import BandDateLink from "@/features/home/components/band/band-date-link";
import type { IBandAction } from "@/features/home/components/band/band-link";
import CategoryButton from "@/features/home/components/band/category-button";
import DailyChips from "@/features/home/components/band/daily-chips";
import HomeBand from "@/features/home/components/band/home-band";
import useBandCopy from "@/features/home/hooks/use-band-copy";
import { bandStage } from "@/features/home/utils/band-stage";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import type { ITodayActivity } from "@/lib/progress/metrics/daily-goal";
import type { IStreak } from "@/lib/progress/metrics/streak";

interface IDashboardBandProps {
	level: ExamLevel;
	examDate: string | null;
	/** Whole days until the exam, 0 on the day itself, negative once it is past. */
	daysLeft: number | null;
	passed: boolean;
	tier: PlanTier | null;
	nextLesson: { lesson: ILesson; percent: number } | null;
	lessonsLeft: number;
	today: ITodayActivity;
	streak: IStreak | null;
	primary: IBandAction;
	secondary?: IBandAction;
	/** A running mock exam owns the one filled button, so this band's action steps back. */
	demoted: boolean;
}

/** The band of the dashboard: the exam date and countdown, one sentence for the stage the learner is in, and the one next action. */
export default function DashboardBand({
	level,
	examDate,
	daysLeft,
	passed,
	tier,
	nextLesson,
	lessonsLeft,
	today,
	streak,
	primary,
	secondary,
	demoted,
}: IDashboardBandProps) {
	const copy = useBandCopy({
		examDate,
		daysLeft,
		passed,
		tier,
		nextLesson,
		lessonsLeft,
	});

	return (
		<HomeBand
			eyebrow={copy.eyebrow}
			title={copy.title}
			text={copy.text}
			meta={
				<>
					<CategoryButton level={level} />
					<DailyChips today={today} streak={streak} />
					<BandDateLink stage={bandStage(daysLeft, passed)} />
				</>
			}
			actions={
				<BandActions
					primary={primary}
					secondary={secondary}
					demoted={demoted}
				/>
			}
		/>
	);
}
