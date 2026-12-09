import type { useTranslations } from "use-intl";
import type { ICourse } from "@/content/course-types";
import {
	ALL_DECKS,
	type DeckId,
	RECURRING_DECK,
} from "@/lib/practice/flashcard-deck";

export function deckTitle(
	deck: DeckId,
	subjectLabels: ICourse["subjectLabels"],
	t: ReturnType<typeof useTranslations<"practice">>,
): string {
	if (deck === RECURRING_DECK) {
		return t("decks.recurring");
	}

	return deck === ALL_DECKS ? t("decks.all") : subjectLabels[deck];
}
