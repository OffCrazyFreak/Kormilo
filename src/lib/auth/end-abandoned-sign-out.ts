import { localPushEndpoint, unsubscribeFromPush } from "@/lib/pwa/push-support";

/**
 * Delivers a sign-out whose own request was cancelled for a sign-in, because a cancel that lands before the request reaches the server would leave the session and the push row behind.
 * The request ends only the session whose cookie it carries (already sent, so never the new one) and asks for no Set-Cookie, so a late answer cannot clear the new session.
 * Resolves once the request is on its way; the server answer is not awaited and is ignored.
 */
export default async function endAbandonedSignOut(): Promise<void> {
	const endpoint = await localPushEndpoint().catch(() => null);

	void fetch("/api/sign-out", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ endpoint, omitSetCookie: true }),
		credentials: "same-origin",
		keepalive: true,
	}).catch(() => undefined);

	// The next person to use this browser must not get this learner's reminder.
	void unsubscribeFromPush().catch(() => undefined);
}
