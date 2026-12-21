import type { ExamLevel, ICourse } from "@/content/course-types";
import { ALL_DECKS, deckCards, deckStats } from "@/lib/practice/flashcard-deck";
import { modeQuestionIds } from "@/lib/practice/practice-pool";
import type { IProgressState } from "@/lib/progress/progress-schema";

export interface IPlanReviews {
	dueQuestions: number;
	dueCards: number;
	hasOralCards: boolean;
}

/** Questions and cards to review today, plus whether there are any oral cards. */
export function dueCounts(
	course: ICourse,
	progress: IProgressState,
	level: ExamLevel,
	today: string,
): IPlanReviews {
	const cards = deckStats(
		deckCards(course, level, ALL_DECKS),
		progress.cardBoxes,
		today,
	);

	return {
		dueQuestions: modeQuestionIds(
			course,
			{ mode: "ponavljanje", level },
			{ progress, today },
		).length,
		dueCards: cards.toReview,
		hasOralCards: cards.total > 0,
	};
}
