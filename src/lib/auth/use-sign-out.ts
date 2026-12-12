import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { authClient } from "@/lib/auth/auth-client";
import { forgetPushSubscription } from "@/lib/auth/forget-push-subscription.functions";
import { clearViewerHint } from "@/lib/auth/viewer-hint";
import { localPushEndpoint, unsubscribeFromPush } from "@/lib/pwa/push-support";

async function forgetThisBrowser() {
	try {
		const endpoint = await localPushEndpoint();

		if (endpoint) {
			await forgetPushSubscription({ data: { endpoint } });
		}
	} catch {
		// The browser unsubscribes after sign-out, and the push service reports the address gone at the next send.
	}
}

/** Signs out and leaves the account page, whose guard would otherwise bounce; local progress stays in this browser. */
export default function useSignOut() {
	const router = useRouter();
	const queryClient = useQueryClient();
	const t = useTranslations("errors");

	return async function signOut() {
		// The server forgets this browser while the session is still valid; failing here must not keep the learner signed in.
		await forgetThisBrowser();

		const { error } = await authClient.signOut();

		if (error) {
			toast.error(t("signOutFailed"));

			return;
		}

		clearViewerHint();

		// A reply still on its way for this learner must not land in the next learner's card.
		await queryClient.cancelQueries();
		queryClient.removeQueries();

		// The next person to use this browser must not get this learner's reminder.
		await unsubscribeFromPush().catch(() => undefined);

		if (router.state.location.pathname.startsWith("/racun")) {
			await router.navigate({ to: "/napredak" });
		}

		await router.invalidate();
	};
}
