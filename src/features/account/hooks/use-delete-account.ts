import { usePostHog } from "@posthog/react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { deleteAccount } from "@/features/account/server/account.functions";
import { stopAllProgressSyncs } from "@/features/account/utils/progress-sync";
import { browserBaselineStorage } from "@/features/account/utils/sync-baseline";
import { authClient } from "@/lib/auth/auth-client";
import { clearViewerHint } from "@/lib/auth/viewer-hint";
import { EMPTY_PROGRESS } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";

export default function useDeleteAccount() {
	const t = useTranslations("account.deleteDialog");
	const navigate = useNavigate();
	const { update } = useProgress();
	const posthog = usePostHog();

	const mutation = useMutation({
		mutationFn: () => deleteAccount({ data: { confirm: true } }),
		retry: false,
	});

	// Sync stops first, so a response still on its way cannot bring the progress back.
	function leaveAccount(clearBrowser: boolean) {
		stopAllProgressSyncs();
		clearViewerHint();
		browserBaselineStorage.clear();

		if (clearBrowser) {
			update(() => EMPTY_PROGRESS);
		}
	}

	async function confirm(clearBrowser: boolean) {
		try {
			await mutation.mutateAsync();
		} catch {
			return;
		}

		leaveAccount(clearBrowser);

		// The server already ended every session; this only tells the client, so it may fail without harm.
		await authClient.signOut().catch(() => undefined);

		// The account is gone, so the identified person must not carry over to the next visitor.
		if (import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()) {
			posthog.capture("account_deleted", {
				cleared_browser_progress: clearBrowser,
			});
			posthog.reset();
		}

		toast.success(t("deleted"));
		await navigate({ to: "/napredak" });
	}

	return { confirm, pending: mutation.isPending, failed: mutation.isError };
}
