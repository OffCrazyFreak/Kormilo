import { createFileRoute } from "@tanstack/react-router";
import LearnOverview from "@/features/learn/components/learn-overview";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/lekcije/")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/lekcije",
			tabTitle: t("breadcrumb.learn"),
			title: t("learn.title"),
			description: t("learn.description"),
		});
	},
	component: LearnOverview,
});
