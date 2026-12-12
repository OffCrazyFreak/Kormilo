import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { authClient } from "@/lib/auth/auth-client";
import { clearViewerHint } from "@/lib/auth/viewer-hint";
import { unsubscribeFromPush } from "@/lib/pwa/push-support";

/** Signs out and leaves the account page, whose guard would otherwise bounce; local progress stays in this browser. */
export default function useSignOut() {
	const router = useRouter();
	const t = useTranslations("errors");

	return async function signOut() {
		const { error } = await authClient.signOut();

		if (error) {
			toast.error(t("signOutFailed"));

			return;
		}

		clearViewerHint();

		// The next person to use this browser must not get this learner's reminder.
		await unsubscribeFromPush().catch(() => undefined);

		if (router.state.location.pathname.startsWith("/racun")) {
			await router.navigate({ to: "/napredak" });
		}

		await router.invalidate();
	};
}
