import { eq, sql } from "drizzle-orm";
import {
	pushSubscription,
	studyReminder,
	user,
	userProfile,
} from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import {
	DEFAULT_REMINDER_TIME,
	DEFAULT_TIME_ZONE,
	type SaveReminderInput,
} from "@/features/account/utils/reminder-schema";

interface IStoredReminder {
	enabled: boolean;
	timeOfDay: string;
	timeZone: string;
	passed: boolean;
}

/** The saved settings, or the defaults for a learner who never opened the card; the passed flag comes from the profile. */
export async function readReminder(
	db: AppDatabase,
	userId: string,
): Promise<IStoredReminder> {
	const [row] = await db
		.select({
			enabled: sql<number>`coalesce(${studyReminder.enabled}, 0)`,
			timeOfDay: sql<string>`coalesce(${studyReminder.timeOfDay}, ${DEFAULT_REMINDER_TIME})`,
			timeZone: sql<string>`coalesce(${studyReminder.timeZone}, ${DEFAULT_TIME_ZONE})`,
			passedAt: userProfile.passedAt,
		})
		.from(user)
		.leftJoin(studyReminder, eq(studyReminder.userId, user.id))
		.leftJoin(userProfile, eq(userProfile.userId, user.id))
		.where(eq(user.id, userId))
		.limit(1);

	if (!row) {
		throw new Error("User not found");
	}

	return {
		enabled: Boolean(row.enabled),
		timeOfDay: row.timeOfDay,
		timeZone: row.timeZone,
		passed: Boolean(row.passedAt),
	};
}

/**
 * Saves the settings. Turning the reminder off removes every push address of the learner, so nothing keeps arriving
 * on a device they no longer see; turning it on adds the address of the browser they are using.
 */
export async function saveReminder(
	db: AppDatabase,
	userId: string,
	input: SaveReminderInput,
): Promise<void> {
	const settings = {
		enabled: input.enabled,
		timeOfDay: input.timeOfDay,
		timeZone: input.timeZone,
		locale: input.locale,
	};

	const statements = [
		db
			.insert(studyReminder)
			.values({ userId, ...settings })
			.onConflictDoUpdate({
				target: studyReminder.userId,
				// A new time must still fire today, so the day of the last send is cleared.
				set: { ...settings, lastSentOn: null },
			}),
	] as const;

	if (!input.enabled) {
		await db.batch([
			...statements,
			db.delete(pushSubscription).where(eq(pushSubscription.userId, userId)),
		]);

		return;
	}

	if (!input.subscription) {
		await db.batch(statements);

		return;
	}

	const { endpoint, keys } = input.subscription;

	await db.batch([
		...statements,
		db
			.insert(pushSubscription)
			.values({ endpoint, userId, p256dh: keys.p256dh, auth: keys.auth })
			.onConflictDoUpdate({
				target: pushSubscription.endpoint,
				set: { userId, p256dh: keys.p256dh, auth: keys.auth },
			}),
	]);
}
