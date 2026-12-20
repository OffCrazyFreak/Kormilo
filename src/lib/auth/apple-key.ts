export interface IAppleKey {
	teamId: string;
	keyId: string;
	/** The .p8 file's text; escaped newlines from an env variable are accepted. */
	privateKey: string;
	/** The Services ID for the web, or the bundle ID for tokens from the iPhone app. */
	clientId: string;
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

	return {
		clientId: APPLE_CLIENT_ID,
		teamId: APPLE_TEAM_ID,
		keyId: APPLE_KEY_ID,
		privateKey: APPLE_PRIVATE_KEY,
	};
}
