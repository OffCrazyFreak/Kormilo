import { createFileRoute } from "@tanstack/react-router";
import SamplesIndexPage from "@/features/samples/components/samples-index-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_site/pitanja/")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/pitanja",
			title: t("samples.title"),
			description: t("samples.description"),
		});
	},
	component: SamplesIndexPage,
});
