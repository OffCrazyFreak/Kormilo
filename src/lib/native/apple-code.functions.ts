import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { account } from "@/db/schema";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import { appleKeyOf } from "@/lib/auth/apple-key";
import { getAuth } from "@/lib/auth/auth";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";
import { IOS_APP_BUNDLE_ID } from "@/lib/native/ios-app";

const TOKEN_URL = "https://appleid.apple.com/auth/token";

function subjectOf(idToken: string): string | undefined {
	const payload = idToken.split(".")[1] ?? "";

	try {
		const { sub } = JSON.parse(
			Buffer.from(payload, "base64url").toString(),
		) as {
			sub?: unknown;
		};

		return typeof sub === "string" ? sub : undefined;
	} catch {
		return undefined;
	}
}

/** Trades the iPhone app's one-time Apple code for a refresh token and keeps it on the learner's Apple account, so deleting the account can revoke it as Apple asks. Best effort: a failure only logs. */
export const saveAppleAppToken = createServerFn({ method: "POST" })
	.validator(z.object({ code: z.string().min(1).max(512) }))
	.handler(async ({ data }) => {
		const settings = getSignInSettings();
		const key = settings.available ? appleKeyOf(settings.env) : null;
		const session = await getAuth()?.api.getSession({
			headers: getRequestHeaders(),
			query: { disableCookieCache: true },
		});

		if (!key) {
			return false;
		}

		if (!session) {
			console.error("Apple code exchange skipped: no session");

			return false;
		}

		try {
			// Tokens from the app belong to the app's bundle ID, not to the website's service ID.
			const appKey = { ...key, clientId: IOS_APP_BUNDLE_ID };
			const response = await fetch(TOKEN_URL, {
				method: "POST",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: new URLSearchParams({
					client_id: appKey.clientId,
					client_secret: appleClientSecret(appKey),
					code: data.code,
					grant_type: "authorization_code",
				}),
				signal: AbortSignal.timeout(5000),
			});

			if (!response.ok) {
				console.error(`Apple code exchange failed with ${response.status}`);

				return false;
			}

			const { refresh_token: refreshToken, id_token: idToken } =
				(await response.json()) as {
					refresh_token?: string;
					id_token?: string;
				};
			// Read straight from Apple over TLS, so the signature needs no check; it ties the token to one Apple identity.
			const appleUserId = idToken ? subjectOf(idToken) : undefined;

			if (!refreshToken || !appleUserId) {
				return false;
			}

			await getDb()
				.update(account)
				.set({ refreshToken })
				.where(
					and(
						eq(account.userId, session.user.id),
						eq(account.providerId, "apple"),
						// Only the Apple account the code belongs to, never another one of this learner's.
						eq(account.accountId, appleUserId),
					),
				);

			return true;
		} catch (error) {
			console.error(
				`Apple code exchange failed (${error instanceof Error ? error.name : "unknown error"})`,
			);

			return false;
		}
	});
