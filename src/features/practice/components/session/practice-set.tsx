import { Flag } from "lucide-react";
import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import CourseQuestionView from "@/components/custom/question/course-question-view";
import { Button } from "@/components/ui/button";
import type { IQuestion } from "@/content/types";
import LeaveSetSheet from "@/features/practice/components/session/leave-set-sheet";
import SessionActionBar from "@/features/practice/components/session/session-action-bar";
import SessionEnd from "@/features/practice/components/session/session-end";
import SessionTopBar from "@/features/practice/components/session/session-top-bar";
import { DOUBLE_TAP_GUARD_MS } from "@/features/practice/constants/double-tap";
import { isCorrectSelection } from "@/lib/exam/grade-selection";
import { answerHaptic } from "@/lib/haptics";
import {
	type ISessionAnswer,
	practiceSessionReducer,
	startSession,
} from "@/lib/practice/practice-session";
import type { IPracticeSnapshot } from "@/lib/practice/practice-snapshot";
import { recordAnswer, toggleFlag } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";
import randomId from "@/lib/random-id";
import { clearSnapshot, writeSnapshot } from "@/lib/session/session-snapshot";

interface IPracticeSetProps {
	title: string;
	questions: IQuestion[];
	deferFeedback: boolean;
	/** Where this set is saved while it runs, so it can be continued. */
	snapshotKey: string;
	resume: IPracticeSnapshot | null;
	onAgain: (answers: ISessionAnswer[]) => void;
}

export default function PracticeSet({
	title,
	questions,
	deferFeedback,
	snapshotKey,
	resume,
	onAgain,
}: IPracticeSetProps) {
	const { progress, update } = useProgress();
	const t = useTranslations("practice");
	const [sessionId] = useState(() => resume?.sessionId ?? randomId());
	const [leaving, setLeaving] = useState(false);
	const checkedAt = useRef(0);
	const questionRef = useRef<HTMLElement>(null);
	const shownIndex = useRef<number | null>(null);

	const [state, dispatch] = useReducer(
		practiceSessionReducer,
		null,
		() =>
			resume?.state ??
			startSession(
				questions.map((question) => question.id),
				deferFeedback,
			),
	);

	useEffect(() => {
		writeSnapshot(snapshotKey, { sessionId, state });
	}, [snapshotKey, sessionId, state]);

	const question = questions[state.index];
	const isLast = state.index === questions.length - 1;

	// The button that moved on is gone or disabled now, so keyboard and screen reader users start again at the new question.
	useEffect(() => {
		if (shownIndex.current !== null && shownIndex.current !== state.index) {
			questionRef.current?.focus({ preventScroll: true });
		}

		shownIndex.current = state.index;
	}, [state.index]);

	if (state.phase === "finished" || !question) {
		return (
			<SessionEnd
				title={title}
				questions={questions}
				answers={state.answers}
				onAgain={onAgain}
			/>
		);
	}

	const flagged = progress.flagged[question.id] !== undefined;
	const checked = state.phase === "checked";

	function handleToggleFlag() {
		if (question) {
			update((current) => toggleFlag(current, question.id, Date.now()));
		}
	}

	// A new question starts at the top, so a long explanation never leaves the next prompt scrolled away.
	function scrollToTop() {
		window.scrollTo({ top: 0 });
	}

	function handleCheck() {
		if (
			!question ||
			state.phase !== "answering" ||
			state.selected.length === 0
		) {
			return;
		}

		checkedAt.current = Date.now();

		const correct = isCorrectSelection(question, state.selected);

		dispatch({ type: "check", correct });

		// The answer is felt only when it is shown; a deferred set keeps it for the end.
		if (!deferFeedback) {
			answerHaptic(correct);
		}

		update((current) =>
			recordAnswer(current, {
				id: randomId(),
				questionId: question.id,
				correct,
				selected: state.selected,
				mode: "practice",
				sessionId,
				answeredAt: Date.now(),
			}),
		);

		if (deferFeedback) {
			scrollToTop();
		}
	}

	function handleNext() {
		if (Date.now() - checkedAt.current < DOUBLE_TAP_GUARD_MS) {
			return;
		}

		dispatch({ type: "next" });
		scrollToTop();
	}

	const checkLabel = !deferFeedback
		? t("set.check")
		: isLast
			? t("set.finish")
			: t("set.next");

	return (
		<>
			<SessionTopBar
				title={title}
				closeTo="/vjezba"
				closeLabel={t("set.close")}
				onClose={state.answers.length > 0 ? () => setLeaving(true) : undefined}
				onLeave={() => clearSnapshot(snapshotKey)}
				position={{ current: state.index + 1, total: questions.length }}
				flag={{ flagged, onToggle: handleToggleFlag }}
			/>

			<LeaveSetSheet
				open={leaving}
				answered={state.answers.length}
				onOpenChange={setLeaving}
				onLeave={() => clearSnapshot(snapshotKey)}
			/>

			<PageShell
				width="reading"
				className="pb-[calc(7rem+env(safe-area-inset-bottom))]"
			>
				<section
					ref={questionRef}
					tabIndex={-1}
					aria-label={t("set.questionPosition", {
						current: state.index + 1,
						total: questions.length,
					})}
					className="-m-2 rounded-2xl p-2 focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60"
				>
					<CourseQuestionView
						key={question.id}
						question={question}
						selected={state.selected}
						onSelectedChange={(selected) =>
							dispatch({ type: "select", selected })
						}
						revealed={checked}
					/>
				</section>

				{checked && (
					<Button
						type="button"
						variant="outline"
						onClick={handleToggleFlag}
						aria-pressed={flagged}
						className="mt-3"
					>
						<Flag
							className="size-4"
							fill={flagged ? "currentColor" : "none"}
							aria-hidden="true"
						/>
						{flagged ? t("set.flagged") : t("set.flag")}
					</Button>
				)}
			</PageShell>

			<SessionActionBar>
				{checked ? (
					<Button
						size="primary"
						key="next"
						type="button"
						onClick={handleNext}
						className="text-[1rem] w-full"
					>
						{isLast ? t("set.seeResult") : t("set.next")}
					</Button>
				) : (
					<Button
						size="primary"
						key="check"
						type="button"
						onClick={handleCheck}
						disabled={state.selected.length === 0}
						className="text-[1rem] w-full"
					>
						{checkLabel}
					</Button>
				)}
			</SessionActionBar>
		</>
	);
}
