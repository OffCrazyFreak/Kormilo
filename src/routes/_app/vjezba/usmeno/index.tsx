import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import OralDecks from "@/features/practice/components/flashcards/oral-decks";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/vjezba/usmeno/")({
	validateSearch: z.object({
		/** Only the cards that were already questions, not reworded from a topic heading. */
		izvorna: z.boolean().default(false).catch(false),
	}),
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/vjezba/usmeno",
			title: t("oral.title"),
			description: t("oral.description"),
			noindex: true,
		});
	},
	component: OralDecks,
});
