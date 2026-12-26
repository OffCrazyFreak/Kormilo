import { type ReactNode, useId, useState } from "react";
import { useTranslations } from "use-intl";
import AnswerOption from "@/components/custom/question/answer-option";
import { optionFeedback } from "@/components/custom/question/grade-answer";
import QuestionFeedback from "@/components/custom/question/question-feedback";
import type { IQuestion } from "@/content/types";
import { displayOptions } from "@/lib/content/option-order";
import { isCorrectSelection } from "@/lib/exam/grade-selection";
import { cn } from "@/lib/utils";

export interface IQuestionViewProps {
	question: IQuestion;
	selected: string[];
	onSelectedChange: (selected: string[]) => void;
	/** Shows right and wrong options with the explanation; the exam keeps this off until the result. */
	revealed: boolean;
	/** Off inside the lesson the question belongs to. */
	showLessonLink?: boolean;
	/** A finished answer shown for review: options are a plain list, so screen readers do not offer them as changeable. */
	readOnly?: boolean;
	/** The grade to show instead of grading the selection again; null shows the explanation with no verdict. */
	correct?: boolean | null;
	marker?: ReactNode;
	reportControl?: ReactNode;
	visual?: ReactNode;
	className?: string;
}

const MARKERS = "ABCDEFGH";

/** One question as learn, practice and exam show it; the caller owns the check button and what an answer records. */
export default function QuestionView({
	question,
	selected,
	onSelectedChange,
	revealed,
	showLessonLink = true,
	readOnly = false,
	correct,
	marker,
	reportControl,
	visual,
	className,
}: IQuestionViewProps) {
	const baseId = useId();
	const t = useTranslations("question");
	const [revealedAtMount] = useState(revealed);
	const promptId = `${baseId}-prompt`;
	const multiple = question.type === "multi";

	function handleToggle(optionId: string, checked: boolean) {
		if (!multiple) {
			onSelectedChange([optionId]);
			return;
		}

		onSelectedChange(
			checked
				? [...selected, optionId]
				: selected.filter((id) => id !== optionId),
		);
	}

	const options = displayOptions(question).map((option, index) => (
		<AnswerOption
			key={option.id}
			option={option}
			name={`${baseId}-options`}
			marker={question.type === "true-false" ? null : (MARKERS[index] ?? null)}
			multiple={multiple}
			checked={selected.includes(option.id)}
			feedback={revealed ? optionFeedback(option, selected, multiple) : null}
			onToggle={handleToggle}
			readOnly={readOnly}
		/>
	));

	return (
		<div className={cn("space-y-4", className)}>
			{marker}

			<div className="flex items-start justify-between gap-2">
				<p id={promptId} className="text-[1.08rem] leading-snug font-semibold">
					{question.prompt}
				</p>

				{reportControl}
			</div>

			{visual}

			{multiple && (
				<p className="text-[0.88rem] text-muted-foreground">{t("selectAll")}</p>
			)}

			{readOnly ? (
				<ul aria-labelledby={promptId} className="list-none space-y-3 p-0">
					{options}
				</ul>
			) : multiple ? (
				<fieldset
					aria-labelledby={promptId}
					className="min-w-0 space-y-3 border-0 p-0"
				>
					{options}
				</fieldset>
			) : (
				<div role="radiogroup" aria-labelledby={promptId} className="space-y-3">
					{options}
				</div>
			)}

			<div aria-live="polite">
				{revealed && (
					<QuestionFeedback
						question={question}
						correct={
							correct === undefined
								? isCorrectSelection(question, selected)
								: correct
						}
						showLessonLink={showLessonLink}
						takeFocus={!revealedAtMount}
					/>
				)}
			</div>
		</div>
	);
}
