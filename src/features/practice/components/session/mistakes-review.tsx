import { useTranslations } from "use-intl";
import CourseQuestionView from "@/components/custom/question/course-question-view";
import { FlatSurface } from "@/components/custom/surface/flat-surface";
import type { IQuestion } from "@/content/types";
import type { ISessionAnswer } from "@/lib/practice/practice-session";

interface IMistakesReviewProps {
	questions: IQuestion[];
	answers: ISessionAnswer[];
}

function ignoreChange() {}

export default function MistakesReview({
	questions,
	answers,
}: IMistakesReviewProps) {
	const t = useTranslations("practice");
	const wrong = answers.filter((answer) => !answer.correct);

	return (
		<ol aria-label={t("end.mistakesLabel")} className="mt-8 space-y-8">
			{wrong.map((answer, position) => {
				const question = questions.find((q) => q.id === answer.questionId);

				return question ? (
					<li
						key={answer.questionId}
						className="rounded-[0.9rem] border border-border bg-card p-4"
					>
						<p className="mb-3 font-mono text-[0.74rem] tracking-[0.16em] text-muted-foreground">
							{t("end.mistakePosition", {
								current: position + 1,
								total: wrong.length,
							})}
						</p>
						<FlatSurface value>
							<CourseQuestionView
								question={question}
								selected={answer.selected}
								onSelectedChange={ignoreChange}
								revealed
							/>
						</FlatSurface>
					</li>
				) : null;
			})}
		</ol>
	);
}
