import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import PracticeHub from "@/features/practice/components/hub/practice-hub";
import headTranslator from "@/lib/i18n/head-translator";
import { practiceModeSchema } from "@/lib/practice/practice-search";
import pageHead from "@/lib/seo/page-head";

// `sheet` opens the set-up sheet of one mode, which is how the sidebar links reach it.
const hubSearchSchema = z.object({
	sheet: practiceModeSchema.optional().catch(undefined),
});

export const Route = createFileRoute("/_app/vjezba/")({
	validateSearch: hubSearchSchema,
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/vjezba",
			tabTitle: headTranslator(matches, "appShell")("nav.practice"),
			title: t("practice.title"),
			description: t("practice.description"),
			noindex: true,
		});
	},
	component: PracticeHub,
});
