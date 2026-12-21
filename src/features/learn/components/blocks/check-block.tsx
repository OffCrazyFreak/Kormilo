import { CircleHelp } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import CourseQuestionView from "@/components/custom/question/course-question-view";
import { FlatSurface } from "@/components/custom/surface/flat-surface";
import { Button } from "@/components/ui/button";
import useCourse from "@/lib/content/course-context";
import { getQuestions } from "@/lib/content/course-selectors";
import { isCorrectSelection } from "@/lib/exam/grade-selection";
import { answerHaptic } from "@/lib/haptics";
import { recordAnswer } from "@/lib/progress/progress-actions";
import type { IProgressState } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";
import randomId from "@/lib/random-id";

function lastCheckAnswer(
	attempts: IProgressState["attempts"],
	questionId: string,
) {
	return [...attempts]
		.reverse()
		.find(
			(attempt) =>
				attempt.mode === "check" && attempt.questionId === questionId,
		);
}

interface ICheckBlockProps {
	questionId: string;
	lessonSlug: string;
	/** One per lesson visit, so a re-read lesson counts as a new first attempt. */
	sessionId: string;
}

export default function CheckBlock({
	questionId,
	lessonSlug,
	sessionId,
}: ICheckBlockProps) {
	const course = useCourse();

	const { progress, ready, update } = useProgress();
	const t = useTranslations("learn");
	// Set once the learner answers or asks to answer again; until then the saved answer is shown.
	const [answer, setAnswer] = useState<{
		selected: string[];
		revealed: boolean;
	} | null>(null);
	const question = getQuestions(course, { ids: [questionId] })[0];
	const saved = ready
		? lastCheckAnswer(progress.attempts, questionId)
		: undefined;
	const selected = answer?.selected ?? saved?.selected ?? [];
	const revealed = answer?.revealed ?? saved !== undefined;

	if (!question) {
		return null;
	}

	function handleCheck() {
		if (!question) {
			return;
		}

		const correct = isCorrectSelection(question, selected);

		setAnswer({ selected, revealed: true });
		answerHaptic(correct);

		update((progress) =>
			recordAnswer(progress, {
				id: randomId(),
				questionId: question.id,
				correct,
				selected,
				mode: "check",
				sessionId,
				answeredAt: Date.now(),
			}),
		);
	}

	return (
		<section
			aria-label={t("blocks.check")}
			className="rounded-[0.9rem] border-2 border-ink/12 bg-[#f4f9ff] p-4 dark:bg-card dark:border-white/20"
		>
			<p className="mb-3 flex items-center gap-2 font-mono text-[0.74rem] font-semibold tracking-[0.16em] text-ocean dark:text-[#4cc2ff]">
				<CircleHelp className="size-4" aria-hidden="true" />
				{t("check.heading")}
			</p>

			<FlatSurface value>
				<CourseQuestionView
					question={question}
					selected={selected}
					onSelectedChange={(next) =>
						setAnswer({ selected: next, revealed: false })
					}
					revealed={revealed}
					showLessonLink={question.lesson !== lessonSlug}
				/>
			</FlatSurface>

			{revealed ? (
				<Button
					size="primary"
					type="button"
					variant="outline"
					onClick={() => setAnswer({ selected: [], revealed: false })}
					className="text-[1rem] mt-4 w-full sm:w-auto sm:px-4"
				>
					{t("check.again")}
				</Button>
			) : (
				<Button
					size="primary"
					type="button"
					onClick={handleCheck}
					disabled={selected.length === 0}
					className="text-[1rem] mt-4 w-full sm:w-auto sm:px-4"
				>
					{t("check.submit")}
				</Button>
			)}
		</section>
	);
}
