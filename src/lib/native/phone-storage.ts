import { withTimeout } from "@/lib/with-timeout";

// iOS normally answers in milliseconds; a call that never answers must not hold sign-in, sign-out or a reminder save open.
const STORAGE_TIMEOUT_MS = 3000;

// The plugin loads only inside the iPhone app; the website never downloads it. It hands on the module, never the plugin: a plugin answers every property, `then` included, so an async function that returns one never finishes.
function preferencesModule() {
	return import("@capacitor/preferences");
}

// iOS runs these calls one after another, so a late removal can never delete what a later call has saved.

export function readFromPhone(key: string): Promise<string | null> {
	return withTimeout(
		preferencesModule().then(
			async ({ Preferences }) => (await Preferences.get({ key })).value,
		),
		STORAGE_TIMEOUT_MS,
	);
}

export function saveOnPhone(key: string, value: string): Promise<void> {
	return withTimeout(
		preferencesModule().then(({ Preferences }) =>
			Preferences.set({ key, value }),
		),
		STORAGE_TIMEOUT_MS,
	);
}

export function removeFromPhone(key: string): Promise<void> {
	return withTimeout(
		preferencesModule().then(({ Preferences }) => Preferences.remove({ key })),
		STORAGE_TIMEOUT_MS,
	);
}
