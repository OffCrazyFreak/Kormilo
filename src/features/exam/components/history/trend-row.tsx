import { useTranslations } from "use-intl";
import ExamTrend, { TREND_LENGTH } from "@/components/custom/exam/exam-trend";
import type { IExamSession } from "@/lib/progress/progress-schema";

interface ITrendRowProps {
	/** Newest first, as the history lists them. */
	sessions: IExamSession[];
}

export default function TrendRow({ sessions }: ITrendRowProps) {
	const t = useTranslations("exam.history");

	return (
		<section
			aria-labelledby="trend-title"
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<div className="flex items-baseline justify-between gap-3">
				<h2 id="trend-title" className="font-serif text-xl">
					{t("trend.heading")}
				</h2>
				<span className="text-[0.82rem] text-muted-foreground">
					{t("trend.range", { count: Math.min(sessions.length, TREND_LENGTH) })}
				</span>
			</div>

			<ExamTrend sessions={sessions} />
		</section>
	);
}
