import { useTranslations } from "use-intl";
import useSubjectLabel from "@/components/custom/readiness/use-subject-label";
import type { ExamLevel } from "@/content/course-types";
import { dueCounts } from "@/features/home/utils/due-counts";
import { type IPlanRow, PLAN_ROWS } from "@/features/home/utils/plan-rows";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import useCourse from "@/lib/content/course-context";
import { finishedExamSessions } from "@/lib/progress/exam/exam-session-selectors";
import type { ISubjectReadiness } from "@/lib/progress/metrics/readiness";
import type { IProgressState } from "@/lib/progress/progress-schema";

interface IPlanInput {
	tier: PlanTier | null;
	progress: IProgressState;
	level: ExamLevel;
	today: string;
	weakest: ISubjectReadiness | null;
}

/** What is worth doing before the exam; empty until the last two weeks. */
export default function usePlanRows({
	tier,
	progress,
	level,
	today,
	weakest,
}: IPlanInput): IPlanRow[] {
	const course = useCourse();
	const t = useTranslations("home.plan");
	const subjectLabel = useSubjectLabel();

	const buildRows = tier ? PLAN_ROWS[tier] : undefined;

	if (!buildRows) {
		return [];
	}

	return buildRows({
		t,
		subjectLabel,
		weakest,
		firstMock: finishedExamSessions(progress).length === 0,
		due: () => dueCounts(course, progress, level, today),
	});
}
