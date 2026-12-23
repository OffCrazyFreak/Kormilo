import {
	readFromPhone,
	removeFromPhone,
	saveOnPhone,
} from "@/lib/native/phone-storage";
import { NATIVE_SESSION_TOKEN_KEY } from "@/lib/product/storage";

// The iPhone app's web view keeps no cookies for kormilo.eu, so the session token from better-auth's bearer plugin is kept in the app's own storage (iOS UserDefaults: other apps cannot read it, but it is plain text and goes into device backups).

// One read from storage for the whole run; a save or clear replaces it, so a read still on its way can never bring back an older token.
let current: Promise<string | null> | undefined;

export async function readSessionToken(): Promise<string | undefined> {
	current ??= readFromPhone(NATIVE_SESSION_TOKEN_KEY);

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
	await saveOnPhone(NATIVE_SESSION_TOKEN_KEY, token);
}

export async function clearSessionToken(): Promise<void> {
	current = Promise.resolve(null);
	await removeFromPhone(NATIVE_SESSION_TOKEN_KEY);
}

/** Whether the token in use would survive a fresh load of the app. */
export async function isSessionTokenSaved(): Promise<boolean> {
	const [inUse, saved] = await Promise.all([
		readSessionToken(),
		readFromPhone(NATIVE_SESSION_TOKEN_KEY).catch(() => null),
	]);

	return inUse !== undefined && inUse === saved;
}

/** The header the app adds to its server calls; none while signed out. */
export async function sessionAuthHeader(): Promise<Record<string, string>> {
	const token = await readSessionToken();

	return token ? { Authorization: `Bearer ${token}` } : {};
}
