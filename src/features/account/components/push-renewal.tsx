import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { renewBrowserSubscription } from "@/features/account/server/reminders/reminder.functions";
import {
	apnsSubscriptionSchema,
	type DeviceSubscription,
	pushSubscriptionSchema,
} from "@/features/account/utils/reminder-schema";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import {
	nativePushEndpoint,
	nativePushGranted,
	saveNativeEndpoint,
	storedNativeEndpoint,
} from "@/lib/native/native-push";
import {
	addressFingerprint,
	currentSubscription,
	isPushSupported,
	previousFingerprint,
	rememberAddress,
} from "@/lib/pwa/push-support";
import {
	REMINDER_SETTINGS_KEY,
	SUBSCRIBED_HERE_KEY,
} from "@/lib/query/reminder-query-keys";

// The address this device would get pushes at now, without asking for permission.
async function currentAddress(): Promise<DeviceSubscription | null> {
	if (IS_IOS_APP) {
		const endpoint = (await nativePushGranted())
			? await nativePushEndpoint()
			: null;
		const parsed = apnsSubscriptionSchema.safeParse({ endpoint });

		return parsed.success ? parsed.data : null;
	}

	if (Notification.permission !== "granted") return null;
	const parsed = pushSubscriptionSchema.safeParse(
		(await currentSubscription())?.toJSON(),
	);

	return parsed.success ? parsed.data : null;
}

// The app records the new token before the server does, so a renewal that succeeds with a lost answer is still removed at Odjava; a failed one puts the old token back, which the server still holds.
async function renewInApp(previous: string, current: DeviceSubscription) {
	const old = await storedNativeEndpoint();
	await saveNativeEndpoint(current.endpoint);
	const renewed = await renewBrowserSubscription({
		data: { previous, subscription: current },
	}).catch(() => false);
	if (!renewed && old) await saveNativeEndpoint(old);
	return renewed;
}

// A browser may rotate its address without a pushsubscriptionchange event, and iOS may hand the app a new token. Never ask for permission in the background.
async function reconcileAddress() {
	const previous = previousFingerprint();
	if (!previous) return false;
	const current = await currentAddress();
	if (!current || (await addressFingerprint(current.endpoint)) === previous)
		return false;
	if (previousFingerprint() !== previous) return false;
	const renewed = IS_IOS_APP
		? await renewInApp(previous, current)
		: await renewBrowserSubscription({
				data: { previous, subscription: current },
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
		if (!userId || !isPushSupported()) return;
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
