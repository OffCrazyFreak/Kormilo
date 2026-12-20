import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import {
	getSignInSettings,
	isGoogleSignInAvailable,
} from "@/lib/auth/sign-in-settings";
import { IS_IOS_APP } from "@/lib/native/ios-app";

interface IAuthConfig {
	/** False without Google credentials (local dev) or without the sign-in and database settings (any server); in the iPhone app also without its own Google client. */
	googleSignIn: boolean;
	/** The client IDs the iPhone app's native Google sign-in needs; client IDs are public, the secret never leaves the server. */
	iosGoogle?: { iosClientId: string; webClientId: string };
}

// Reads only the server environment, never the session, so anonymous pages stay free of session lookups.
const getAuthConfig = createServerFn({ method: "GET" }).handler(
	(): IAuthConfig => {
		const settings = getSignInSettings();
		const googleSignIn = isGoogleSignInAvailable(settings);
		const iosClientId = settings.available
			? settings.env.GOOGLE_IOS_CLIENT_ID
			: undefined;
		const webClientId = settings.available
			? settings.env.GOOGLE_CLIENT_ID
			: undefined;

		return googleSignIn && iosClientId && webClientId
			? { googleSignIn, iosGoogle: { iosClientId, webClientId } }
			: { googleSignIn };
	},
);

// Google refuses its web sign-in inside an app, so the iPhone app offers Google only with its native client; offline it simply stays signed out.
export async function getAppAuthConfig(): Promise<IAuthConfig> {
	try {
		const config = await getAuthConfig();

		return { ...config, googleSignIn: Boolean(config.iosGoogle) };
	} catch {
		return { googleSignIn: false };
	}
}

export function authConfigQueryOptions() {
	return queryOptions({
		queryKey: ["auth-config"],
		queryFn: IS_IOS_APP ? getAppAuthConfig : () => getAuthConfig(),
		// The app may start offline, so it asks again later instead of keeping "no sign-in" for the whole visit.
		staleTime: IS_IOS_APP ? 60_000 : Number.POSITIVE_INFINITY,
	});
}
