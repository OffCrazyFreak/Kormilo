import { eq } from "drizzle-orm";
import { userProfile } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { dropProfileIfDeleted } from "@/features/account/server/delete-account.server";
import {
	EMPTY_SYNC_PROFILE,
	type ISyncProfile,
	type ISyncRequest,
	SYNC_PROFILE_FIELDS,
} from "@/features/account/utils/sync-schema";

/** "fill": the account keeps what it has and local values fill its blanks; "set": the sent fields are the learner's new choice. */
export function mergeProfileValues(
	current: ISyncProfile,
	{ mode, values }: ISyncRequest["profile"],
): ISyncProfile {
	const next = { ...current };

	for (const field of SYNC_PROFILE_FIELDS) {
		const incoming = values[field];

		if (incoming === undefined) {
			continue;
		}

		if (mode === "set" || current[field] === null) {
			Object.assign(next, { [field]: incoming });
		}
	}

	return next;
}

// Only the fields this request decides are written, so two devices changing different fields never put back each other's old values.
function changedColumns(current: ISyncProfile, next: ISyncProfile) {
	const changed = SYNC_PROFILE_FIELDS.filter(
		(field) => next[field] !== current[field],
	);

	return {
		...(changed.includes("targetLevel") && { targetLevel: next.targetLevel }),
		...(changed.includes("examDate") && { examDate: next.examDate }),
		...(changed.includes("passedAt") && {
			passedAt: next.passedAt === null ? null : new Date(next.passedAt),
		}),
		...(changed.includes("hasDrivingLicence") && {
			hasDrivingLicence: next.hasDrivingLicence,
		}),
		...(changed.includes("examOffice") && { examOffice: next.examOffice }),
	};
}

function toProfile(row: typeof userProfile.$inferSelect): ISyncProfile {
	return {
		targetLevel: row.targetLevel ?? null,
		examDate: row.examDate ?? null,
		passedAt: row.passedAt?.getTime() ?? null,
		hasDrivingLicence: row.hasDrivingLicence ?? null,
		examOffice: row.examOffice ?? null,
	};
}

export async function mergeProfile(
	db: AppDatabase,
	userId: string,
	request: ISyncRequest["profile"],
): Promise<ISyncProfile> {
	const [row] = await db
		.select()
		.from(userProfile)
		.where(eq(userProfile.userId, userId))
		.limit(1);

	const current = row ? toProfile(row) : EMPTY_SYNC_PROFILE;
	const columns = changedColumns(current, mergeProfileValues(current, request));

	if (row && Object.keys(columns).length === 0) {
		return current;
	}

	const [written] = await db
		.insert(userProfile)
		.values({ userId, ...columns })
		.onConflictDoUpdate({
			target: userProfile.userId,
			set: { ...columns, updatedAt: new Date() },
		})
		.returning();

	if (await dropProfileIfDeleted(db, userId)) {
		return EMPTY_SYNC_PROFILE;
	}

	return written ? toProfile(written) : current;
}
