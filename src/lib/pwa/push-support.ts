export function isPushSupported(): boolean {
	return (
		"serviceWorker" in navigator &&
		"PushManager" in window &&
		"Notification" in window
	);
}

async function currentSubscription(): Promise<PushSubscription | null> {
	if (!isPushSupported()) {
		return null;
	}

	const registration = await navigator.serviceWorker.getRegistration();

	return (await registration?.pushManager.getSubscription()) ?? null;
}

/** Whether this browser holds a push subscription. */
export async function hasPushSubscription(): Promise<boolean> {
	return (await currentSubscription()) !== null;
}

/** Drops this browser's subscription, so a reminder cannot reach the next person who uses it; the server forgets the address when the push service answers that it is gone. */
export async function unsubscribeFromPush(): Promise<void> {
	await (await currentSubscription())?.unsubscribe();
}
