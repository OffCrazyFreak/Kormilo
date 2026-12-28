import { symmetricDecrypt, symmetricEncrypt } from "better-auth/crypto";

// The tokens wait in the database for days, so they are stored encrypted with the auth secret; no variable of their own.
/** The encrypted token, or null where there is no auth secret or encryption fails. */
export async function encryptToken(token: string): Promise<string | null> {
	const key = process.env.BETTER_AUTH_SECRET;

	if (!key) return null;

	try {
		return await symmetricEncrypt({ key, data: token });
	} catch {
		return null;
	}
}

/** The plain token, or null when it cannot be read, for example after the auth secret changed. */
export async function decryptToken(encrypted: string): Promise<string | null> {
	const key = process.env.BETTER_AUTH_SECRET;

	if (!key) return null;

	try {
		return await symmetricDecrypt({ key, data: encrypted });
	} catch {
		return null;
	}
}
