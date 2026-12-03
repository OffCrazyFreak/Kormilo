import { toast } from "sonner";
import { authClient } from "@/lib/auth/auth-client";
import { safeRedirect } from "@/lib/auth/safe-redirect";

function currentPath(): string {
	return typeof window === "undefined"
		? "/"
		: `${window.location.pathname}${window.location.search}`;
}

function signInFailed() {
	toast.error("Prijava nije uspjela. Pokušaj ponovno.");
}

/** Starts the Google sign-in flow and comes back to `returnTo`, by default the page the learner is on. */
export default async function signInWithGoogle(
	returnTo: string = currentPath(),
): Promise<void> {
	const callbackURL = safeRedirect(returnTo) ?? "/";

	try {
		const { error } = await authClient.signIn.social({
			provider: "google",
			callbackURL,
			errorCallbackURL: callbackURL,
		});

		if (error) {
			signInFailed();
		}
	} catch {
		signInFailed();
	}
}
