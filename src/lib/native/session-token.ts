// The iPhone app's web view keeps no cookies for kormilo.eu, so the session token from better-auth's bearer plugin is kept in the app's own storage (iOS UserDefaults: other apps cannot read it, but it is plain text and goes into device backups).
const TOKEN_KEY = "kormilo.session-token";

let cached: string | null | undefined;

async function preferences() {
	return (await import("@capacitor/preferences")).Preferences;
}

export async function readSessionToken(): Promise<string | undefined> {
	if (cached === undefined) {
		cached = (await (await preferences()).get({ key: TOKEN_KEY })).value;
	}

	return cached ?? undefined;
}

export async function saveSessionToken(token: string): Promise<void> {
	cached = token;
	await (await preferences()).set({ key: TOKEN_KEY, value: token });
}

export async function clearSessionToken(): Promise<void> {
	cached = null;
	await (await preferences()).remove({ key: TOKEN_KEY });
}

/** The header the app adds to its server calls; none while signed out. */
export async function sessionAuthHeader(): Promise<Record<string, string>> {
	const token = await readSessionToken();

	return token ? { Authorization: `Bearer ${token}` } : {};
}
