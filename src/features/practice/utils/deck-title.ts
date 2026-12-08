import type { useTranslations } from "use-intl";
import { SUBJECT_LABELS } from "@/content/voditelj-brodice/subjects";
import {
	ALL_DECKS,
	type DeckId,
	RECURRING_DECK,
} from "@/lib/practice/flashcard-deck";

export function deckTitle(
	deck: DeckId,
	t: ReturnType<typeof useTranslations<"practice">>,
): string {
	if (deck === RECURRING_DECK) {
		return t("decks.recurring");
	}

	return deck === ALL_DECKS ? t("decks.all") : SUBJECT_LABELS[deck];
}
