import { APNS_ENDPOINT_PREFIX } from "@/lib/native/ios-app";
import {
	readFromPhone,
	removeFromPhone,
	saveOnPhone,
} from "@/lib/native/phone-storage";
import { NATIVE_PUSH_ENDPOINT_KEY } from "@/lib/product/storage";

// The plugin loads only inside the iPhone app; the website never downloads it.

// iOS answers register() with the device token in an event; a phone offline at that moment never answers.
const REGISTRATION_TIMEOUT_MS = 10_000;

type NativePushResult =
	| { status: "subscribed"; endpoint: string }
	| { status: "denied" }
	| { status: "failed" };

// Hands on the module, never the plugin; see phone-storage.ts for why.
function pushModule() {
	return import("@capacitor/push-notifications");
}

let pendingAddressChange = Promise.resolve();

// Sign-out and reminder writes share the addresses stored on this phone.
export function withNativePushLock<T>(task: () => Promise<T>): Promise<T> {
	const result = pendingAddressChange.then(task);
	pendingAddressChange = result.then(
		() => undefined,
		() => undefined,
	);
	return result;
}

export async function storedNativeEndpoints(): Promise<string[]> {
	const value = await readFromPhone(NATIVE_PUSH_ENDPOINT_KEY);
	if (!value) return [];
	if (value.startsWith(APNS_ENDPOINT_PREFIX)) return [value];

	const endpoints: unknown = JSON.parse(value);
	if (
		!Array.isArray(endpoints) ||
		!endpoints.every(
			(endpoint): endpoint is string =>
				typeof endpoint === "string" &&
				endpoint.startsWith(APNS_ENDPOINT_PREFIX),
		)
	) {
		throw new Error("Invalid stored native push addresses");
	}

	return endpoints;
}

export async function storedNativeEndpoint(): Promise<string | null> {
	return (await storedNativeEndpoints())[0] ?? null;
}

// Keep every address a write might have saved even if the server reply is lost.
export async function saveNativeEndpoint(endpoint: string): Promise<void> {
	const previous = await storedNativeEndpoints();
	await saveOnPhone(
		NATIVE_PUSH_ENDPOINT_KEY,
		JSON.stringify([endpoint, ...previous.filter((old) => old !== endpoint)]),
	);
}

export async function forgetNativeEndpoint(): Promise<void> {
	await removeFromPhone(NATIVE_PUSH_ENDPOINT_KEY);
}

/** Whether iOS already lets the app show notifications, without asking. */
export async function nativePushGranted(): Promise<boolean> {
	const { PushNotifications } = await pushModule();

	return (await PushNotifications.checkPermissions()).receive === "granted";
}

async function permissionGranted(): Promise<boolean> {
	const { PushNotifications: push } = await pushModule();
	const { receive } = await push.checkPermissions();

	if (receive === "prompt" || receive === "prompt-with-rationale") {
		return (await push.requestPermissions()).receive === "granted";
	}

	return receive === "granted";
}

/** The phone's current address for Apple's push service, or null when iOS gave none in time. */
export async function nativePushEndpoint(): Promise<string | null> {
	const { PushNotifications: push } = await pushModule();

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

/** Asks for permission from the tap, then registers with Apple. */
export async function subscribeNative(): Promise<NativePushResult> {
	try {
		if (!(await permissionGranted())) {
			return { status: "denied" };
		}

		const endpoint = await nativePushEndpoint();

		if (!endpoint) {
			return { status: "failed" };
		}

		return { status: "subscribed", endpoint };
	} catch {
		return { status: "failed" };
	}
}

/** Opens the page a tapped reminder points to; only paths of this app, never another site. */
export async function onNativePushTap(
	open: (path: string) => void,
): Promise<() => void> {
	const { PushNotifications } = await pushModule();
	const listener = await PushNotifications.addListener(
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

	return () => void listener.remove().catch(() => undefined);
}
