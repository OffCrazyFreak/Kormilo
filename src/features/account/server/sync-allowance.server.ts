import { eq, lte, ne, or, sql } from "drizzle-orm";
import { syncUsage } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import type { ISyncRequest } from "@/features/account/utils/sync-schema";

// One account must not use up the free database plan (500 million rows read a month) for everyone; an answer every 15 seconds for six hours is 1,440 syncs.
const MAX_SYNCS_PER_DAY = 1500;
const MAX_ITEMS_PER_DAY = 100_000;

// A full sync also reads up to 4,100 stored answers and exams, about four times a normal one, so it takes a larger share of the day: at most 200.
const FULL_SYNC_ITEMS = 500;

export class SyncAllowanceError extends Error {
	constructor() {
		super("Dnevni limit sinkronizacije"); // Never shown: the client reports every failed sync with its own text. i18n-ignore
		this.name = "SyncAllowanceError";
	}
}

function itemCount(request: ISyncRequest): number {
	return (
		(request.full ? FULL_SYNC_ITEMS : 0) +
		request.attempts.length +
		request.examSessions.length +
		Object.keys(request.lessonsAdded).length +
		request.lessonsRemoved.length +
		Object.keys(request.flaggedAdded).length +
		request.flaggedRemoved.length +
		request.studyDays.length +
		Object.keys(request.badges).length
	);
}

/** Counts this sync against the account's day in one statement, so parallel requests cannot pass the limit together. Returns the stored answer total, null when it was never counted. */
export async function takeSyncAllowance(
	db: AppDatabase,
	userId: string,
	request: ISyncRequest,
	now: Date = new Date(),
): Promise<number | null> {
	const day = now.toISOString().slice(0, 10);
	const items = itemCount(request);
	const isNewDay = ne(syncUsage.day, day);

	const [usage] = await db
		.insert(syncUsage)
		.values({ userId, day, syncs: 1, items })
		.onConflictDoUpdate({
			target: syncUsage.userId,
			set: {
				day,
				syncs: sql`case when ${isNewDay} then 1 else ${syncUsage.syncs} + 1 end`, // SQL. i18n-ignore
				items: sql`case when ${isNewDay} then ${items} else ${syncUsage.items} + ${items} end`, // SQL. i18n-ignore
			},
			// A refused sync writes nothing, so repeating it costs one row read.
			setWhere: or(
				isNewDay,
				sql`${syncUsage.syncs} < ${MAX_SYNCS_PER_DAY} and ${lte(sql`${syncUsage.items} + ${items}`, MAX_ITEMS_PER_DAY)}`,
			),
		})
		.returning({ attemptRows: syncUsage.attemptRows });

	if (!usage) {
		throw new SyncAllowanceError();
	}

	return usage.attemptRows;
}

/** Keeps the stored answer total in step after an insert; `counted` is the total before it. */
export async function addAttemptRows(
	db: AppDatabase,
	userId: string,
	counted: number,
	inserted: number,
): Promise<void> {
	await db
		.update(syncUsage)
		.set({
			attemptRows: sql`coalesce(${syncUsage.attemptRows}, ${counted}) + ${inserted}`,
		})
		.where(eq(syncUsage.userId, userId));
}
