import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { isAppleProviderReady } from "@/lib/auth/auth";
import {
	getSignInSettings,
	isGoogleSignInAvailable,
} from "@/lib/auth/sign-in-settings";
import { IS_IOS_APP } from "@/lib/native/ios-app";

interface IAuthConfig {
	/** False without Google credentials (local dev) or without the sign-in and database settings (any server); in the iPhone app also without its own Google client. */
	googleSignIn: boolean;
	/** True only once the Apple settings exist; then Prijava offers a choice. The iPhone app signs in with Apple natively against the same settings. */
	appleSignIn: boolean;
	/** The client IDs the iPhone app's native Google sign-in needs; client IDs are public, the secret never leaves the server. */
	iosGoogle?: { iosClientId: string; webClientId: string };
}

// Reads only the server environment, never the session, so anonymous pages stay free of session lookups.
const getAuthConfig = createServerFn({ method: "GET" }).handler(
	(): IAuthConfig => {
		const settings = getSignInSettings();
		const googleSignIn = isGoogleSignInAvailable(settings);
		const appleSignIn =
			settings.available && isAppleProviderReady(settings.env);
		const iosClientId = settings.available
			? settings.env.GOOGLE_IOS_CLIENT_ID
			: undefined;
		const webClientId = settings.available
			? settings.env.GOOGLE_CLIENT_ID
			: undefined;

		return googleSignIn && iosClientId && webClientId
			? { googleSignIn, appleSignIn, iosGoogle: { iosClientId, webClientId } }
			: { googleSignIn, appleSignIn };
	},
);

// Google refuses its web sign-in inside an app, so the iPhone app offers Google only with its native client. Offline the query fails and is asked again, so no "no sign-in" answer is kept.
export async function getAppAuthConfig(): Promise<IAuthConfig> {
	const config = await getAuthConfig();

	return { ...config, googleSignIn: Boolean(config.iosGoogle) };
}

export function authConfigQueryOptions() {
	return queryOptions({
		queryKey: ["auth-config"],
		queryFn: IS_IOS_APP ? getAppAuthConfig : () => getAuthConfig(),
		staleTime: Number.POSITIVE_INFINITY,
	});
}
