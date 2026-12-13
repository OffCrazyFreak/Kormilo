import { createFileRoute } from "@tanstack/react-router";
import PreferencePage from "@/features/account/components/settings/preference-page";
import {
	PREFETCH_FRESH_MS,
	reminderSettingsQueryOptions,
	subscribedHereQueryOptions,
} from "@/features/account/utils/reminder-queries";
import { readViewerHintRaw } from "@/lib/auth/viewer-hint";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/preference")({
	// Warms the reminder card while the learner is still on the way here (menu opened, link hovered); never awaited, so the page itself does not wait for it.
	loader: ({ context }) => {
		// Only a remembered signed-in learner, because the server answers an anonymous visitor with an error; the hint is cleared the moment sign-out starts.
		if (typeof window === "undefined" || !readViewerHintRaw()) {
			return;
		}

		void context.queryClient.prefetchQuery({
			...reminderSettingsQueryOptions(),
			staleTime: PREFETCH_FRESH_MS,
		});
		void context.queryClient.prefetchQuery({
			...subscribedHereQueryOptions(),
			staleTime: PREFETCH_FRESH_MS,
		});
	},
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
