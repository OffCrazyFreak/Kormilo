import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/features/landing/components/landing-page";
import headTranslator from "@/lib/i18n/head-translator";
import { webSiteJsonLd } from "@/lib/seo/json-ld";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_site/")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/",
			title: t("landing.title"),
			description: t("landing.description"),
			jsonLd: [webSiteJsonLd(t.locale)],
		});
	},
	component: Home,
});

function Home() {
	return (
		<main>
			<LandingPage />
		</main>
	);
}
