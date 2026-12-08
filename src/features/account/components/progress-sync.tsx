import { useMutation } from "@tanstack/react-query";
import { useContext, useEffect, useRef } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { syncProgress } from "@/features/account/server/sync.functions";
import { createProgressSync } from "@/features/account/utils/progress-sync";
import { browserBaselineStorage } from "@/features/account/utils/sync-baseline";
import type { ISyncRequest } from "@/features/account/utils/sync-schema";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { ProgressContext } from "@/lib/progress/progress-context";

type SyncTranslator = ReturnType<typeof useTranslations<"account.sync">>;

function announceFirstMerge(t: SyncTranslator, inserted: number) {
	if (inserted > 0) {
		toast.success(t("firstMerge", { count: inserted }));
	}
}

function warnSyncFailing(t: SyncTranslator) {
	toast(t("failing"), { description: t("failingDescription") });
}

/** Keeps the signed-in learner's browser progress and account in step; renders nothing and never blocks the page. */
export default function ProgressSync() {
	const { viewer } = useAuthStatus();
	const store = useContext(ProgressContext);
	const userId = viewer.status === "signed-in" ? viewer.user.id : null;

	// The engine retries on its own schedule, so the mutation itself never retries.
	const { mutateAsync } = useMutation({
		mutationFn: (request: ISyncRequest) => syncProgress({ data: request }),
		retry: false,
	});
	const send = useRef(mutateAsync);
	send.current = mutateAsync;

	// Read through a ref like send, so a new translator never restarts a running sync.
	const t = useTranslations("account.sync");
	const translate = useRef(t);
	translate.current = t;

	useEffect(() => {
		if (!userId) {
			return;
		}

		const sync = createProgressSync({
			store,
			userId,
			send: (request) => send.current(request),
			baseline: browserBaselineStorage,
			onFirstMerge: (inserted) =>
				announceFirstMerge(translate.current, inserted),
			onPersistentFailure: () => warnSyncFailing(translate.current),
		});

		sync.start();

		return () => sync.stop();
	}, [store, userId]);

	return null;
}
