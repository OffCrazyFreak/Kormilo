import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import lectureZero from "@/content/voditelj-brodice/lecture-0";
import BadgeCelebration from "@/features/progress/components/badge-celebration";
import BadgesSection from "@/features/progress/components/badges-section";
import ExamSummaryCard from "@/features/progress/components/exam-summary-card";
import LocalOnlyCard from "@/features/progress/components/local-only-card";
import PracticeStatsCard from "@/features/progress/components/practice-stats-card";
import ProgressSkeleton from "@/features/progress/components/progress-skeleton";
import ReadinessPanel from "@/features/progress/components/readiness-panel";
import StudyDaysCard from "@/features/progress/components/study-days-card";
import useBadgeAwards from "@/features/progress/hooks/use-badge-awards";
import useAuthStatus from "@/lib/auth/use-auth-status";
import useCourse from "@/lib/content/course-context";
import { courseLessonOrder } from "@/lib/content/lesson-order";
import { subjectGroups } from "@/lib/content/question-groups";
import { toStudyDay } from "@/lib/dates/study-day";
import {
	coverage,
	measuredAttempts,
	recentAccuracy,
} from "@/lib/progress/accuracy";
import { finishedExamSessions } from "@/lib/progress/exam-session-selectors";
import { isFirstAidExempt, setPassed } from "@/lib/progress/progress-actions";
import { hasAnyProgress } from "@/lib/progress/progress-schema";
import { readiness } from "@/lib/progress/readiness";
import { streak } from "@/lib/progress/streak";
import useProgress from "@/lib/progress/use-progress";

export default function ProgressPage() {
	const course = useCourse();

	const t = useTranslations("progress");
	const { progress, ready, level, update } = useProgress();
	const { viewer } = useAuthStatus();
	const awards = useBadgeAwards();

	const groups = subjectGroups(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	});
	const pool = groups.flatMap((group) => group.questionIds);
	const measured = measuredAttempts(progress.attempts);
	// Lekcija 0 is not counted, like in the lesson list and the sidebar, which count the area lessons.
	const lessons = courseLessonOrder(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	}).filter((lesson) => lesson.slug !== course.introLessonSlug);
	const today = toStudyDay(new Date());

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>
			<p className="mt-1 text-[0.95rem] text-muted-foreground">
				{t("subtitle", { level })}
			</p>

			{!ready ? (
				<ProgressSkeleton />
			) : (
				<div className="motion-fade-in">
					{awards.fresh.length > 0 && (
						<div className="mt-8">
							<BadgeCelebration
								badgeIds={awards.fresh}
								onDismiss={awards.dismiss}
							/>
						</div>
					)}

					{!hasAnyProgress(progress) && (
						<p className="mt-8 rounded-[0.9rem] bg-tint p-4 text-[0.95rem] leading-relaxed dark:bg-accent">
							{t.rich("empty", {
								link: (chunks) => (
									<Link
										to="/ucenje/$area/$lesson"
										params={{
											area: lectureZero.area,
											lesson: lectureZero.slug,
										}}
										className="font-semibold text-ocean underline underline-offset-2 dark:text-[#4cc2ff]"
									>
										{chunks}
									</Link>
								),
							})}
						</p>
					)}

					<div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:items-start">
						<div className="space-y-4">
							<ReadinessPanel
								readiness={readiness(groups, progress.attempts)}
							/>
							<PracticeStatsCard
								coverage={coverage(measured, pool)}
								accuracy={recentAccuracy(measured, pool).accuracy}
								answers={measured.length}
								lessonsDone={
									lessons.filter(
										(lesson) => progress.lessonsDone[lesson.slug] !== undefined,
									).length
								}
								lessonsTotal={lessons.length}
							/>
						</div>

						<div className="space-y-4">
							<StudyDaysCard
								streak={streak(progress.studyDays, today)}
								totalDays={progress.studyDays.length}
								passedAt={progress.passedAt}
								onPassedChange={(passed) =>
									update((current) => setPassed(current, passed, Date.now()))
								}
							/>
							<ExamSummaryCard sessions={finishedExamSessions(progress)} />
							{viewer.status === "anonymous" && <LocalOnlyCard />}
						</div>
					</div>

					<div className="mt-8">
						<BadgesSection earned={progress.badges} fresh={awards.fresh} />
					</div>
				</div>
			)}
		</PageShell>
	);
}
