// Sentry starts first so errors before hydration are reported.
import "./instrument.client";

import { StartClient } from "@tanstack/react-start/client";
import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import greetConsole from "@/lib/console-greeting";
import { loadCourse } from "@/lib/content/load-course";
import { needsCourse } from "@/lib/content/site-paths";
import { LOCALES } from "@/lib/i18n/locales";

// The app screens render the course, so its language must be in memory before React compares the page with the server's HTML. Loader data cannot carry it: it would be sent inside every page.
const locale = LOCALES.find(
	(candidate) => candidate === document.documentElement.lang,
);

const RELOAD_PAUSE_MS = 10 * 60_000;

/** A phone can reopen a saved page from before a release, which asks for files the site no longer has; only a fresh page knows the new ones. The time in the history entry stops a loop when that does not help. */
function reloadOldPage(): boolean {
	const lastReload = Number(window.history.state?.reloadedAt ?? 0);

	if (!navigator.onLine || Date.now() - lastReload < RELOAD_PAUSE_MS) {
		return false;
	}

	window.history.replaceState(
		{ ...window.history.state, reloadedAt: Date.now() },
		"",
	);
	window.location.reload();

	return true;
}

function hydrate() {
	greetConsole();

	startTransition(() => {
		hydrateRoot(
			document,
			<StrictMode>
				<StartClient />
			</StrictMode>,
		);
	});
}

if (locale && needsCourse(window.location.pathname)) {
	// One retry covers a dropped connection (seen in iPhone in-app browsers); a failure after the reload must not stop the page from starting, and the app route then shows its error page with a retry.
	await loadCourse(locale)
		.catch(() => loadCourse(locale))
		.then(hydrate, () => reloadOldPage() || hydrate());
} else {
	hydrate();
}
