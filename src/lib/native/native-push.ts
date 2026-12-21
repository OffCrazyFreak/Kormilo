import { APNS_ENDPOINT_PREFIX } from "@/lib/native/ios-app";
import { NATIVE_PUSH_ENDPOINT_KEY } from "@/lib/product/storage";

// The plugin loads only inside the iPhone app; the website never downloads it.

// iOS answers register() with the device token in an event; a phone offline at that moment never answers.
const REGISTRATION_TIMEOUT_MS = 10_000;

type NativePushResult =
	| { status: "subscribed"; endpoint: string }
	| { status: "denied" }
	| { status: "failed" };

async function pushPlugin() {
	return (await import("@capacitor/push-notifications")).PushNotifications;
}

async function preferences() {
	return (await import("@capacitor/preferences")).Preferences;
}

// The app's own record of the address the server holds for this phone, as a browser keeps its push subscription.
export async function storedNativeEndpoint(): Promise<string | null> {
	return (await (await preferences()).get({ key: NATIVE_PUSH_ENDPOINT_KEY }))
		.value;
}

export async function saveNativeEndpoint(endpoint: string): Promise<void> {
	await (await preferences()).set({
		key: NATIVE_PUSH_ENDPOINT_KEY,
		value: endpoint,
	});
}

export async function forgetNativeEndpoint(): Promise<void> {
	await (await preferences()).remove({ key: NATIVE_PUSH_ENDPOINT_KEY });
}

/** Whether iOS already lets the app show notifications, without asking. */
export async function nativePushGranted(): Promise<boolean> {
	return (await (await pushPlugin()).checkPermissions()).receive === "granted";
}

async function permissionGranted(): Promise<boolean> {
	const push = await pushPlugin();
	const { receive } = await push.checkPermissions();

	if (receive === "prompt" || receive === "prompt-with-rationale") {
		return (await push.requestPermissions()).receive === "granted";
	}

	return receive === "granted";
}

/** The phone's current address for Apple's push service, or null when iOS gave none in time. */
export async function nativePushEndpoint(): Promise<string | null> {
	const push = await pushPlugin();

	return new Promise((resolve) => {
		const handles: Promise<{ remove: () => Promise<void> }>[] = [];

		function finish(endpoint: string | null) {
			clearTimeout(timer);

			for (const handle of handles) {
				void handle
					.then((listener) => listener.remove())
					.catch(() => undefined);
			}

			resolve(endpoint);
		}

		const timer = setTimeout(() => finish(null), REGISTRATION_TIMEOUT_MS);

		handles.push(
			push.addListener("registration", (token) =>
				finish(`${APNS_ENDPOINT_PREFIX}${token.value.toLowerCase()}`),
			),
			push.addListener("registrationError", () => finish(null)),
		);

		// The listeners must be in place before iOS answers.
		void Promise.all(handles)
			.then(() => push.register())
			.catch(() => finish(null));
	});
}

/** Asks for permission from the tap, then registers with Apple and remembers the address. */
export async function subscribeNative(): Promise<NativePushResult> {
	try {
		if (!(await permissionGranted())) {
			return { status: "denied" };
		}

		const endpoint = await nativePushEndpoint();

		if (!endpoint) {
			return { status: "failed" };
		}

		await saveNativeEndpoint(endpoint);

		return { status: "subscribed", endpoint };
	} catch {
		return { status: "failed" };
	}
}

/** Opens the page a tapped reminder points to; only paths of this app, never another site. */
export async function onNativePushTap(
	open: (path: string) => void,
): Promise<() => void> {
	const listener = await (await pushPlugin()).addListener(
		"pushNotificationActionPerformed",
		(action) => {
			const url: unknown = action.notification.data?.url;

			if (
				typeof url === "string" &&
				url.startsWith("/") &&
				!url.startsWith("//")
			) {
				open(url);
			}
		},
	);

	return () => void listener.remove();
}
