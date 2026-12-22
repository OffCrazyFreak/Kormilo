import { Link } from "@tanstack/react-router";
import { ChevronRight, CircleCheck, CircleX } from "lucide-react";
import { useTranslations } from "use-intl";
import ExamTrend from "@/components/custom/exam/exam-trend";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { totalQuestions } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";
import { cn } from "@/lib/utils";

interface IExamSectionProps {
	/** Finished exams, newest first. */
	sessions: IExamSession[];
}

export default function ExamSection({ sessions }: IExamSectionProps) {
	const t = useTranslations("progress.exams");
	const locale = useAppLocale();
	const latest = sessions[0];
	const passed = sessions.filter((session) => session.passed).length;

	return (
		<section aria-labelledby="exam-summary-title">
			<h2 id="exam-summary-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			{latest ? (
				<>
					<p className="mt-2 text-[1.05rem] font-semibold">
						{t("passedCount", { passed, total: sessions.length })}
					</p>
					<p
						className={cn(
							"mt-1 flex items-center gap-2 text-[0.9rem]",
							latest.passed
								? "text-emerald-700 dark:text-emerald-400"
								: "text-rose-700 dark:text-rose-400",
						)}
					>
						{latest.passed ? (
							<CircleCheck className="size-4" aria-hidden="true" />
						) : (
							<CircleX className="size-4" aria-hidden="true" />
						)}
						{t("latest", {
							date: formatDay(latest.finishedAt ?? latest.startedAt, locale),
							result: latest.passed ? "passed" : "failed",
							score: latest.score ?? 0,
							total: totalQuestions(latest),
						})}
					</p>

					<ExamTrend sessions={sessions} />
				</>
			) : (
				<p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
					{t("empty")}
				</p>
			)}

			<Link
				to={latest ? "/ispit/povijest" : "/ispit"}
				className="mt-3 -ml-2 flex w-fit min-h-11 items-center gap-1 rounded-full px-2 font-semibold text-ocean hover:bg-accent dark:text-[#4cc2ff]"
			>
				{latest ? t("history") : t("start")}
				<ChevronRight className="size-4" aria-hidden="true" />
			</Link>
		</section>
	);
}
