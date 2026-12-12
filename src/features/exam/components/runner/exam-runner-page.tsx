import { Link, Navigate, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import ExamRunner from "@/features/exam/components/runner/exam-runner";
import ExamSkeleton from "@/features/exam/components/shared/exam-skeleton";
import { examBlocks, isPlayableExam } from "@/features/exam/utils/exam-blocks";
import useCourse from "@/lib/content/course-context";
import { discardExamSession } from "@/lib/progress/exam-session-actions";
import { findExamSession } from "@/lib/progress/exam-session-selectors";
import useProgress from "@/lib/progress/use-progress";
import { SITE_NAME } from "@/lib/seo/site";

interface IExamRunnerPageProps {
	sessionId: string;
	questionNumber: number | undefined;
}

interface IMissingExamProps {
	title: string;
	description: string;
	/** Shown for a stored exam that can no longer run, so the learner can drop it. */
	action?: ReactNode;
}

function MissingExam({ title, description, action }: IMissingExamProps) {
	const t = useTranslations("exam.runner");

	return (
		<PageShell width="narrow">
			{/* The route head says "in progress" because only the browser knows whether the exam exists. */}
			<title>{`${title} | ${SITE_NAME}`}</title>
			<h1 className="font-serif text-3xl leading-tight">{title}</h1>
			<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
				{description}
			</p>

			<div className="mt-8 flex flex-wrap gap-2">
				<Button
					asChild
					className="h-12 rounded-full px-6 text-[1rem] font-semibold"
				>
					<Link to="/ispit">{t("backToStart")}</Link>
				</Button>
				{action}
			</div>
		</PageShell>
	);
}

export default function ExamRunnerPage({
	sessionId,
	questionNumber,
}: IExamRunnerPageProps) {
	const course = useCourse();

	const navigate = useNavigate();
	const { progress, ready, update } = useProgress();
	const session = findExamSession(progress, sessionId);
	const t = useTranslations("exam.runner");

	if (!ready) {
		return (
			<PageShell width="reading">
				<ExamSkeleton />
			</PageShell>
		);
	}

	if (!session) {
		return (
			<MissingExam
				title={t("missing.title")}
				description={t("missing.description")}
			/>
		);
	}

	if (session.finishedAt !== null) {
		return (
			<Navigate
				to="/ispit/rezultat/$sessionId"
				params={{ sessionId }}
				replace
			/>
		);
	}

	if (
		!isPlayableExam(
			course,
			session.level,
			examBlocks(course, session.level, session.questionIds),
		)
	) {
		return (
			<MissingExam
				title={t("outdated.title")}
				description={t("outdated.description")}
				action={
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							update((current) => discardExamSession(current, sessionId));
							void navigate({ to: "/ispit" });
						}}
						className="h-12 rounded-full px-6 text-[1rem] font-semibold"
					>
						{t("outdated.discard")}
					</Button>
				}
			/>
		);
	}

	return <ExamRunner session={session} questionNumber={questionNumber} />;
}
