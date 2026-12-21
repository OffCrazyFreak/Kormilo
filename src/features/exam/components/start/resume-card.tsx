import { Link } from "@tanstack/react-router";
import { ArrowRight, Timer } from "lucide-react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import useExamClock from "@/hooks/use-exam-clock";
import { formatClock } from "@/lib/exam/exam-timer";
import { answeredCount } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";

interface IResumeCardProps {
	session: IExamSession;
	outdated: boolean;
}

function ignoreExpiry() {}

function resumeCopy(outdated: boolean, timeUp: boolean) {
	if (outdated)
		return {
			title: "outdatedTitle",
			action: "view",
			note: "outdatedNote",
		} as const;
	if (timeUp)
		return {
			title: "timeUpTitle",
			action: "viewResult",
			note: "timeUpNote",
		} as const;
	return {
		title: "waitingTitle",
		action: "continue",
		note: "discardNote",
	} as const;
}

/** A started exam waits here; its clock keeps running while the learner is away. */
export default function ResumeCard({ session, outdated }: IResumeCardProps) {
	const remaining = useExamClock(
		outdated ? null : (session.endsAt ?? null),
		ignoreExpiry,
	);
	const copy = resumeCopy(outdated, remaining === 0);
	const t = useTranslations("exam.start.resume");

	return (
		<section
			aria-labelledby="resume-title"
			className="rounded-[1rem] bg-brand p-4 text-[#eaf3ff] dark:ring-1 dark:ring-white/15"
		>
			<p className="font-mono text-[0.74rem] tracking-[0.2em] text-[#ffb43c]">
				{t(outdated ? "saved" : "eyebrow", { level: session.level })}
			</p>

			<h2 id="resume-title" className="mt-2 font-serif text-2xl text-white">
				{t(copy.title)}
			</h2>

			<p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.95rem]">
				<span>
					{t("answered", {
						answered: answeredCount(session),
						total: session.questionIds.length,
					})}
				</span>

				{!outdated && remaining !== null && remaining > 0 && (
					<span className="inline-flex items-center gap-2">
						<Timer className="size-4" aria-hidden="true" />
						{t("timeLeft", { time: formatClock(remaining) })}
					</span>
				)}
			</p>

			<Button
				size="primary"
				asChild
				className="text-[1rem] mt-4 w-full bg-[#ffb43c] text-[#002c78] hover:bg-[#ffc25e] sm:w-auto sm:px-3.5"
			>
				<Link
					aria-label={outdated ? t("viewSaved") : undefined}
					to="/ispit/$sessionId"
					params={{ sessionId: session.id }}
				>
					{t(copy.action)}
					<ArrowRight className="size-4" aria-hidden="true" />
				</Link>
			</Button>

			<p className="mt-3 text-[0.85rem] text-[#eaf3ff]/80">{t(copy.note)}</p>
		</section>
	);
}
