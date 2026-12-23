import { authClient } from "@/lib/auth/auth-client";
import { getAppAuthConfig } from "@/lib/auth/auth-config.functions";
import endAbandonedSignOut from "@/lib/auth/end-abandoned-sign-out";
import { safeRedirect } from "@/lib/auth/safe-redirect";
import { isSigningIn, setSigningIn } from "@/lib/auth/sign-in-state";
import {
	abandonSignOut,
	blocksNativeSignIn,
	restoreAbandonedViewerHint,
	whenSignOutDone,
} from "@/lib/auth/sign-out-state";
import toastError from "@/lib/errors/toast-error";
import { localeOfPath } from "@/lib/i18n/locales";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { nativeGoogleIdToken } from "@/lib/native/native-google-sign-in";
import { isSessionTokenSaved } from "@/lib/native/session-token";
import { SIGN_IN_LANGUAGE_SNAPSHOT_KEY } from "@/lib/product/storage";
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

// A closed Google sheet is no error, but a sign-out it abandoned still has to be put back.
function cancelSignIn(signOutAbandoned: boolean) {
	setSigningIn(false);

	if (signOutAbandoned) {
		restoreAbandonedViewerHint();
	}

	askSessionAgain();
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

// A fresh load reads the sign-in back from the phone. While it is not saved there, a load would lose it, so the running app only asks for its session.
async function showSignedInApp() {
	if (await isSessionTokenSaved()) {
		window.location.reload();

		return;
	}

	setSigningIn(false);
	askSessionAgain();
}

/** The iPhone app signs in with Google's iOS SDK; a fresh load then shows the signed-in app, as the website's return from Google does. False when the learner closed Google's sheet. */
async function signInInApp(): Promise<boolean> {
	const { iosGoogle } = await getAppAuthConfig();

	if (!iosGoogle) {
		throw new Error("Native Google sign-in is not configured");
	}

	const idToken = await nativeGoogleIdToken(iosGoogle);

	if (!idToken) {
		return false;
	}

	const { error } = await authClient.signIn.social({
		provider: "google",
		idToken,
	});

	if (error) {
		throw new Error("The server refused the Google ID token");
	}

	await showSignedInApp();

	return true;
}

/** Starts the Google sign-in flow and comes back to `returnTo`, by default the page the learner is on. A second call while one is running does nothing. */
export default async function signInWithGoogle(
	returnTo: string = currentPath(),
): Promise<void> {
	// Let native sign-out confirm removal before another learner can sign in.
	if (isSigningIn() || (IS_IOS_APP && blocksNativeSignIn())) {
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
			if (!(await signInInApp())) {
				cancelSignIn(signOutAbandoned);
			}

			return;
		}

		const locale = localeOfPath(window.location.pathname);
		writeSnapshot(SIGN_IN_LANGUAGE_SNAPSHOT_KEY, locale);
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
