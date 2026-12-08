import { createFileRoute } from "@tanstack/react-router";
import OfflinePage from "@/features/pwa/components/offline-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/offline")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/offline",
			title: t("offline.title"),
			description: t("offline.description"),
			noindex: true,
		});
	},
	component: OfflinePage,
});
