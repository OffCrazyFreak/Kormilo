import { and, count, eq, inArray } from "drizzle-orm";
import { studyDay, userBadge } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { isPlausibleStudyDay } from "@/features/account/server/plausible-study-day.server";
import {
	inChunks,
	roomLeft,
	withoutStored,
} from "@/features/account/server/push-rows.server";

// Past these counts new rows are ignored: ten years of daily study, and far more badges than the course has.
export const MAX_STUDY_DAY_ROWS_PER_USER = 3660;
export const MAX_BADGE_ROWS_PER_USER = 50;

export async function insertStudyDays(
	db: AppDatabase,
	userId: string,
	sent: readonly string[],
) {
	const fresh = await withoutStored(
		sent.filter((day) => isPlausibleStudyDay(day)),
		(day) => day,
		async (days) =>
			(
				await db
					.select({ day: studyDay.day })
					.from(studyDay)
					.where(and(eq(studyDay.userId, userId), inArray(studyDay.day, days)))
			).map((row) => row.day),
	);

	// The count scans every row of the account, so it runs only when something new could be stored.
	const [stored] =
		fresh.length === 0
			? []
			: await db
					.select({ total: count() })
					.from(studyDay)
					.where(eq(studyDay.userId, userId));

	// The newest days count for the streak, so they get the room first.
	const days = fresh
		.sort()
		.reverse()
		.slice(0, roomLeft(MAX_STUDY_DAY_ROWS_PER_USER, stored));

	for (const chunk of inChunks(days)) {
		await db
			.insert(studyDay)
			.values(chunk.map((day) => ({ userId, day })))
			.onConflictDoNothing();
	}
}

export async function insertBadges(
	db: AppDatabase,
	userId: string,
	sent: Record<string, number>,
) {
	const fresh = await withoutStored(
		Object.entries(sent),
		([badgeId]) => badgeId,
		async (ids) =>
			(
				await db
					.select({ id: userBadge.badgeId })
					.from(userBadge)
					.where(
						and(eq(userBadge.userId, userId), inArray(userBadge.badgeId, ids)),
					)
			).map((row) => row.id),
	);

	const [stored] =
		fresh.length === 0
			? []
			: await db
					.select({ total: count() })
					.from(userBadge)
					.where(eq(userBadge.userId, userId));

	const badges = fresh.slice(0, roomLeft(MAX_BADGE_ROWS_PER_USER, stored));

	for (const chunk of inChunks(badges)) {
		await db
			.insert(userBadge)
			.values(
				chunk.map(([badgeId, earnedAt]) => ({
					userId,
					badgeId,
					earnedAt: new Date(earnedAt),
				})),
			)
			.onConflictDoNothing();
	}
}
