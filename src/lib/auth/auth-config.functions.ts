import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import {
	isAppleSignInAvailable,
	isGoogleSignInAvailable,
} from "@/lib/auth/sign-in-settings";

interface IAuthConfig {
	/** False without Google credentials (local dev) or without the sign-in and database settings (any server). */
	googleSignIn: boolean;
	/** True only once the Apple settings exist; then Prijava offers a choice. */
	appleSignIn: boolean;
}

// Reads only the server environment, never the session, so anonymous pages stay free of session lookups.
const getAuthConfig = createServerFn({ method: "GET" }).handler(
	(): IAuthConfig => ({
		googleSignIn: isGoogleSignInAvailable(),
		appleSignIn: isAppleSignInAvailable(),
	}),
);

export function authConfigQueryOptions() {
	return queryOptions({
		queryKey: ["auth-config"],
		queryFn: () => getAuthConfig(),
		staleTime: Number.POSITIVE_INFINITY,
	});
}
