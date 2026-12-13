import { createFileRoute } from "@tanstack/react-router";
import PreferencePage from "@/features/account/components/settings/preference-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/preference")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/preference",
			title: t("preference.title"),
			description: t("preference.description"),
			noindex: true,
		});
	},
	component: PreferencePage,
});
