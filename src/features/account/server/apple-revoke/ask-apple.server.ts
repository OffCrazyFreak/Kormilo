import type { AppleTokenHint } from "@/features/account/server/apple-revoke/read-apple-tokens.server";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import type { IAppleKey } from "@/lib/auth/apple-key";

const REVOKE_URL = "https://appleid.apple.com/auth/revoke";

const REQUEST_TIMEOUT_MS = 5000;

// "revoked" is a 200, which Apple also sends for a token that was already invalid. "rejected" is a 400 that no retry changes (invalid_grant: invalid, expired or consumed; invalid_request: consent already withdrawn). "invalid_client" means this client ID or its secret does not fit. "retry" is a network error, a timeout, 429 or 5xx.
export type AppleAnswer = "revoked" | "rejected" | "invalid_client" | "retry";

async function errorCodeOf(response: Response): Promise<string | null> {
	try {
		const body: unknown = await response.json();

		return body && typeof body === "object" && "error" in body
			? String(body.error)
			: null;
	} catch {
		return null;
	}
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
		if (response.status === 429 || response.status >= 500) return "retry";

		const code = await errorCodeOf(response);

		return code === "invalid_client" || response.status === 401
			? "invalid_client"
			: "rejected";
	} catch {
		// A client secret that cannot be signed lands here too, and keeping the row until the key is fixed is right.
		return "retry";
	}
}

/**
 * Whether the token needs no more attempts. A web and an app sign-in can overwrite each other's token, so the row does not say which client issued it and every client is asked;
 * the token is done once none of the answers is worth repeating and at least one client did not call itself unknown. Two invalid_client answers mean our own key is broken.
 */
export function isFinished(answers: AppleAnswer[]): boolean {
	return (
		answers.every((answer) => answer !== "retry") &&
		answers.some((answer) => answer !== "invalid_client")
	);
}
