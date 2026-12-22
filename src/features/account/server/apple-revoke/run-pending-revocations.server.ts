import { asc, lte } from "drizzle-orm";
import { appleRevocation } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { getAppleRevokeKey } from "@/features/account/server/apple-revoke/apple-revoke-key.server";
import type { IRevocation } from "@/features/account/server/apple-revoke/pending-revocations.server";
import {
	dropRevocations,
	settleRevocations,
} from "@/features/account/server/apple-revoke/settle-revocations.server";
import { decryptToken } from "@/features/account/server/apple-revoke/token-cipher.server";

// Four rows ask Apple at once; each row waits at most one request timeout, and the scheduled function gives up after 30 seconds, so no new group starts after the budget.
const GROUP_SIZE = 4;
const MAX_ROWS_PER_RUN = 24;
const RUN_BUDGET_MS = 15_000;

export interface IRevocationRunResult {
	expired: number;
	unreadable: number;
	finished: number;
	kept: number;
}

async function readRevocations(
	db: AppDatabase,
): Promise<{ readable: IRevocation[]; unreadable: string[] }> {
	// Rows with fewer attempts go first, so one row Apple never answers cannot hold up the rest.
	const rows = await db
		.select()
		.from(appleRevocation)
		.orderBy(asc(appleRevocation.attempts), asc(appleRevocation.createdAt))
		.limit(MAX_ROWS_PER_RUN);

	const readable: IRevocation[] = [];
	const unreadable: string[] = [];

	for (const row of rows) {
		const token = await decryptToken(row.token);

		if (token) readable.push({ id: row.id, token, hint: row.tokenTypeHint });
		else unreadable.push(row.id);
	}

	return { readable, unreadable };
}

/**
 * The hourly retry of revokes that failed after an account deletion. Expired rows go first, also without an Apple key.
 * Runs may overlap: Apple answers 200 for a token already revoked and deleting a row twice is harmless. Logs counts only, never tokens.
 */
export async function runPendingRevocations(
	db: AppDatabase,
	now: Date = new Date(),
): Promise<IRevocationRunResult> {
	const result: IRevocationRunResult = {
		expired: 0,
		unreadable: 0,
		finished: 0,
		kept: 0,
	};

	const expired = await db
		.delete(appleRevocation)
		.where(lte(appleRevocation.expiresAt, now))
		.returning({ id: appleRevocation.id });

	result.expired = expired.length;

	const key = getAppleRevokeKey();

	if (!key) return result;

	// A row the auth secret no longer opens can never succeed, so it is dropped instead of kept to its expiry.
	const { readable, unreadable } = await readRevocations(db);

	await dropRevocations(db, unreadable);
	result.unreadable = unreadable.length;

	const deadline = Date.now() + RUN_BUDGET_MS;

	for (
		let start = 0;
		start < readable.length && Date.now() < deadline;
		start += GROUP_SIZE
	) {
		const group = await Promise.all(
			readable
				.slice(start, start + GROUP_SIZE)
				.map((revocation) => settleRevocations(db, [revocation], key)),
		);

		for (const { finished, kept } of group) {
			result.finished += finished;
			result.kept += kept;
		}
	}

	return result;
}
