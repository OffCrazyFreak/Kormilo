import { rootRouteId, useRouter } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";
import { type Locale, localeOfPath } from "@/lib/i18n/locales";
import { IS_IOS_APP } from "@/lib/native/ios-app";

const SHOW_ANYWAY_MS = 4000;

/**
 * The iPhone app's one prerendered page answers every address and carries the Croatian texts the root loaded at build time.
 * On another language's address the root loads again on the phone, and the page stays hidden (the launch colour shows) so Croatian never flashes.
 */
export default function useAppShellLanguage(loadedLocale: Locale) {
	const router = useRouter();
	// One reload only: a root that fails to load falls back to Croatian, which must then show rather than retry for ever.
	const reloaded = useRef(false);

	useLayoutEffect(() => {
		if (!IS_IOS_APP) {
			return;
		}

		const page = document.documentElement;

		if (
			reloaded.current ||
			localeOfPath(window.location.pathname) === loadedLocale
		) {
			page.style.removeProperty("visibility");

			return;
		}

		reloaded.current = true;
		page.style.visibility = "hidden";

		function show() {
			clearTimeout(timer);
			page.style.removeProperty("visibility");
		}

		// A reload that hangs on a slow network must not keep the screen empty; Croatian for a moment beats nothing.
		const timer = setTimeout(show, SHOW_ANYWAY_MS);

		// Shown again whatever the reload gives, because a failed one leaves the loaded language unchanged and this effect would not run again.
		void router
			.invalidate({ filter: (match) => match.routeId === rootRouteId })
			.finally(show);

		return show;
	}, [loadedLocale, router]);
}
