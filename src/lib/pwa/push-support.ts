import { IS_IOS_APP } from "@/lib/native/ios-app";
import {
	forgetNativeEndpoint,
	storedNativeEndpoint,
} from "@/lib/native/native-push";
import { PUSH_FINGERPRINT_STORAGE_KEY } from "@/lib/product/storage";

/** Web push in a browser; the iPhone app gets its reminders through Apple's push service instead. */
export function isPushSupported(): boolean {
	return (
		IS_IOS_APP ||
		("serviceWorker" in navigator &&
			"PushManager" in window &&
			"Notification" in window)
	);
}

export async function currentSubscription(): Promise<PushSubscription | null> {
	if (IS_IOS_APP || !isPushSupported()) {
		return null;
	}

	const registration = await navigator.serviceWorker.getRegistration();

	return (await registration?.pushManager.getSubscription()) ?? null;
}

/** The push address of this browser or iPhone app, or null when it holds none. */
export async function localPushEndpoint(): Promise<string | null> {
	if (IS_IOS_APP) {
		return storedNativeEndpoint();
	}

	return (await currentSubscription())?.endpoint ?? null;
}

/** Drops this browser's subscription, so a reminder cannot reach the next person who uses it; the server forgets the address when the push service answers that it is gone. */
export async function unsubscribeFromPush(): Promise<void> {
	try {
		localStorage.removeItem(PUSH_FINGERPRINT_STORAGE_KEY);
	} catch {
		// Storage may be disabled even when notifications are allowed.
	}

	// The app keeps its Apple registration: with the address gone from the server, nothing more reaches this phone.
	if (IS_IOS_APP) {
		await forgetNativeEndpoint();

		return;
	}

	await (await currentSubscription())?.unsubscribe();
}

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
		return localStorage.getItem(PUSH_FINGERPRINT_STORAGE_KEY);
	} catch {
		return null;
	}
}

export async function rememberAddress(endpoint: string) {
	try {
		const fingerprint = await addressFingerprint(endpoint);
		if ((await localPushEndpoint()) === endpoint)
			localStorage.setItem(PUSH_FINGERPRINT_STORAGE_KEY, fingerprint);
	} catch {
		// The manual enable button remains available without persistent storage.
	}
}
