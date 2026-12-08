import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import PracticeHub from "@/features/practice/components/hub/practice-hub";
import { practiceModeSchema } from "@/features/practice/utils/practice-search";
import pageHead from "@/lib/seo/page-head";

// `sheet` opens the set-up sheet of one mode, which is how the sidebar links reach it.
const hubSearchSchema = z.object({
	sheet: practiceModeSchema.optional().catch(undefined),
});

export const Route = createFileRoute("/_app/vjezba/")({
	validateSearch: hubSearchSchema,
	head: () =>
		pageHead({
			path: "/vjezba",
			title: "Vježba",
			description:
				"Pitanja po područjima, pogrešni odgovori, slaba područja i usmeni ispit.",
			noindex: true,
		}),
	component: PracticeHub,
});
