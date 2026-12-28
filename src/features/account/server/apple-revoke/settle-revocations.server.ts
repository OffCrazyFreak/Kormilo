import { eq, inArray, lte, sql } from "drizzle-orm";
import { appleRevocation } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import {
	type AppleAnswer,
	askApple,
	isFinished,
} from "@/features/account/server/apple-revoke/ask-apple.server";
import type { IRevocation } from "@/features/account/server/apple-revoke/pending-revocations.server";
import type { IAppleKey } from "@/lib/auth/apple-key";
import { IOS_APP_BUNDLE_ID } from "@/lib/native/ios-app";

interface ISettleResult {
	finished: number;
	kept: number;
}

// A website token belongs to the Services ID, an iPhone app token to the bundle ID; the row does not say which, so both are asked every time.
function clientsOf(key: IAppleKey): IAppleKey[] {
	return [key, { ...key, clientId: IOS_APP_BUNDLE_ID }];
}

async function settleOne(
	clients: IAppleKey[],
	{ token, hint }: IRevocation,
): Promise<boolean> {
	const answers: AppleAnswer[] = await Promise.all(
		clients.map((client) => askApple(client, token, hint)),
	);

	return isFinished(answers);
}

/** Asks Apple about each token; finished rows are deleted and the others count one more attempt. A database error never escapes, so the rest still run. */
export async function settleRevocations(
	db: AppDatabase,
	revocations: IRevocation[],
	key: IAppleKey,
): Promise<ISettleResult> {
	const clients = clientsOf(key);
	const result: ISettleResult = { finished: 0, kept: 0 };

	for (const revocation of revocations) {
		const done = await settleOne(clients, revocation);

		try {
			await (done
				? db
						.delete(appleRevocation)
						.where(eq(appleRevocation.id, revocation.id))
				: db
						.update(appleRevocation)
						.set({ attempts: sql`${appleRevocation.attempts} + 1` })
						.where(eq(appleRevocation.id, revocation.id)));
		} catch {
			console.error("Apple revocation row update failed");
		}

		if (done) result.finished++;
		else result.kept++;
	}

	return result;
}

/** Removes rows past their time, whether or not Apple ever answered; returns how many. */
export async function dropExpiredRevocations(
	db: AppDatabase,
	now: Date,
): Promise<number> {
	const rows = await db
		.delete(appleRevocation)
		.where(lte(appleRevocation.expiresAt, now))
		.returning({ id: appleRevocation.id });

	return rows.length;
}

/** Removes rows that cannot be read any more. */
export async function dropRevocations(
	db: AppDatabase,
	ids: string[],
): Promise<void> {
	if (ids.length > 0) {
		await db.delete(appleRevocation).where(inArray(appleRevocation.id, ids));
	}
}
