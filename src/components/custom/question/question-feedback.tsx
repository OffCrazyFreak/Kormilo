import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, CircleX } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import { useIsFlatSurface } from "@/components/custom/surface/flat-surface";
import type { IQuestion } from "@/content/types";
import { cn } from "@/lib/utils";

interface IQuestionFeedbackProps {
	question: IQuestion;
	/** Null for an unanswered question: the explanation shows with no verdict. */
	correct: boolean | null;
	showLessonLink: boolean;
	/** False when the question was already answered on first render, so opening a page never jumps focus. */
	takeFocus: boolean;
}

export default function QuestionFeedback({
	question,
	correct,
	showLessonLink,
	takeFocus,
}: IQuestionFeedbackProps) {
	const panelRef = useRef<HTMLDivElement>(null);
	const t = useTranslations("question");
	const flat = useIsFlatSurface();

	// Screen reader and keyboard users land on the result right after checking.
	useEffect(() => {
		if (takeFocus) {
			panelRef.current?.focus();
		}
	}, [takeFocus]);

	return (
		<div
			ref={panelRef}
			tabIndex={-1}
			className={cn(
				"motion-rise-in border-l-4 focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60",
				flat ? "py-1 pl-4" : "rounded-2xl bg-card p-4",
				correct === null
					? "border-border"
					: correct
						? "border-emerald-600"
						: "border-rose-600",
			)}
		>
			{correct !== null && (
				<p
					className={cn(
						"mb-2 flex items-center gap-2 text-[1.05rem] font-semibold",
						correct
							? "text-emerald-700 dark:text-emerald-400"
							: "text-rose-700 dark:text-rose-400",
					)}
				>
					{correct ? (
						<CircleCheck className="size-5" aria-hidden="true" />
					) : (
						<CircleX className="size-5" aria-hidden="true" />
					)}
					{correct ? t("correct") : t("incorrect")}
				</p>
			)}

			<p className="text-[0.98rem] leading-relaxed">{question.explanation}</p>

			{question.ruleRef && (
				<p className="mt-3 font-mono text-[0.78rem] text-muted-foreground">
					<span className="font-semibold tracking-wider">{t("rule")}</span>{" "}
					{question.ruleRef}
				</p>
			)}

			{showLessonLink && question.lesson && (
				<Link
					to="/lekcije/$area/$lesson"
					params={{ area: question.area, lesson: question.lesson }}
					className="mt-3 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-ocean hover:text-ink dark:text-[#4cc2ff] dark:hover:text-white"
				>
					{t("readLesson")}
					<ArrowRight className="size-4" aria-hidden="true" />
				</Link>
			)}
		</div>
	);
}
