import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { renewBrowserSubscription } from "@/features/account/server/reminders/reminder.functions";
import { pushSubscriptionSchema } from "@/features/account/utils/reminder-schema";
import useAuthStatus from "@/lib/auth/use-auth-status";
import {
	addressFingerprint,
	currentSubscription,
	previousFingerprint,
	rememberAddress,
} from "@/lib/pwa/push-support";
import {
	REMINDER_SETTINGS_KEY,
	SUBSCRIBED_HERE_KEY,
} from "@/lib/query/reminder-query-keys";

// A browser may rotate its address without a pushsubscriptionchange event. Never ask for permission in the background.
async function reconcileAddress() {
	const previous = previousFingerprint();
	if (!previous || Notification.permission !== "granted") return false;
	const current = await currentSubscription();
	if (!current || (await addressFingerprint(current.endpoint)) === previous)
		return false;

	const parsed = pushSubscriptionSchema.safeParse(current.toJSON());
	if (!parsed.success || previousFingerprint() !== previous) return false;
	const renewed = await renewBrowserSubscription({
		data: { previous, subscription: parsed.data },
	});
	if (renewed && previousFingerprint() === previous)
		await rememberAddress(current.endpoint);
	return renewed;
}

export default function PushRenewal() {
	const { viewer } = useAuthStatus();
	const userId = viewer.status === "signed-in" ? viewer.user.id : null;
	const client = useQueryClient();
	const { mutate } = useMutation({
		mutationFn: reconcileAddress,
		scope: { id: "reminder-save" },
		retry: false,
		onSuccess: async (renewed) => {
			if (!renewed) return;
			await Promise.all([
				client.invalidateQueries({ queryKey: REMINDER_SETTINGS_KEY }),
				client.invalidateQueries({ queryKey: SUBSCRIBED_HERE_KEY }),
			]);
		},
	});

	useEffect(() => {
		if (!userId || !("Notification" in window)) return;
		function refresh() {
			if (document.visibilityState === "visible" && previousFingerprint())
				mutate();
		}
		refresh();
		document.addEventListener("visibilitychange", refresh);
		return () => document.removeEventListener("visibilitychange", refresh);
	}, [userId, mutate]);

	return null;
}
