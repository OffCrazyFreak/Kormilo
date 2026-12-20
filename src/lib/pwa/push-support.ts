import { IS_IOS_APP } from "@/lib/native/ios-app";

export function isPushSupported(): boolean {
	// Web push never reaches an iPhone app; its reminders go through Apple's push service instead.
	return (
		!IS_IOS_APP &&
		"serviceWorker" in navigator &&
		"PushManager" in window &&
		"Notification" in window
	);
}

export async function currentSubscription(): Promise<PushSubscription | null> {
	if (!isPushSupported()) {
		return null;
	}

	const registration = await navigator.serviceWorker.getRegistration();

	return (await registration?.pushManager.getSubscription()) ?? null;
}

/** The push address of this browser, or null when it holds no subscription. */
export async function localPushEndpoint(): Promise<string | null> {
	return (await currentSubscription())?.endpoint ?? null;
}

/** Drops this browser's subscription, so a reminder cannot reach the next person who uses it; the server forgets the address when the push service answers that it is gone. */
export async function unsubscribeFromPush(): Promise<void> {
	try {
		localStorage.removeItem(PUSH_FINGERPRINT);
	} catch {
		// Storage may be disabled even when notifications are allowed.
	}
	await (await currentSubscription())?.unsubscribe();
}

const PUSH_FINGERPRINT = "kormilo:push-address-hash";

export async function addressFingerprint(endpoint: string) {
	const digest = await crypto.subtle.digest(
		"SHA-256",
		new TextEncoder().encode(endpoint),
	);
	return Array.from(new Uint8Array(digest), (byte) =>
		byte.toString(16).padStart(2, "0"),
	).join("");
}

export function previousFingerprint() {
	try {
		return localStorage.getItem(PUSH_FINGERPRINT);
	} catch {
		return null;
	}
}

export async function rememberAddress(endpoint: string) {
	try {
		const fingerprint = await addressFingerprint(endpoint);
		if ((await localPushEndpoint()) === endpoint)
			localStorage.setItem(PUSH_FINGERPRINT, fingerprint);
	} catch {
		// The manual enable button remains available without persistent storage.
	}
}
