import { CircleCheck, CircleX, TimerOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import CelebrationBurst from "@/components/custom/celebration/celebration-burst";
import { examResultReason } from "@/content/active-assessment";
import { durationMinutes } from "@/features/exam/utils/exam-dates";
import useCourse from "@/lib/content/course-context";
import { formatDay } from "@/lib/dates/format-day";
import { timerMinutes } from "@/lib/exam/exam-timer";
import passedJustNow from "@/lib/exam/just-finished";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { CELEBRATED_EXAM_SESSION_KEY } from "@/lib/product/storage";
import { endedByClock } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";
import { cn } from "@/lib/utils";

interface IVerdictCardProps {
	session: IExamSession;
	total: number;
}

// Going to the review and back remounts the card, so the tab remembers which exam already had its moment.
function alreadyCelebrated(sessionId: string): boolean {
	try {
		if (
			window.sessionStorage.getItem(CELEBRATED_EXAM_SESSION_KEY) === sessionId
		)
			return true;
		window.sessionStorage.setItem(CELEBRATED_EXAM_SESSION_KEY, sessionId);
	} catch {
		// Without storage a quick revisit may celebrate twice, which is harmless.
	}

	return false;
}

/** Laid out like the commission's record: the official grading writes POLOŽIO or NIJE POLOŽIO, so the verdict is a stamp. */
export default function VerdictCard({ session, total }: IVerdictCardProps) {
	const course = useCourse();

	const t = useTranslations("exam.result.verdict");
	const format = useFormatter();
	const locale = useAppLocale();
	const passed = session.passed === true;
	const reason = examResultReason(course, session.level, passed);
	const finishedAt = session.finishedAt ?? session.startedAt;
	const Icon = passed ? CircleCheck : CircleX;
	const [justPassed, setJustPassed] = useState(false);

	// Decided once after mount, so a render React throws away never spends the celebration.
	useEffect(() => {
		if (!passedJustNow(session)) {
			setJustPassed(false);

			return;
		}

		// A second run for the same exam (Strict Mode) keeps the first answer instead of switching it off.
		if (!alreadyCelebrated(session.id)) {
			setJustPassed(true);
		}
	}, [session]);
	const minutes = durationMinutes(session.startedAt, finishedAt);
	// An untimed exam left open for days would read as thousands of minutes; no timer allows longer than the extended one.
	const showDuration =
		minutes <= (timerMinutes(course, session.level, "extended") ?? 0);
	const when = {
		date: formatDay(finishedAt, locale),
		time: format.dateTime(finishedAt, { hour: "2-digit", minute: "2-digit" }),
	};

	return (
		<section
			aria-labelledby="verdict-title"
			className="relative overflow-hidden rounded-[1rem] bg-brand p-4 text-[#eaf3ff] dark:ring-1 dark:ring-white/15"
		>
			{justPassed && <CelebrationBurst className="top-[-20%]" />}

			<p className="font-mono text-[0.72rem] tracking-[0.2em] text-[#8fd3f7]">
				{t("eyebrow", { level: session.level })}
			</p>
			<p className="mt-1 text-[0.9rem] text-[#eaf3ff]/80">
				{showDuration
					? t("dateWithDuration", { ...when, minutes })
					: t("date", when)}
			</p>

			<div className="mt-4 flex flex-col items-start gap-4">
				<h1
					id="verdict-title"
					className={cn(
						"inline-flex -rotate-2 items-center gap-2 rounded-[0.6rem] border-[3px] px-4 py-2 font-mono text-[1.45rem] font-bold tracking-[0.08em] sm:text-[1.7rem]",
						passed
							? "border-[#5fe0a8] text-[#5fe0a8]"
							: "border-[#ff9aa8] text-[#ff9aa8]",
					)}
				>
					<Icon className="size-7" aria-hidden="true" />
					{passed ? t("passed") : t("failed")}
				</h1>

				<p>
					<span className="block font-serif text-4xl leading-none text-white tabular-nums">
						{session.score ?? 0}
						<span className="text-2xl text-[#eaf3ff]/70">/{total}</span>
					</span>
					<span className="mt-1 block text-[0.85rem] text-[#eaf3ff]/80">
						{t("correctAnswers")}
					</span>
				</p>
			</div>

			<p className="mt-4 text-[0.98rem] leading-relaxed">
				{reason.key === "failedA"
					? t(reason.key, { percent: reason.percent })
					: t(reason.key)}
			</p>

			{endedByClock(session) && (
				<p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[0.85rem]">
					<TimerOff className="size-4" aria-hidden="true" />
					{t("timeUp")}
				</p>
			)}
		</section>
	);
}
