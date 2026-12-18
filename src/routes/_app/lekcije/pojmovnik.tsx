import {
	createFileRoute,
	useHydrated,
	useLocation,
} from "@tanstack/react-router";
import GlossaryPage from "@/features/glossary/components/glossary-page";
import headTranslator from "@/lib/i18n/head-translator";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/lekcije/pojmovnik")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/lekcije/pojmovnik",
			tabTitle: t("breadcrumb.glossary"),
			title: t("glossary.title"),
			description: t("glossary.description"),
			jsonLd: [
				breadcrumbJsonLd(
					[
						{ name: t("breadcrumb.learn"), path: "/lekcije" },
						{ name: t("breadcrumb.glossary"), path: "/lekcije/pojmovnik" },
					],
					t.locale,
				),
			],
		});
	},
	component: GlossaryRoute,
});

function GlossaryRoute() {
	const hydrated = useHydrated();
	const hash = useLocation({ select: (location) => location.hash });
	const pickedAt = useLocation({
		select: (location) => location.state.pickedAt,
	});

	return (
		<GlossaryPage
			openedTerm={hydrated ? hash : undefined}
			pickedAt={pickedAt}
		/>
	);
}
