import { createFileRoute } from "@tanstack/react-router";
import ProgressPage from "@/features/progress/components/progress-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/napredak")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/napredak",
			title: t("progress.title"),
			description: t("progress.description"),
			noindex: true,
		});
	},
	component: ProgressPage,
});
