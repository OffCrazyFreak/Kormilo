import { and, eq } from "drizzle-orm";
import { account } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import { appleKeyOf } from "@/lib/auth/apple-key";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";
import { IOS_APP_BUNDLE_ID } from "@/lib/native/ios-app";

const REVOKE_URL = "https://appleid.apple.com/auth/revoke";

interface IAppleToken {
	token: string;
	hint: "refresh_token" | "access_token";
}

/** The learner's Apple tokens, read before the deletion removes the account rows that hold them. */
export async function readAppleTokens(
	db: AppDatabase,
	userId: string,
): Promise<IAppleToken[]> {
	const rows = await db
		.select({
			refreshToken: account.refreshToken,
			accessToken: account.accessToken,
		})
		.from(account)
		.where(and(eq(account.userId, userId), eq(account.providerId, "apple")));

	return rows.flatMap((row): IAppleToken[] => {
		if (row.refreshToken)
			return [{ token: row.refreshToken, hint: "refresh_token" }];
		if (row.accessToken)
			return [{ token: row.accessToken, hint: "access_token" }];

		return [];
	});
}

/** Apple asks apps to revoke the tokens of a deleted account; runs after the deletion and only logs a failure. */
export async function revokeAppleTokens(tokens: IAppleToken[]): Promise<void> {
	if (tokens.length === 0) return;

	try {
		const settings = getSignInSettings();
		const key = settings.available ? appleKeyOf(settings.env) : null;

		if (!key) return;

		// A website token belongs to the service ID, an iPhone app token to the bundle ID; the account row does not say which, so the other is tried when Apple refuses.
		const clients = [key, { ...key, clientId: IOS_APP_BUNDLE_ID }];

		for (const { token, hint } of tokens) {
			let status = 0;

			for (const client of clients) {
				const response = await fetch(REVOKE_URL, {
					method: "POST",
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					body: new URLSearchParams({
						client_id: client.clientId,
						client_secret: appleClientSecret(client),
						token,
						token_type_hint: hint,
					}),
					signal: AbortSignal.timeout(5000),
				});

				status = response.status;

				if (response.ok) break;
			}

			if (status !== 200) {
				console.error(`Apple token revoke failed with ${status}`);
			}
		}
	} catch (error) {
		console.error(
			`Apple token revoke failed (${error instanceof Error ? error.name : "unknown error"})`,
		);
	}
}
