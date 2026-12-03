import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { isGoogleSignInAvailable } from "@/lib/auth/sign-in-settings";

export interface IAuthConfig {
	/** False without Google credentials (local dev) or without the sign-in and database settings (any server). */
	googleSignIn: boolean;
}

// Reads only the server environment, never the session, so anonymous pages stay free of session lookups.
export const getAuthConfig = createServerFn({ method: "GET" }).handler(
	(): IAuthConfig => ({ googleSignIn: isGoogleSignInAvailable() }),
);

export function authConfigQueryOptions() {
	return queryOptions({
		queryKey: ["auth-config"],
		queryFn: () => getAuthConfig(),
		staleTime: Number.POSITIVE_INFINITY,
	});
}
