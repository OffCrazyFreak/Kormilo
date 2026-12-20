import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { deleteAccount } from "@/features/account/server/account.functions";
import { stopAllProgressSyncs } from "@/features/account/utils/progress-sync";
import { browserBaselineStorage } from "@/features/account/utils/sync-baseline";
import { authClient } from "@/lib/auth/auth-client";
import { clearViewerHint } from "@/lib/auth/viewer-hint";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { forgetNativeAppleSignIn } from "@/lib/native/native-apple-sign-in";
import { clearSessionToken } from "@/lib/native/session-token";
import { EMPTY_PROGRESS } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";
import { unsubscribeFromPush } from "@/lib/pwa/push-support";
import {
	cancelReminderQueries,
	removeReminderQueries,
} from "@/lib/query/clear-reminder-cache";

export default function useDeleteAccount() {
	const t = useTranslations("account.deleteDialog");
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { update } = useProgress();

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

		// The cached reminder settings belong to the deleted account.
		await cancelReminderQueries(queryClient);
		removeReminderQueries(queryClient);

		// The server already ended every session; this only tells the client, so it may fail without harm.
		await authClient.signOut().catch(() => undefined);

		if (IS_IOS_APP) {
			await clearSessionToken().catch(() => undefined);
			await forgetNativeAppleSignIn();
		}

		await unsubscribeFromPush().catch(() => undefined);

		toast.success(t("deleted"));
		await navigate({ to: "/napredak" });
	}

	return { confirm, pending: mutation.isPending, failed: mutation.isError };
}
