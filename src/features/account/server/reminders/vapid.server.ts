interface IVapidConfig {
	publicKey: string;
	privateKey: string;
	// The push services want a contact for the sender; the site address is enough and holds no personal data.
	subject: string;
}

/** The push keys, or null where they are not set, so the feature then stays off instead of failing. */
export function getVapidConfig(
	env: Record<string, string | undefined> = process.env,
): IVapidConfig | null {
	const publicKey = env.VAPID_PUBLIC_KEY;
	const privateKey = env.VAPID_PRIVATE_KEY;
	const subject = env.BETTER_AUTH_URL;

	if (!publicKey || !privateKey || !subject) {
		return null;
	}

	return { publicKey, privateKey, subject };
}
