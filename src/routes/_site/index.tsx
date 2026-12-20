import { createFileRoute, redirect } from "@tanstack/react-router";
import LandingPage from "@/features/landing/components/landing-page";
import headTranslator from "@/lib/i18n/head-translator";
import { launchLocale } from "@/lib/i18n/language-preference";
import { DEFAULT_LOCALE, withLocale } from "@/lib/i18n/locales";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { webSiteJsonLd } from "@/lib/seo/json-ld";
import pageHead from "@/lib/seo/page-head";

// The iPhone app opens on "/", where the website has its landing page; the app goes straight to Početna instead.
let launched = false;

function openAppHome(): Promise<never> {
	const locale = launchLocale();
	const firstLoad = !launched;
	launched = true;

	// Later visits (the logo links to "/") stay in the language the app already shows.
	if (!firstLoad || locale === DEFAULT_LOCALE) {
		throw redirect({ to: "/pocetna", replace: true });
	}

	// The router keeps the language of its first address, so another language needs a fresh load.
	window.location.replace(withLocale("/pocetna", locale));

	// Never settles, so the landing page does not flash before the new load.
	return new Promise(() => undefined);
}

export const Route = createFileRoute("/_site/")({
	beforeLoad: ({ preload }) => {
		if (IS_IOS_APP && !preload && typeof window !== "undefined") {
			return openAppHome();
		}
	},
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
