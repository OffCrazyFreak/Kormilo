import { and, eq, exists, ne, notExists } from "drizzle-orm";
import { account, user } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { createReplacedEmail } from "@/lib/auth/replaced-email";

export interface IGoogleIdentity {
	sub: string;
	email: string;
	email_verified: boolean;
}

/**
 * A school or company can give a former learner's address to someone else. better-auth would then open the old account
 * by its email, so the old account gives the address up first and the new Google account starts an empty one.
 */
export default async function releaseReusedEmail(
	db: AppDatabase,
	identity: IGoogleIdentity,
): Promise<void> {
	if (!identity.email_verified) {
		return;
	}

	const isGoogle = eq(account.providerId, "google");

	await db
		.update(user)
		.set({ email: createReplacedEmail(), updatedAt: new Date() })
		.where(
			and(
				eq(user.email, identity.email.toLowerCase()),
				exists(
					db
						.select({ id: account.id })
						.from(account)
						.where(
							and(
								isGoogle,
								eq(account.userId, user.id),
								ne(account.accountId, identity.sub),
							),
						),
				),
				notExists(
					db
						.select({ id: account.id })
						.from(account)
						.where(and(isGoogle, eq(account.accountId, identity.sub))),
				),
			),
		);
}
