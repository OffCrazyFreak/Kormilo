import { eq } from "drizzle-orm";
import { userProfile } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { dropProfileIfDeleted } from "@/features/account/server/delete-account.server";
import type {
	ISyncProfile,
	ISyncRequest,
} from "@/features/account/utils/sync-schema";

const PROFILE_FIELDS = ["targetLevel", "examDate", "passedAt"] as const;

/** "fill": the account keeps what it has and local values fill its blanks; "set": the sent fields are the learner's new choice. */
export function mergeProfileValues(
	current: ISyncProfile,
	{ mode, values }: ISyncRequest["profile"],
): ISyncProfile {
	const next = { ...current };

	for (const field of PROFILE_FIELDS) {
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
	const changed = PROFILE_FIELDS.filter(
		(field) => next[field] !== current[field],
	);

	return {
		...(changed.includes("targetLevel") && { targetLevel: next.targetLevel }),
		...(changed.includes("examDate") && { examDate: next.examDate }),
		...(changed.includes("passedAt") && {
			passedAt: next.passedAt === null ? null : new Date(next.passedAt),
		}),
	};
}

function toProfile(row: typeof userProfile.$inferSelect): ISyncProfile {
	return {
		targetLevel: row.targetLevel ?? null,
		examDate: row.examDate ?? null,
		passedAt: row.passedAt?.getTime() ?? null,
	};
}

const EMPTY_PROFILE: ISyncProfile = {
	targetLevel: null,
	examDate: null,
	passedAt: null,
};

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

	const current = row ? toProfile(row) : EMPTY_PROFILE;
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
		return EMPTY_PROFILE;
	}

	return written ? toProfile(written) : current;
}
