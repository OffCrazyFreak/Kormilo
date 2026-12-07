import { createFileRoute } from "@tanstack/react-router";
import OfflinePage from "@/features/pwa/components/offline-page";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/offline")({
	head: () =>
		pageHead({
			path: "/offline",
			title: "Nema internetske veze",
			description: "Stranica koju aplikacija prikazuje bez interneta.",
			noindex: true,
		}),
	component: OfflinePage,
});
