import { useTranslations } from "use-intl";
import type { ExamLevel } from "@/content/course-types";
import type { ILesson } from "@/content/types";
import BandLink, {
	type IBandAction,
} from "@/features/home/components/band-link";
import CategoryButton from "@/features/home/components/category-button";
import DailyChips from "@/features/home/components/daily-chips";
import ExamDateLink from "@/features/home/components/exam-date-link";
import HomeBand from "@/features/home/components/home-band";
import useBandCopy from "@/features/home/hooks/use-band-copy";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import type { ITodayActivity } from "@/lib/progress/daily-goal";
import type { IStreak } from "@/lib/progress/streak";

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
	const t = useTranslations("home.band");

	const copy = useBandCopy({
		examDate,
		daysLeft,
		passed,
		tier,
		nextLesson,
		lessonsLeft,
	});
	const dateMissing = examDate === null && !passed;
	const datePast =
		!passed && examDate !== null && daysLeft !== null && daysLeft < 0;

	return (
		<HomeBand
			eyebrow={copy.eyebrow}
			title={copy.title}
			text={copy.text}
			meta={
				<>
					<CategoryButton level={level} />
					<DailyChips today={today} streak={streak} />
					{dateMissing && <ExamDateLink>{t("setDate")}</ExamDateLink>}
					{datePast && <ExamDateLink>{t("changeDate")}</ExamDateLink>}
				</>
			}
			actions={
				<>
					<BandLink
						link={primary.link}
						variant={demoted ? "outline" : "primary"}
					>
						{primary.label}
					</BandLink>
					{secondary && !demoted && (
						<BandLink link={secondary.link} variant="outline">
							{secondary.label}
						</BandLink>
					)}
				</>
			}
		/>
	);
}
