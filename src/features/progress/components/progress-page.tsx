import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import useReadinessVerdict from "@/components/custom/readiness/use-readiness-verdict";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import BadgesSection from "@/features/progress/components/badges-section";
import ExamSection from "@/features/progress/components/exam-section";
import ProgressSkeleton from "@/features/progress/components/progress-skeleton";
import ReadinessSection from "@/features/progress/components/readiness-section";
import SignInStrip from "@/features/progress/components/sign-in-strip";
import StatsSection from "@/features/progress/components/stats-section";
import StudyDaysSection from "@/features/progress/components/study-days-section";
import { createBadgeContext } from "@/features/progress/utils/badge-types";
import useAuthStatus from "@/lib/auth/use-auth-status";
import useCourse from "@/lib/content/course-context";
import { courseLessonOrder } from "@/lib/content/lesson-order";
import { subjectGroups } from "@/lib/content/question-groups";
import { toStudyDay } from "@/lib/dates/study-day";
import { finishedExamSessions } from "@/lib/progress/exam/exam-session-selectors";
import {
	coverage,
	measuredAttempts,
	recentAccuracy,
} from "@/lib/progress/metrics/accuracy";
import { readiness } from "@/lib/progress/metrics/readiness";
import { streak } from "@/lib/progress/metrics/streak";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

export default function ProgressPage() {
	const course = useCourse();

	const t = useTranslations("progress");
	const { progress, ready, level } = useProgress();
	const { viewer } = useAuthStatus();

	const firstAidExempt = isFirstAidExempt(progress, level);
	const groups = subjectGroups(course, level, { firstAidExempt });
	const pool = groups.flatMap((group) => group.questionIds);
	const measured = measuredAttempts(progress.attempts);
	const today = toStudyDay(new Date());

	const lessons = courseLessonOrder(course, level, { firstAidExempt });

	const standing = readiness(groups, progress.attempts);
	const verdict = useReadinessVerdict(standing);

	const isNewLearner =
		progress.attempts.length === 0 &&
		Object.keys(progress.lessonsDone).length === 0 &&
		Object.keys(progress.badges).length === 0 &&
		progress.passedAt === null;

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>

			{!ready ? (
				<>
					<Skeleton className="mt-2 h-5 w-3/4" />
					<ProgressSkeleton />
				</>
			) : (
				<div className="motion-fade-in">
					<p className="mt-1 text-[0.95rem] leading-relaxed">
						{isNewLearner ? t("emptyVerdict") : verdict}
					</p>

					{isNewLearner ? (
						<section
							aria-labelledby="start-title"
							className="mt-8 border-t border-border pt-8"
						>
							<h2 id="start-title" className="font-serif text-xl">
								{t("start.title")}
							</h2>
							<p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
								{t("start.text")}
							</p>
							<Button
								size="primary"
								asChild
								className="mt-4 w-full sm:w-auto sm:px-4"
							>
								<Link
									to="/vjezba/serija"
									search={{ mode: "mjesovito", length: 10 }}
								>
									{t("start.cta")}
								</Link>
							</Button>
						</section>
					) : (
						<div className="mt-8 lg:grid lg:grid-cols-2 lg:items-start">
							<div className="lg:sticky lg:top-6 lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto lg:pr-8">
								<ReadinessSection
									readiness={standing}
									questionTotals={Object.fromEntries(
										groups.map((group) => [group.id, group.questionIds.length]),
									)}
								/>
							</div>

							<div className="mt-8 space-y-8 border-t border-border pt-8 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
								<ExamSection sessions={finishedExamSessions(progress)} />

								<div className="border-t border-border pt-8">
									<StudyDaysSection
										streak={streak(progress.studyDays, today)}
										studyDays={progress.studyDays}
										today={today}
										passedAt={progress.passedAt}
									/>
								</div>

								<div className="border-t border-border pt-8">
									<StatsSection
										coverage={coverage(measured, pool)}
										accuracy={recentAccuracy(measured, pool).accuracy}
										answers={measured.length}
										lessonsDone={
											lessons.filter(
												(lesson) =>
													progress.lessonsDone[lesson.slug] !== undefined,
											).length
										}
										lessonsTotal={lessons.length}
									/>
								</div>
							</div>
						</div>
					)}

					{viewer.status === "anonymous" && (
						<div className="mt-8">
							<SignInStrip />
						</div>
					)}

					{!isNewLearner && (
						<div className="mt-8 border-t border-border pt-8">
							<BadgesSection
								context={createBadgeContext(progress, course, level)}
							/>
						</div>
					)}
				</div>
			)}
		</PageShell>
	);
}
