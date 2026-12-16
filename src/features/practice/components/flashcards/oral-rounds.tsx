import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import FlashCard from "@/features/practice/components/flashcards/flash-card";
import OralSummary from "@/features/practice/components/flashcards/oral-summary";
import EmptySet from "@/features/practice/components/session/empty-set";
import SessionActionBar from "@/features/practice/components/session/session-action-bar";
import SessionTopBar from "@/features/practice/components/session/session-top-bar";
import { DOUBLE_TAP_GUARD_MS } from "@/features/practice/constants/double-tap";
import { deckTitle } from "@/features/practice/utils/deck-title";
import {
	currentCardId,
	flashcardReducer,
	startFlashcards,
} from "@/features/practice/utils/flashcard-session";
import useCourse from "@/lib/content/course-context";
import { subjectOfArea } from "@/lib/content/course-selectors";
import { getRecurringIds } from "@/lib/content/recurring";
import { toStudyDay } from "@/lib/dates/study-day";
import {
	type DeckId,
	deckCards,
	reviewOrder,
} from "@/lib/practice/flashcard-deck";
import {
	flashcardSnapshotKey,
	readFlashcardSnapshot,
} from "@/lib/practice/flashcard-snapshot";
import { gradeCard } from "@/lib/progress/practice/practice-actions";
import useProgress from "@/lib/progress/use-progress";
import { clearSnapshot, writeSnapshot } from "@/lib/session/session-snapshot";

interface IOralRoundsProps {
	deck: DeckId;
	asAskedOnly?: boolean;
}

export default function OralRounds({
	deck,
	asAskedOnly = false,
}: IOralRoundsProps) {
	const course = useCourse();

	const { progress, level, update } = useProgress();
	const t = useTranslations("practice");

	const snapshotKey = flashcardSnapshotKey(deck, asAskedOnly);

	// Cards left by the back button or a menu link continue in the saved order, minus any card that no longer exists.
	const [resume] = useState(() => {
		const snapshot = readFlashcardSnapshot(snapshotKey);
		const all = deckCards(course, level, deck, { asAskedOnly });
		const saved = snapshot?.cardIds.flatMap((id) =>
			all.filter((card) => card.id === id),
		);

		return snapshot && saved && saved.length === snapshot.cardIds.length
			? { state: snapshot.state, cards: saved }
			: null;
	});

	const [cards] = useState(
		() =>
			resume?.cards ??
			reviewOrder(
				deckCards(course, level, deck, { asAskedOnly }),
				progress.cardBoxes,
				toStudyDay(new Date()),
				getRecurringIds(course),
			),
	);

	const [state, dispatch] = useReducer(
		flashcardReducer,
		null,
		() => resume?.state ?? startFlashcards(cards.map((card) => card.id)),
	);

	useEffect(() => {
		writeSnapshot(snapshotKey, {
			cardIds: cards.map((card) => card.id),
			state,
		});
	}, [snapshotKey, cards, state]);

	// A reload keeps the summary because no cleanup runs; leaving it by any route or by "Ponovi" ends the saved round.
	const onSummary = state.phase === "summary";

	useEffect(() => {
		if (onSummary) {
			return () => clearSnapshot(snapshotKey);
		}
	}, [onSummary, snapshotKey]);

	const revealedAt = useRef(0);
	const cardRef = useRef<HTMLElement>(null);
	const shownCard = useRef<string | null>(null);

	const cardId = currentCardId(state);
	const card = cards.find((candidate) => candidate.id === cardId);
	const cardKey = card ? `${state.round}:${card.id}` : null;

	// The grade buttons are gone with the graded card, so focus moves on to the next card.
	useEffect(() => {
		if (
			cardKey &&
			shownCard.current !== null &&
			shownCard.current !== cardKey
		) {
			cardRef.current?.focus({ preventScroll: true });
		}

		shownCard.current = cardKey;
	}, [cardKey]);

	if (cards.length === 0) {
		return (
			<EmptySet
				title={deckTitle(deck, course.subjectLabels, t)}
				message={asAskedOnly ? t("cards.emptyAsAsked") : t("cards.emptyLevel")}
				back={{ to: "/vjezba/usmeno", label: t("cards.back") }}
			/>
		);
	}

	function handleReveal() {
		revealedAt.current = Date.now();
		dispatch({ type: "reveal" });
	}

	function handleGrade(known: boolean) {
		if (
			!card ||
			state.phase !== "back" ||
			Date.now() - revealedAt.current < DOUBLE_TAP_GUARD_MS
		) {
			return;
		}

		dispatch({ type: "grade", known });
		update((current) => gradeCard(current, card.id, known, Date.now()));
		window.scrollTo({ top: 0 });
	}

	const subject = card ? subjectOfArea(course, card.area) : undefined;

	return (
		<>
			<SessionTopBar
				title={deckTitle(deck, course.subjectLabels, t)}
				closeTo="/vjezba/usmeno"
				closeLabel={t("cards.close")}
				itemLabel={t("cards.item")}
				onLeave={() => clearSnapshot(snapshotKey)}
				position={
					card ? { current: state.index + 1, total: state.queue.length } : null
				}
			/>

			{!card ? (
				<OralSummary
					initialState={resume?.state}
					round={state.round}
					known={state.known.length}
					missed={state.missed.length}
					onRepeat={() => dispatch({ type: "repeatMissed" })}
				/>
			) : (
				<>
					<PageShell
						width="reading"
						className="pb-[calc(9rem+env(safe-area-inset-bottom))]"
					>
						<section
							ref={cardRef}
							tabIndex={-1}
							aria-label={t("cards.position", {
								current: state.index + 1,
								total: state.queue.length,
							})}
							className="rounded-[1rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60"
						>
							<FlashCard
								key={cardKey}
								card={card}
								subject={subject ? course.subjectLabels[subject] : ""}
								revealed={state.phase === "back"}
								onReveal={handleReveal}
							/>
						</section>
					</PageShell>

					<SessionActionBar>
						{state.phase === "front" ? (
							<Button
								size="primary"
								key="reveal"
								type="button"
								onClick={handleReveal}
								className="text-[1rem] w-full"
							>
								{t("cards.reveal")}
							</Button>
						) : (
							<>
								<Button
									size="primary"
									key="known"
									type="button"
									onClick={() => handleGrade(true)}
									className="text-[1rem] sm:flex-1"
								>
									{t("cards.known")}
								</Button>
								<Button
									size="primary"
									key="missed"
									type="button"
									variant="outline"
									onClick={() => handleGrade(false)}
									className="text-[1rem] sm:flex-1"
								>
									{t("cards.unknown")}
								</Button>
							</>
						)}
					</SessionActionBar>
				</>
			)}
		</>
	);
}
