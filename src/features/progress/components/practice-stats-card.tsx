import { useTranslations } from "use-intl";

interface IPracticeStatsCardProps {
	/** Share of the level's exam questions answered at least once. */
	coverage: number;
	/** Share right over the last 20 first answers, or null with none yet. */
	accuracy: number | null;
	answers: number;
	lessonsDone: number;
	lessonsTotal: number;
}

export default function PracticeStatsCard({
	coverage,
	accuracy,
	answers,
	lessonsDone,
	lessonsTotal,
}: IPracticeStatsCardProps) {
	const t = useTranslations("progress.stats");

	function percent(share: number): string {
		return t("percent", { value: Math.round(share * 100) });
	}

	const figures = [
		{ id: "seenQuestions", value: percent(coverage) },
		{
			id: "recentAccuracy",
			value: accuracy === null ? t("noAccuracy") : percent(accuracy),
		},
		{ id: "answers", value: String(answers) },
		{
			id: "lessonsDone",
			value: t("lessonsValue", { done: lessonsDone, total: lessonsTotal }),
		},
	] as const;

	return (
		<section
			aria-labelledby="stats-title"
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<h2 id="stats-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			<dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
				{figures.map((figure) => (
					<div
						key={figure.id}
						className="rounded-xl bg-tint px-3 py-2.5 dark:bg-accent"
					>
						<dt className="text-[0.8rem] text-muted-foreground">
							{t(figure.id)}
						</dt>
						<dd className="mt-1 font-serif text-[1.45rem] leading-tight tabular-nums">
							{figure.value}
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
