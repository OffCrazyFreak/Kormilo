import { and, eq } from "drizzle-orm";
import { account } from "@/db/schema";
import type { AppDatabase } from "@/db/types";

export type AppleTokenHint = "refresh_token" | "access_token";

export interface IAppleToken {
	token: string;
	hint: AppleTokenHint;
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
