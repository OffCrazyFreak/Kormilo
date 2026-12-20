import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { isGoogleSignInAvailable } from "@/lib/auth/sign-in-settings";
import { IS_IOS_APP } from "@/lib/native/ios-app";

interface IAuthConfig {
	/** False without Google credentials (local dev) or without the sign-in and database settings (any server). */
	googleSignIn: boolean;
}

// Reads only the server environment, never the session, so anonymous pages stay free of session lookups.
const getAuthConfig = createServerFn({ method: "GET" }).handler(
	(): IAuthConfig => ({ googleSignIn: isGoogleSignInAvailable() }),
);

export function authConfigQueryOptions() {
	return queryOptions({
		queryKey: ["auth-config"],
		// Google refuses its web sign-in inside an app, so the iPhone app stays signed out until it signs in natively.
		queryFn: (): Promise<IAuthConfig> | IAuthConfig =>
			IS_IOS_APP ? { googleSignIn: false } : getAuthConfig(),
		staleTime: Number.POSITIVE_INFINITY,
	});
}
