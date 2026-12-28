export interface IAppleKey {
	teamId: string;
	keyId: string;
	/** The .p8 file's text; escaped newlines from an env variable are accepted. */
	privateKey: string;
	/** The Services ID for the web, or the bundle ID for tokens from the iPhone app. */
	clientId: string;
}

// A pasted key with its newlines turned into spaces cannot sign, so it counts as missing instead of breaking Google sign-in too.
function looksLikeP8(privateKey: string): boolean {
	return /-----BEGIN PRIVATE KEY-----(\n|\\n)[A-Za-z0-9+/=\n\\]+-----END PRIVATE KEY-----/.test(
		privateKey.trim(),
	);
}

interface IAppleEnv {
	APPLE_CLIENT_ID?: string;
	APPLE_TEAM_ID?: string;
	APPLE_KEY_ID?: string;
	APPLE_PRIVATE_KEY?: string;
}

/** The web key when all four Apple settings exist, else null, so Apple stays off. */
export function appleKeyOf(env: IAppleEnv): IAppleKey | null {
	const { APPLE_CLIENT_ID, APPLE_TEAM_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY } =
		env;

	if (!APPLE_CLIENT_ID || !APPLE_TEAM_ID || !APPLE_KEY_ID || !APPLE_PRIVATE_KEY)
		return null;

	// A key saved on Windows has CRLF line ends, which are just as valid.
	const privateKey = APPLE_PRIVATE_KEY.replaceAll("\r\n", "\n");

	if (!looksLikeP8(privateKey)) return null;

	return {
		clientId: APPLE_CLIENT_ID,
		teamId: APPLE_TEAM_ID,
		keyId: APPLE_KEY_ID,
		privateKey,
	};
}
