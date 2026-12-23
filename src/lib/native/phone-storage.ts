// The plugin loads only inside the iPhone app; the website never downloads it. It hands on the module, never the plugin: a plugin answers every property, `then` included, so an async function that returns one never finishes.
function preferencesModule() {
	return import("@capacitor/preferences");
}

// iOS runs these calls one after another, so a late removal can never delete what a later call has saved.

export function readFromPhone(key: string): Promise<string | null> {
	return preferencesModule().then(
		async ({ Preferences }) => (await Preferences.get({ key })).value,
	);
}

export function saveOnPhone(key: string, value: string): Promise<void> {
	return preferencesModule().then(({ Preferences }) =>
		Preferences.set({ key, value }),
	);
}

export function removeFromPhone(key: string): Promise<void> {
	return preferencesModule().then(({ Preferences }) =>
		Preferences.remove({ key }),
	);
}
