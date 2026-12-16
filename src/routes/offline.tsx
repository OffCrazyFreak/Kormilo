import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import InterruptedSignIn from "@/features/pwa/components/interrupted-sign-in";
import OfflinePage from "@/features/pwa/components/offline-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/offline")({
	validateSearch: z.object({
		signIn: z.literal("interrupted").optional().catch(undefined),
	}),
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
	component: OfflineRoute,
});

function OfflineRoute() {
	const { signIn } = Route.useSearch();
	return signIn === "interrupted" ? <InterruptedSignIn /> : <OfflinePage />;
}
