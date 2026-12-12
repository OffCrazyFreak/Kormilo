import { Check } from "lucide-react";
import { useTranslations } from "use-intl";
import type { IAnswerOption, IQuestion } from "@/content/types";
import { cn } from "@/lib/utils";

export interface ISampleQuestion
	extends Pick<
		IQuestion,
		"id" | "type" | "prompt" | "explanation" | "ruleRef"
	> {
	options: IAnswerOption[];
}

interface ISampleQuestionProps {
	number: number;
	question: ISampleQuestion;
}

const LETTERS = "ABCDEFGH";

/** One question with every option, the right ones marked and the explanation below; all of it is in the page, so no script is needed to read it. */
export default function SampleQuestion({
	number,
	question,
}: ISampleQuestionProps) {
	const t = useTranslations("samples.question");
	const tNote = useTranslations("question.note");

	return (
		<article className="rounded-2xl border border-ink/10 bg-card p-5">
			<p className="font-mono text-[0.72rem] tracking-[0.16em] text-ocean">
				{t("number", { number })}
			</p>
			<h2 className="mt-2 font-serif text-[1.3rem] leading-snug">
				{question.prompt}
			</h2>
			{question.type === "multi" && (
				<p className="mt-1 text-[0.9rem] text-ink/65">{t("multipleCorrect")}</p>
			)}

			<ol className="mt-4 space-y-2">
				{question.options.map((option, index) => (
					<li
						key={option.id}
						className={cn(
							"flex items-start gap-3 rounded-xl border px-3 py-2.5 text-[0.98rem]",
							option.correct
								? "border-emerald-600 bg-emerald-50 font-medium dark:bg-emerald-950/40"
								: "border-ink/10",
						)}
					>
						<span
							aria-hidden="true"
							className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-muted font-mono text-[0.72rem]"
						>
							{LETTERS[index]}
						</span>
						<span className="min-w-0 flex-1">{option.text}</span>
						{option.correct && (
							<span className="inline-flex shrink-0 items-center gap-1 text-[0.85rem] font-semibold text-emerald-700 dark:text-emerald-400">
								<Check className="size-4" aria-hidden="true" />
								{tNote("correctMissed")}
							</span>
						)}
					</li>
				))}
			</ol>

			<p className="mt-4 text-[0.95rem] leading-relaxed text-ink/80">
				<strong>{t("explanation")}</strong> {question.explanation}
			</p>
			{question.ruleRef && (
				<p className="mt-1 text-[0.85rem] text-ink/60">{question.ruleRef}</p>
			)}
		</article>
	);
}
