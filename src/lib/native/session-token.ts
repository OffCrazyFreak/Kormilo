import { NATIVE_SESSION_TOKEN_KEY } from "@/lib/product/storage";

// The iPhone app's web view keeps no cookies for kormilo.eu, so the session token from better-auth's bearer plugin is kept in the app's own storage (iOS UserDefaults: other apps cannot read it, but it is plain text and goes into device backups).

// One read from storage for the whole run; a save or clear replaces it, so a read still on its way can never bring back an older token.
let current: Promise<string | null> | undefined;

async function preferences() {
	return (await import("@capacitor/preferences")).Preferences;
}

export async function readSessionToken(): Promise<string | undefined> {
	current ??= preferences().then(
		async (store) => (await store.get({ key: NATIVE_SESSION_TOKEN_KEY })).value,
	);

	const read = current;

	try {
		return (await read) ?? undefined;
	} catch (error) {
		// A failed read is tried again next time instead of failing every later call.
		if (current === read) {
			current = undefined;
		}

		throw error;
	}
}

export async function saveSessionToken(token: string): Promise<void> {
	current = Promise.resolve(token);
	await (await preferences()).set({
		key: NATIVE_SESSION_TOKEN_KEY,
		value: token,
	});
}

export async function clearSessionToken(): Promise<void> {
	current = Promise.resolve(null);
	await (await preferences()).remove({ key: NATIVE_SESSION_TOKEN_KEY });
}

/** The header the app adds to its server calls; none while signed out. */
export async function sessionAuthHeader(): Promise<Record<string, string>> {
	const token = await readSessionToken();

	return token ? { Authorization: `Bearer ${token}` } : {};
}
