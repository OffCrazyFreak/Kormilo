import type { AppleTokenHint } from "@/features/account/server/apple-revoke/read-apple-tokens.server";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import type { IAppleKey } from "@/lib/auth/apple-key";

const REVOKE_URL = "https://appleid.apple.com/auth/revoke";

const REQUEST_TIMEOUT_MS = 5000;

// "revoked" is a 200, which Apple also sends for a token that was already invalid. "rejected" is any other 4xx, which no retry changes (invalid_grant: invalid, expired or consumed; invalid_request: consent already withdrawn). "invalid_client" means this client ID or its secret does not fit. "retry" is a network error, a timeout, 408, 429, 5xx or an answer that cannot be read.
export type AppleAnswer = "revoked" | "rejected" | "invalid_client" | "retry";

// Timeout and rate limit; everything from 500 up is Apple's own trouble.
const RETRY_STATUSES = [408, 429];

// Throws when the body cannot be read, so an answer nobody understood is asked again.
async function errorCodeOf(response: Response): Promise<string | null> {
	const body: unknown = await response.json();

	return body && typeof body === "object" && "error" in body
		? String(body.error)
		: null;
}

/** Asks Apple to revoke one token as one client. Never throws and never logs the token. */
export async function askApple(
	client: IAppleKey,
	token: string,
	hint: AppleTokenHint,
): Promise<AppleAnswer> {
	try {
		const response = await fetch(REVOKE_URL, {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({
				client_id: client.clientId,
				client_secret: appleClientSecret(client),
				token,
				token_type_hint: hint,
			}),
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});

		if (response.ok) return "revoked";
		if (RETRY_STATUSES.includes(response.status) || response.status >= 500)
			return "retry";
		if (response.status === 401) return "invalid_client";

		return (await errorCodeOf(response)) === "invalid_client"
			? "invalid_client"
			: "rejected";
	} catch {
		// A client secret that cannot be signed lands here too, and keeping the row until the key is fixed is right.
		return "retry";
	}
}

/**
 * Whether the token needs no more attempts. A web and an app sign-in can overwrite each other's token, so the row does not say which client issued it and every client is asked;
 * the token is done once a client revoked it or every client rejected it. An invalid_client next to a rejection may be the token's real client with a broken key, so the row stays until it expires.
 */
export function isFinished(answers: AppleAnswer[]): boolean {
	if (answers.includes("retry")) return false;

	return answers.includes("revoked") || !answers.includes("invalid_client");
}
