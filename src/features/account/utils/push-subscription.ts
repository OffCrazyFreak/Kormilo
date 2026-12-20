import {
	type DeviceSubscription,
	pushSubscriptionSchema,
} from "@/features/account/utils/reminder-schema";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { subscribeNative } from "@/lib/native/native-push";
import { isPushSupported } from "@/lib/pwa/push-support";

type SubscribeResult =
	| { status: "subscribed"; subscription: DeviceSubscription }
	| { status: "denied" }
	| { status: "failed" };

// The app's permission lives in iOS and is read asynchronously; a refusal there answers the tap with the denied toast instead.
export function isNotificationBlocked(): boolean {
	return (
		!IS_IOS_APP &&
		"Notification" in window &&
		Notification.permission === "denied"
	);
}

// The browser wants the public key as bytes, and the server hands it over as base64url text.
function decodeKey(key: string): Uint8Array<ArrayBuffer> {
	const base64 = key.replace(/-/g, "+").replace(/_/g, "/");
	const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));

	return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function subscribeWithKey(
	registration: ServiceWorkerRegistration,
	publicKey: string,
): Promise<PushSubscription> {
	const options = {
		userVisibleOnly: true,
		applicationServerKey: decodeKey(publicKey),
	};

	const existing = await registration.pushManager.getSubscription();
	const key = existing?.options.applicationServerKey;
	if (existing && key) {
		const stored = new Uint8Array(key);
		if (
			stored.length === options.applicationServerKey.length &&
			stored.every((byte, i) => byte === options.applicationServerKey[i])
		)
			return existing;
		// A changed site key requires a new subscription. Transient errors must leave the existing one alone.
		if (!(await existing.unsubscribe())) {
			const current = await registration.pushManager.getSubscription();
			if (current?.endpoint === existing.endpoint)
				throw new Error("Push key mismatch");
		}
	}
	return registration.pushManager.subscribe(options);
}

async function activeRegistration() {
	const workers = navigator.serviceWorker;
	const registration = await workers.getRegistration();
	if (registration?.active) return registration;

	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			workers.ready,
			new Promise<null>((resolve) => {
				timer = setTimeout(() => resolve(null), 8000);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}

async function permissionGranted(): Promise<boolean> {
	const permission =
		Notification.permission === "default"
			? await Notification.requestPermission()
			: Notification.permission;

	return permission === "granted";
}

async function subscribeInApp(): Promise<SubscribeResult> {
	const result = await subscribeNative();

	return result.status === "subscribed"
		? { status: "subscribed", subscription: { endpoint: result.endpoint } }
		: result;
}

/** Asks for permission directly from a tap, before waiting for worker activation. */
async function subscribeInBrowser(
	publicKey: string | null,
): Promise<SubscribeResult> {
	if (!isPushSupported() || !publicKey) return { status: "failed" };
	try {
		if (!(await permissionGranted())) return { status: "denied" };
		const registration = await activeRegistration();
		if (!registration?.active) return { status: "failed" };
		const subscription = await subscribeWithKey(registration, publicKey);
		const parsed = pushSubscriptionSchema.safeParse(subscription.toJSON());
		if (parsed.success)
			return { status: "subscribed", subscription: parsed.data };
	} catch {
		return { status: "failed" };
	}
	return { status: "failed" };
}

/** The iPhone app asks iOS and needs no key; a browser subscribes with the site's web push key. */
export function subscribeToPush(
	publicKey: string | null,
): Promise<SubscribeResult> {
	return IS_IOS_APP ? subscribeInApp() : subscribeInBrowser(publicKey);
}
