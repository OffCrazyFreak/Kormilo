import { IOS_APP_BUNDLE_ID } from "@/lib/native/ios-app";

export interface IApnsConfig {
	teamId: string;
	keyId: string;
	privateKey: string;
	topic: string;
}

/** The Apple push key, or null where it is not set, so the iPhone app then offers no reminder instead of failing. */
export function getApnsConfig(
	env: Record<string, string | undefined> = process.env,
): IApnsConfig | null {
	const teamId = env.APPLE_TEAM_ID;
	const keyId = env.APNS_KEY_ID;
	const privateKey = env.APNS_PRIVATE_KEY;

	if (!teamId || !keyId || !privateKey) {
		return null;
	}

	// Netlify keeps a multi-line value as one line with literal \n.
	return {
		teamId,
		keyId,
		privateKey: privateKey.replaceAll("\\n", "\n"),
		// APNs wants the app's bundle ID as the topic of every notification.
		topic: IOS_APP_BUNDLE_ID,
	};
}
