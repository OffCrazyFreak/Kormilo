import type { ExamLevel, ICourse } from "@/content/course-types";
import { ALL_DECKS, deckCards, deckStats } from "@/lib/practice/flashcard-deck";
import { modeQuestionIds } from "@/lib/practice/practice-pool";
import type { IProgressState } from "@/lib/progress/progress-schema";

/** Questions to review and oral cards on the schedule today. */
export function dueCounts(
	course: ICourse,
	progress: IProgressState,
	level: ExamLevel,
	today: string,
): { dueQuestions: number; dueCards: number } {
	return {
		dueQuestions: modeQuestionIds(
			course,
			{ mode: "ponavljanje", level },
			{ progress, today },
		).length,
		dueCards: deckStats(
			deckCards(course, level, ALL_DECKS),
			progress.cardBoxes,
			today,
		).toReview,
	};
}
