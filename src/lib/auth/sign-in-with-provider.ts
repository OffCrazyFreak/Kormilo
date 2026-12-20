import { authClient } from "@/lib/auth/auth-client";
import endAbandonedSignOut from "@/lib/auth/end-abandoned-sign-out";
import { safeRedirect } from "@/lib/auth/safe-redirect";
import {
	abandonSignOut,
	restoreAbandonedViewerHint,
	whenSignOutDone,
} from "@/lib/auth/sign-out-state";
import toastError from "@/lib/errors/toast-error";
import { localeOfPath } from "@/lib/i18n/locales";
import { writeSnapshot } from "@/lib/session/session-snapshot";

function currentPath(): string {
	return typeof window === "undefined"
		? "/"
		: `${window.location.pathname}${window.location.search}`;
}

// A sign-out that has not answered by now is cancelled, so Prijava never waits for the slow request.
const SIGN_OUT_GRACE_MS = 1500;

function askSessionAgain() {
	// An abandoned sign-out left the session unknown, so the app asks for it again.
	authClient.$store.notify("$sessionSignal");
}

function failSignIn(signOutAbandoned: boolean) {
	toastError("signInFailed");

	if (signOutAbandoned) {
		restoreAbandonedViewerHint();
	}

	askSessionAgain();
}

// Back from Google can bring this page back from the back-forward cache with its state, so no sign-in answer ever arrives.
function restoreOnReturnFromCache() {
	function onPageShow(event: PageTransitionEvent) {
		if (event.persisted) {
			window.removeEventListener("pageshow", onPageShow);
			restoreAbandonedViewerHint();
			askSessionAgain();
		}
	}

	window.addEventListener("pageshow", onPageShow);
}

export type SignInProvider = "google" | "apple";

/** Starts the Google or Apple sign-in flow and comes back to `returnTo`, by default the page the learner is on. */
export default async function signInWithProvider(
	provider: SignInProvider,
	returnTo: string = currentPath(),
): Promise<void> {
	const callbackURL = safeRedirect(returnTo) ?? "/";

	// A quick sign-out gets its answer first; a slow one is cancelled, because its cookie-clearing answer must not land on the new session.
	await whenSignOutDone(SIGN_OUT_GRACE_MS);

	const signOutAbandoned = abandonSignOut();

	if (signOutAbandoned) {
		restoreOnReturnFromCache();
		await endAbandonedSignOut();
	}

	try {
		const locale = localeOfPath(window.location.pathname);
		writeSnapshot("sign-in-language", locale);
		const { error } = await authClient.signIn.social({
			provider,
			callbackURL,
			errorCallbackURL: callbackURL,
			// Google's sign-in screen follows the page's language; Apple's follows the browser.
			additionalParams: provider === "google" ? { hl: locale } : undefined,
		});

		if (error) {
			failSignIn(signOutAbandoned);
		}
	} catch {
		failSignIn(signOutAbandoned);
	}
}
