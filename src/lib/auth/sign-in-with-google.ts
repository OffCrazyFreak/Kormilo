import { authClient } from "@/lib/auth/auth-client";
import { getAppAuthConfig } from "@/lib/auth/auth-config.functions";
import endAbandonedSignOut from "@/lib/auth/end-abandoned-sign-out";
import { safeRedirect } from "@/lib/auth/safe-redirect";
import { isSigningIn, setSigningIn } from "@/lib/auth/sign-in-state";
import {
	abandonSignOut,
	restoreAbandonedViewerHint,
	whenSignOutDone,
} from "@/lib/auth/sign-out-state";
import toastError from "@/lib/errors/toast-error";
import { localeOfPath } from "@/lib/i18n/locales";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { nativeGoogleIdToken } from "@/lib/native/native-google-sign-in";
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
	setSigningIn(false);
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

/** The iPhone app signs in with Google's iOS SDK; a fresh load then shows the signed-in app, as the website's return from Google does. */
async function signInInApp(): Promise<void> {
	const { iosGoogle } = await getAppAuthConfig();

	if (!iosGoogle) {
		throw new Error("Native Google sign-in is not configured");
	}

	const idToken = await nativeGoogleIdToken(iosGoogle);

	if (!idToken) {
		setSigningIn(false);

		return;
	}

	const { error } = await authClient.signIn.social({
		provider: "google",
		idToken: { token: idToken },
	});

	if (error) {
		throw new Error("The server refused the Google ID token");
	}

	window.location.reload();
}

/** Starts the Google sign-in flow and comes back to `returnTo`, by default the page the learner is on. A second call while one is running does nothing. */
export default async function signInWithGoogle(
	returnTo: string = currentPath(),
): Promise<void> {
	if (isSigningIn()) {
		return;
	}

	setSigningIn(true);

	const callbackURL = safeRedirect(returnTo) ?? "/";
	let signOutAbandoned = false;

	try {
		// A quick sign-out gets its answer first; a slow one is cancelled, because its cookie-clearing answer must not land on the new session.
		await whenSignOutDone(SIGN_OUT_GRACE_MS);

		signOutAbandoned = abandonSignOut();

		if (signOutAbandoned) {
			restoreOnReturnFromCache();
			await endAbandonedSignOut();
		}

		if (IS_IOS_APP) {
			await signInInApp();

			return;
		}

		const locale = localeOfPath(window.location.pathname);
		writeSnapshot("sign-in-language", locale);
		const { error } = await authClient.signIn.social({
			provider: "google",
			callbackURL,
			errorCallbackURL: callbackURL,
			// Google's sign-in screen follows the page's language.
			additionalParams: { hl: locale },
		});

		if (error) {
			failSignIn(signOutAbandoned);
		}
	} catch {
		failSignIn(signOutAbandoned);
	}
}
