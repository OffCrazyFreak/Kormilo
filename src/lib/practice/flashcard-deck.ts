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
	/** Cards last graded "Ne znam" (Leitner box 1). */
	unknown: number;
	/** Cards in box 2 or 3 whose Leitner wait is over. */
	due: number;
	/** Cards in box 2 or 3 still inside their wait. */
	waiting: number;
	/** Cards to study now: the unknown and the due ones. */
	toReview: number;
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
	const stats = {
		total: cards.length,
		unknown: 0,
		due: 0,
		waiting: 0,
		fresh: 0,
	};

	for (const card of cards) {
		const entry = boxes[card.id];

		if (entry === undefined) {
			stats.fresh += 1;
		} else if (entry.box === 1) {
			stats.unknown += 1;
		} else if (isDue(entry, today)) {
			stats.due += 1;
		} else {
			stats.waiting += 1;
		}
	}

	return { ...stats, toReview: stats.unknown + stats.due };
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
