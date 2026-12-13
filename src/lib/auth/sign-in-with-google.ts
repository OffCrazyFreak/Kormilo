import { authClient } from "@/lib/auth/auth-client";
import { safeRedirect } from "@/lib/auth/safe-redirect";
import { whenSignOutDone } from "@/lib/auth/sign-out-state";
import toastError from "@/lib/errors/toast-error";
import { localeOfPath } from "@/lib/i18n/locales";

function currentPath(): string {
	return typeof window === "undefined"
		? "/"
		: `${window.location.pathname}${window.location.search}`;
}

/** Starts the Google sign-in flow and comes back to `returnTo`, by default the page the learner is on. */
export default async function signInWithGoogle(
	returnTo: string = currentPath(),
): Promise<void> {
	const callbackURL = safeRedirect(returnTo) ?? "/";

	// The cookie-clearing answer of a sign-out still on its way must not land on the new session.
	await whenSignOutDone();

	try {
		const { error } = await authClient.signIn.social({
			provider: "google",
			callbackURL,
			errorCallbackURL: callbackURL,
			// Google's sign-in screen follows the page's language.
			additionalParams: { hl: localeOfPath(window.location.pathname) },
		});

		if (error) {
			toastError("signInFailed");
		}
	} catch {
		toastError("signInFailed");
	}
}
