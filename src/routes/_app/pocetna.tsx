import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/features/home/components/home-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/pocetna")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/pocetna",
			title: t("home.title"),
			description: t("home.description"),
			noindex: true,
		});
	},
	component: HomePage,
});
