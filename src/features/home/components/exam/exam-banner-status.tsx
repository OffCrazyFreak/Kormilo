import { useTranslations } from "use-intl";
import { formatClock } from "@/lib/exam/exam-timer";
import { answeredCount } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";

interface IExamBannerStatusProps {
	session: IExamSession;
	/** Milliseconds left, or null for an exam without a time limit. */
	remaining: number | null;
}

/** "Preostalo 41:20 · odgovoreno 18 od 50"; without a clock, or once it ran out, only the answers. */
export default function ExamBannerStatus({
	session,
	remaining,
}: IExamBannerStatusProps) {
	const t = useTranslations("home.examBanner");
	const answered = answeredCount(session);
	const total = session.questionIds.length;
	const running = remaining !== null && remaining > 0;

	return (
		<p className="mt-1 text-[0.95rem]">
			{running
				? t("status", { time: formatClock(remaining), answered, total })
				: t("statusNoTime", { answered, total })}
		</p>
	);
}
