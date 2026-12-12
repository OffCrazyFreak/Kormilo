import { createFileRoute } from "@tanstack/react-router";
import SettingsPage from "@/features/account/components/settings/settings-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/postavke")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/postavke",
			title: t("settings.title"),
			description: t("settings.description"),
			noindex: true,
		});
	},
	component: SettingsPage,
});
