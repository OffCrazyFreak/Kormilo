import type { ExamLevel } from "@/content/course-types";
import DashboardBand from "@/features/home/components/dashboard-band";
import ExamBanner from "@/features/home/components/exam-banner";
import OfficeNotes from "@/features/home/components/office-notes";
import PlanLessonLink from "@/features/home/components/plan-lesson-link";
import PlanSection from "@/features/home/components/plan-section";
import PracticeFocusSection from "@/features/home/components/practice-focus-section";
import ReadinessVerdictSection from "@/features/home/components/readiness-verdict-section";
import WeekSection from "@/features/home/components/week-section";
import useBandActions from "@/features/home/hooks/use-band-actions";
import usePlanRows from "@/features/home/hooks/use-plan-rows";
import { lessonProgress } from "@/features/home/utils/lesson-progress";
import { inOfficeNotesWindow } from "@/features/home/utils/office-notes-window";
import { planTier } from "@/features/home/utils/plan-tier";
import { weakAreaList } from "@/features/home/utils/weak-area-list";
import useCourse from "@/lib/content/course-context";
import { getExamOffice } from "@/lib/content/course-selectors";
import { subjectGroups } from "@/lib/content/question-groups";
import { daysBetween, toStudyDay } from "@/lib/dates/study-day";
import { continueTarget } from "@/lib/progress/continue-target";
import { todayActivity } from "@/lib/progress/daily-goal";
import { activeExamSession } from "@/lib/progress/exam-session-selectors";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IProgressState } from "@/lib/progress/progress-schema";
import { readiness } from "@/lib/progress/readiness";
import { streak } from "@/lib/progress/streak";

interface IHomeDashboardProps {
	progress: IProgressState;
	level: ExamLevel;
}

export default function HomeDashboard({
	progress,
	level,
}: IHomeDashboardProps) {
	const course = useCourse();

	const today = toStudyDay(new Date());
	const firstAidExempt = isFirstAidExempt(progress, level);
	const passed = progress.passedAt !== null;
	const daysLeft = progress.examDate
		? daysBetween(today, progress.examDate)
		: null;
	const tier = planTier(daysLeft, passed);
	const running = activeExamSession(progress);

	const groups = subjectGroups(course, level, { firstAidExempt });
	const standing = readiness(groups, progress.attempts);
	const target = continueTarget(course, progress, level);

	const lessons = lessonProgress(course, progress, level);
	const lessonsLeft = lessons.total - lessons.done;

	const rows = usePlanRows({
		tier,
		progress,
		level,
		today,
		weakest: standing.weakest,
	});
	const learnerStreak = passed ? null : streak(progress.studyDays, today);

	const actions = useBandActions(target, rows, daysLeft);

	const office = getExamOffice(course, progress.examOffice);
	const showOfficeNotes =
		office !== undefined &&
		office.notes.length > 0 &&
		inOfficeNotesWindow(daysLeft, passed);

	return (
		<div className="flex flex-col gap-4">
			{running && <ExamBanner session={running} />}

			<DashboardBand
				level={level}
				examDate={progress.examDate}
				daysLeft={daysLeft}
				passed={passed}
				tier={tier}
				nextLesson={target}
				lessonsLeft={lessonsLeft}
				today={todayActivity(progress, today)}
				streak={learnerStreak}
				primary={actions.primary}
				secondary={actions.secondary}
				demoted={running !== undefined}
			/>

			<div className="motion-stagger mt-4 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-start">
				<div className="space-y-8 lg:pr-8">
					{rows.length > 0 ? (
						<PlanSection
							rows={rows.slice(1)}
							footer={
								actions.lessonAsLink &&
								target && (
									<PlanLessonLink
										lesson={target.lesson}
										lessonsLeft={lessonsLeft}
									/>
								)
							}
						/>
					) : (
						<PracticeFocusSection
							readiness={standing}
							questionTotals={Object.fromEntries(
								groups.map((group) => [group.id, group.questionIds.length]),
							)}
							weakAreas={weakAreaList(course, level, progress, firstAidExempt)}
						/>
					)}
				</div>

				<div className="mt-8 space-y-8 border-t border-border pt-8 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
					{rows.length > 0 && <ReadinessVerdictSection readiness={standing} />}

					<WeekSection
						studyDays={progress.studyDays}
						today={today}
						streak={learnerStreak}
						lessonsDone={lessons.done}
						lessonsTotal={lessons.total}
					/>

					{showOfficeNotes && <OfficeNotes office={office} />}
				</div>
			</div>
		</div>
	);
}
