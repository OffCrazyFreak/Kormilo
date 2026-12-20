import { and, eq } from "drizzle-orm";
import { account } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import { appleKeyOf } from "@/lib/auth/apple-key";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";

const REVOKE_URL = "https://appleid.apple.com/auth/revoke";

/** Apple asks apps to revoke the learner's tokens when the account is deleted; a failure is logged and never blocks the deletion. */
export default async function revokeAppleTokens(
	db: AppDatabase,
	userId: string,
): Promise<void> {
	const settings = getSignInSettings();
	const key = settings.available ? appleKeyOf(settings.env) : null;

	if (!key) return;

	const rows = await db
		.select({
			refreshToken: account.refreshToken,
			accessToken: account.accessToken,
		})
		.from(account)
		.where(and(eq(account.userId, userId), eq(account.providerId, "apple")));

	const clientSecret = appleClientSecret(key);

	for (const row of rows) {
		const token = row.refreshToken ?? row.accessToken;

		if (!token) continue;

		try {
			const response = await fetch(REVOKE_URL, {
				method: "POST",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: new URLSearchParams({
					client_id: key.clientId,
					client_secret: clientSecret,
					token,
					token_type_hint: row.refreshToken ? "refresh_token" : "access_token",
				}),
				signal: AbortSignal.timeout(5000),
			});

			if (!response.ok) {
				console.error(`Apple token revoke failed with ${response.status}`);
			}
		} catch (error) {
			console.error(
				`Apple token revoke failed (${error instanceof Error ? error.name : "unknown error"})`,
			);
		}
	}
}
