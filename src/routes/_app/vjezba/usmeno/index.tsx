import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import OralDecks from "@/features/practice/components/flashcards/oral-decks";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/vjezba/usmeno/")({
	validateSearch: z.object({
		/** Only the cards that were already questions, not reworded from a topic heading. */
		izvorna: z.boolean().default(false).catch(false),
	}),
	head: () =>
		pageHead({
			path: "/vjezba/usmeno",
			title: "Usmeni ispit",
			description:
				"Kartice s pitanjima usmenog ispita za voditelja brodice, po predmetima.",
			noindex: true,
		}),
	component: OralDecks,
});
