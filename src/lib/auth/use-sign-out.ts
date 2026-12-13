import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { authClient } from "@/lib/auth/auth-client";
import { forgetPushSubscription } from "@/lib/auth/forget-push-subscription.functions";
import { isSigningOut, setSigningOut } from "@/lib/auth/sign-out-state";
import { clearViewerHint } from "@/lib/auth/viewer-hint";
import { localPushEndpoint, unsubscribeFromPush } from "@/lib/pwa/push-support";
import {
	cancelReminderQueries,
	removeReminderQueries,
} from "@/lib/query/clear-reminder-cache";

// A slow network must not stall sign-out.
const FORGET_TIMEOUT_MS = 1500;

async function forgetThisBrowser() {
	try {
		const endpoint = await localPushEndpoint();

		if (endpoint) {
			await Promise.race([
				forgetPushSubscription({ data: { endpoint } }),
				new Promise((resolve) => setTimeout(resolve, FORGET_TIMEOUT_MS)),
			]);
		}
	} catch {
		// The browser unsubscribes after sign-out, and the push service reports the address gone at the next send.
	}
}

// The session atom is what every signed-in screen reads; a plain refetch would show the old learner until the server answers.
function markSessionSignedOut() {
	const session = authClient.$store.atoms.session;

	session?.set({ ...session.get(), data: null, error: null, isPending: false });
}

/** Signs out; local progress stays in this browser. The app shows the signed-out state at once and the server work follows in the background. */
export default function useSignOut() {
	const router = useRouter();
	const queryClient = useQueryClient();
	const t = useTranslations("errors");

	function restoreSession() {
		setSigningOut(false);
		// The viewer hint comes back by itself when the session answers signed in again.
		authClient.$store.notify("$sessionSignal");
		toast.error(t("signOutFailed"));
	}

	return async function signOut() {
		// A second tap while the first is still finishing must not start another round.
		if (isSigningOut()) {
			return;
		}

		setSigningOut(true);
		clearViewerHint();

		// A reply still on its way for this learner must not land in the next learner's card.
		await cancelReminderQueries(queryClient);

		// The server forgets this browser while the session is still valid, so the session must not end before this has finished or timed out.
		await forgetThisBrowser();

		const result = await authClient.signOut().catch(() => ({ error: true }));

		if (result.error) {
			restoreSession();

			return;
		}

		markSessionSignedOut();
		setSigningOut(false);

		// Removed after the session has ended, when the reminder controls are already gone, so nothing refetches as anonymous and flashes an error.
		removeReminderQueries(queryClient);

		// The next person to use this browser must not get this learner's reminder.
		await Promise.all([
			unsubscribeFromPush().catch(() => undefined),
			router.invalidate(),
		]);
	};
}
