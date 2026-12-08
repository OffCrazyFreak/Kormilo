import { Link } from "@tanstack/react-router";
import { ArrowRight, Timer } from "lucide-react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import useExamClock from "@/features/exam/hooks/use-exam-clock";
import { formatClock } from "@/features/exam/utils/exam-timer";
import { answeredCount } from "@/lib/progress/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";

interface IResumeCardProps {
	session: IExamSession;
}

function ignoreExpiry() {}

/** A started exam waits here; its clock keeps running while the learner is away. */
export default function ResumeCard({ session }: IResumeCardProps) {
	const remaining = useExamClock(session.endsAt ?? null, ignoreExpiry);
	const timeUp = remaining === 0;
	const t = useTranslations("exam.start.resume");

	return (
		<section
			aria-labelledby="resume-title"
			className="rounded-[1rem] bg-brand p-4 text-[#eaf3ff] dark:ring-1 dark:ring-white/15"
		>
			<p className="font-mono text-[0.74rem] tracking-[0.2em] text-[#ffb43c]">
				{t("eyebrow", { level: session.level })}
			</p>

			<h2 id="resume-title" className="mt-2 font-serif text-2xl text-white">
				{timeUp ? t("timeUpTitle") : t("waitingTitle")}
			</h2>

			<p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.95rem]">
				<span>
					{t("answered", {
						answered: answeredCount(session),
						total: session.questionIds.length,
					})}
				</span>

				{remaining !== null && !timeUp && (
					<span className="inline-flex items-center gap-2">
						<Timer className="size-4" aria-hidden="true" />
						{t("timeLeft", { time: formatClock(remaining) })}
					</span>
				)}
			</p>

			<Button
				asChild
				className="mt-4 h-12 w-full rounded-full bg-[#ffb43c] text-[1rem] font-semibold text-[#002c78] hover:bg-[#ffc25e] sm:w-auto sm:px-7"
			>
				<Link to="/ispit/$sessionId" params={{ sessionId: session.id }}>
					{timeUp ? t("viewResult") : t("continue")}
					<ArrowRight className="size-4" aria-hidden="true" />
				</Link>
			</Button>

			<p className="mt-3 text-[0.85rem] text-[#eaf3ff]/80">
				{timeUp ? t("timeUpNote") : t("discardNote")}
			</p>
		</section>
	);
}
