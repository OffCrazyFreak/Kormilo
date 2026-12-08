import { getRequestHeaders } from "@tanstack/react-start/server";
import type { SessionLookup } from "@/features/account/server/require-user";
import { getAuth } from "@/lib/auth/auth";

// Read per request inside the handler, never at module scope, so one visitor's session never leaks into another's.
// With sign-in off every request is anonymous, so the account and sync functions refuse it without opening a database.
export async function lookupRequestSession(): ReturnType<SessionLookup> {
	const auth = getAuth();

	if (!auth) {
		return null;
	}

	// Account and sync functions read the database, so a revoked session never passes on a cached cookie.
	return auth.api.getSession({
		headers: getRequestHeaders(),
		query: { disableCookieCache: true },
	});
}
