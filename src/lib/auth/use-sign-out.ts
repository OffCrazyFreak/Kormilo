import { usePostHog } from "@posthog/react";
import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { authClient } from "@/lib/auth/auth-client";
import { clearViewerHint } from "@/lib/auth/viewer-hint";

/** Signs out and leaves the account page, whose guard would otherwise bounce; local progress stays in this browser. */
export default function useSignOut() {
	const router = useRouter();
	const t = useTranslations("errors");
	const posthog = usePostHog();

	return async function signOut() {
		const { error } = await authClient.signOut();

		if (error) {
			toast.error(t("signOutFailed"));

			return;
		}

		clearViewerHint();

		// Ends the identified session so the next visitor on this browser starts anonymous.
		if (import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()) {
			posthog.capture("user_signed_out");
			posthog.reset();
		}

		if (router.state.location.pathname.startsWith("/racun")) {
			await router.navigate({ to: "/napredak" });
		}

		await router.invalidate();
	};
}
