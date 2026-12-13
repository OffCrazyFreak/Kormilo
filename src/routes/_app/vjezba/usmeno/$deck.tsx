import { createFileRoute, notFound } from "@tanstack/react-router";
import { z } from "zod";
import AppNotFoundPage from "@/components/custom/app-shell/app-not-found-page";
import { EXAM_SUBJECT_IDS } from "@/content/voditelj-brodice/subjects";
import OralSession from "@/features/practice/components/flashcards/oral-session";
import { deckTitle } from "@/features/practice/utils/deck-title";
import { loadCourse } from "@/lib/content/load-course";
import hasExtraSegments from "@/lib/has-extra-segments";
import headTranslator from "@/lib/i18n/head-translator";
import {
	ALL_DECKS,
	type DeckId,
	RECURRING_DECK,
} from "@/lib/practice/flashcard-deck";
import pageHead from "@/lib/seo/page-head";

const DECK_IDS: readonly string[] = [
	ALL_DECKS,
	RECURRING_DECK,
	...EXAM_SUBJECT_IDS,
];

function isDeckId(value: string): value is DeckId {
	return DECK_IDS.includes(value);
}

export const Route = createFileRoute("/_app/vjezba/usmeno/$deck")({
	staticData: { immersive: true },
	validateSearch: z.object({
		izvorna: z.boolean().default(false).catch(false),
	}),
	beforeLoad: ({ params, location }) => {
		if (!isDeckId(params.deck) || hasExtraSegments(location.pathname, 3)) {
			throw notFound();
		}
	},
	// The head names the subject of the deck, in the language of the page.
	loader: async ({ context }) => {
		const course = await loadCourse(context.getLocale());

		return { subjectLabels: course.subjectLabels };
	},
	head: ({ matches, params, loaderData }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: `/vjezba/usmeno/${params.deck}`,
			title:
				isDeckId(params.deck) && loaderData
					? deckTitle(
							params.deck,
							loaderData.subjectLabels,
							headTranslator(matches, "practice"),
						)
					: t("oralDeck.fallbackTitle"),
			description: t("oralDeck.description"),
			noindex: true,
		});
	},
	notFoundComponent: AppNotFoundPage,
	component: OralDeckRoute,
});

function OralDeckRoute() {
	const { deck } = Route.useParams();
	const { izvorna } = Route.useSearch();

	return isDeckId(deck) ? (
		<OralSession key={`${deck}-${izvorna}`} deck={deck} asAskedOnly={izvorna} />
	) : null;
}
