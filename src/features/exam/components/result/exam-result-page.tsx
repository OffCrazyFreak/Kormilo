import { Link } from "@tanstack/react-router";
import { History, ListChecks, RotateCcw, SearchCheck } from "lucide-react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import LoginNudgeSlot from "@/components/custom/login-nudge/login-nudge-slot";
import { Button } from "@/components/ui/button";
import type { ICourse } from "@/content/course-types";
import ExamResultShare from "@/features/exam/components/result/exam-result-share";
import ExamReview, {
	type ReviewFilter,
} from "@/features/exam/components/result/exam-review";
import RateOnPlayCard from "@/features/exam/components/result/rate-on-play-card";
import SubjectResultCard from "@/features/exam/components/result/subject-result-card";
import VerdictCard from "@/features/exam/components/result/verdict-card";
import ExamSkeleton from "@/features/exam/components/shared/exam-skeleton";
import { storedSubjectScores } from "@/features/exam/utils/stored-subject-scores";
import useAuthStatus from "@/lib/auth/use-auth-status";
import useCourse from "@/lib/content/course-context";
import {
	findExamSession,
	totalQuestions,
} from "@/lib/progress/exam-session-selectors";
import useProgress from "@/lib/progress/use-progress";

const JUST_FINISHED_MS = 90_000;

// Only the moment of handing in asks for a rating; reading through the history never does.
function passedJustNow(session: {
	passed?: boolean | null;
	finishedAt: number | null;
}): boolean {
	return (
		session.passed === true &&
		session.finishedAt !== null &&
		Date.now() - session.finishedAt < JUST_FINISHED_MS
	);
}

interface IExamResultPageProps {
	sessionId: string;
	review: ReviewFilter | null;
}

function requirementText(
	course: ICourse,
	level: "A" | "B",
	t: ReturnType<typeof useTranslations<"exam.result">>,
): string {
	return level === "A"
		? t("subjects.requirementA", {
				percent: course.examFormats.A.passPercent,
			})
		: t("subjects.requirementB", {
				needed: course.examFormats.B.passPerSubject,
				total: course.examFormats.B.questionsPerSubject,
			});
}

export default function ExamResultPage({
	sessionId,
	review,
}: IExamResultPageProps) {
	const course = useCourse();
	const { progress, ready } = useProgress();
	const signedIn = useAuthStatus().viewer.status === "signed-in";
	const session = findExamSession(progress, sessionId);
	const t = useTranslations("exam.result");

	if (!ready) {
		return (
			<PageShell>
				<ExamSkeleton />
			</PageShell>
		);
	}

	if (!session || session.finishedAt === null) {
		return (
			<PageShell width="narrow">
				<h1 className="font-serif text-3xl leading-tight">
					{session ? t("running.title") : t("missing.title")}
				</h1>
				<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
					{session
						? t("running.description")
						: signedIn
							? t("missing.descriptionSignedIn")
							: t("missing.descriptionSignedOut")}
				</p>
				<Button size="primary" asChild className="text-[1rem] mt-8 px-3">
					{session ? (
						<Link to="/ispit/$sessionId" params={{ sessionId }}>
							{t("running.continue")}
						</Link>
					) : (
						<Link to="/ispit">{t("missing.back")}</Link>
					)}
				</Button>
			</PageShell>
		);
	}

	if (review) {
		return (
			<PageShell width="reading">
				<ExamReview session={session} filter={review} />
			</PageShell>
		);
	}

	const subjects = storedSubjectScores(session, course.subjectLabels);
	const failed = subjects.filter((subject) => !subject.passed).length;
	const mistakes = totalQuestions(session) - (session.score ?? 0);

	return (
		<PageShell>
			<div className="grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-start">
				<div className="space-y-4">
					<VerdictCard session={session} total={totalQuestions(session)} />

					<div className="grid gap-2 sm:grid-cols-2">
						<Button size="primary" asChild className="text-[0.98rem]">
							<Link
								to="/ispit/rezultat/$sessionId"
								params={{ sessionId }}
								search={{ pregled: mistakes > 0 ? "pogreske" : "sva" }}
							>
								<SearchCheck className="size-4" aria-hidden="true" />
								{mistakes > 0
									? t("actions.reviewMistakes")
									: t("actions.reviewAll")}
							</Link>
						</Button>

						<Button
							size="primary"
							asChild
							variant="outline"
							className="text-[0.98rem]"
						>
							{/* Practice modes land with the practice screens; then this opens the weak subjects directly. */}
							<Link to="/vjezba">
								<ListChecks className="size-4" aria-hidden="true" />
								{t("actions.practice")}
							</Link>
						</Button>

						<Button
							size="primary"
							asChild
							variant="outline"
							className="text-[0.98rem]"
						>
							<Link to="/ispit">
								<RotateCcw className="size-4" aria-hidden="true" />
								{t("actions.newExam")}
							</Link>
						</Button>

						<Button
							size="primary"
							asChild
							variant="ghost"
							className="text-[0.98rem]"
						>
							<Link to="/ispit/povijest">
								<History className="size-4" aria-hidden="true" />
								{t("actions.history")}
							</Link>
						</Button>

						<ExamResultShare session={session} />
					</div>

					<RateOnPlayCard justPassed={passedJustNow(session)} />
				</div>

				<section aria-labelledby="subjects-title">
					<div className="flex items-baseline justify-between gap-3">
						<h2 id="subjects-title" className="font-serif text-xl">
							{t("subjects.heading")}
						</h2>
						{subjects.length > 1 && (
							<span className="text-[0.85rem] text-muted-foreground">
								{failed === 0
									? t("subjects.allPassed")
									: t("subjects.failedCount", {
											failed,
											total: subjects.length,
										})}
							</span>
						)}
					</div>

					<ul className="mt-3 space-y-3">
						{subjects.map((subject) => (
							<SubjectResultCard
								key={subject.subjectId}
								subject={subject}
								requirement={requirementText(course, session.level, t)}
							/>
						))}
					</ul>

					<p className="mt-4 text-[0.85rem] leading-relaxed text-muted-foreground">
						{t("simulationNote")}
					</p>
				</section>
			</div>

			<LoginNudgeSlot trigger="exam-result" />
		</PageShell>
	);
}
