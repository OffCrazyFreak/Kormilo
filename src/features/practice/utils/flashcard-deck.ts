import type { ExamLevel, ICourse } from "@/content/course-types";
import type { ExamSubjectId, IStudyCard } from "@/content/types";
import { matchesLevel, subjectOfArea } from "@/lib/content/course-selectors";
import { isRecurring } from "@/lib/content/recurring";
import { isDue } from "@/lib/progress/leitner";
import type { ILeitnerEntry } from "@/lib/progress/progress-schema";

export const ALL_DECKS = "sve";

/** The cards the examiners ask at (nearly) every exam, across all subjects. */
export const RECURRING_DECK = "redovito";

export type DeckId = ExamSubjectId | typeof ALL_DECKS | typeof RECURRING_DECK;

export interface IDeckStats {
	total: number;
	/** Cards last graded "Nisam znao" (Leitner box 1). */
	unknown: number;
	/** Studied cards whose Leitner wait is over. */
	due: number;
	/** Cards never graded. */
	fresh: number;
}

export function deckCards(
	course: ICourse,
	level: ExamLevel,
	deck: DeckId,
	{ asAskedOnly = false }: { asAskedOnly?: boolean } = {},
): IStudyCard[] {
	return course.studyCards
		.filter((card) => matchesLevel(card.level, level))
		.filter((card) => !asAskedOnly || !card.reworded)
		.filter((card) => {
			if (deck === ALL_DECKS) {
				return true;
			}

			return deck === RECURRING_DECK
				? isRecurring(course, card.id)
				: subjectOfArea(course, card.area) === deck;
		});
}

function isWaiting(entry: ILeitnerEntry | undefined, today: string): boolean {
	return entry !== undefined && !isDue(entry, today);
}

export function deckStats(
	cards: readonly IStudyCard[],
	boxes: Readonly<Record<string, ILeitnerEntry>>,
	today: string,
): IDeckStats {
	return {
		total: cards.length,
		unknown: cards.filter((card) => boxes[card.id]?.box === 1).length,
		due: cards.filter((card) => {
			const entry = boxes[card.id];

			return entry !== undefined && isDue(entry, today);
		}).length,
		fresh: cards.filter((card) => boxes[card.id] === undefined).length,
	};
}

/** Due and new cards first, then the ones still waiting; inside each part the recurring cards come first, the rest in content order. */
export function reviewOrder(
	cards: readonly IStudyCard[],
	boxes: Readonly<Record<string, ILeitnerEntry>>,
	today: string,
	recurring: ReadonlySet<string> = new Set(),
): IStudyCard[] {
	function recurringFirst(part: IStudyCard[]): IStudyCard[] {
		return [
			...part.filter((card) => recurring.has(card.id)),
			...part.filter((card) => !recurring.has(card.id)),
		];
	}

	return [
		...recurringFirst(
			cards.filter((card) => !isWaiting(boxes[card.id], today)),
		),
		...recurringFirst(cards.filter((card) => isWaiting(boxes[card.id], today))),
	];
}
