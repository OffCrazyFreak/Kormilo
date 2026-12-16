import { and, desc, eq, notInArray, sql } from "drizzle-orm";
import { pushSubscription, studyReminder, user } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import {
	dueReminder,
	localDay,
} from "@/features/account/server/reminders/due-reminders";
import {
	DEFAULT_REMINDER_TIME,
	DEFAULT_TIME_ZONE,
	type SaveReminderInput,
} from "@/features/account/utils/reminder-schema";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n/locales";

interface IStoredReminder {
	enabled: boolean;
	timeOfDay: string;
	timeZone: string;
	locale: Locale;
}

/** The push addresses saved for the learner. */
export async function readEndpoints(
	db: AppDatabase,
	userId: string,
): Promise<string[]> {
	const rows = await db
		.select({ endpoint: pushSubscription.endpoint })
		.from(pushSubscription)
		.where(eq(pushSubscription.userId, userId));

	return rows.map((row) => row.endpoint);
}

/** The saved settings, or the defaults for a learner who never opened the card. */
export async function readReminder(
	db: AppDatabase,
	userId: string,
): Promise<IStoredReminder> {
	const [row] = await db
		.select({
			enabled: sql<number>`coalesce(${studyReminder.enabled}, 0)`,
			timeOfDay: sql<string>`coalesce(${studyReminder.timeOfDay}, ${DEFAULT_REMINDER_TIME})`,
			timeZone: sql<string>`coalesce(${studyReminder.timeZone}, ${DEFAULT_TIME_ZONE})`,
			locale: sql<string>`coalesce(${studyReminder.locale}, ${DEFAULT_LOCALE})`,
		})
		.from(user)
		.leftJoin(studyReminder, eq(studyReminder.userId, user.id))
		.where(eq(user.id, userId))
		.limit(1);

	if (!row) {
		throw new Error("User not found"); // A log line, never shown. i18n-ignore
	}

	return {
		enabled: Boolean(row.enabled),
		timeOfDay: row.timeOfDay,
		timeZone: row.timeZone,
		locale: LOCALES.find((locale) => locale === row.locale) ?? DEFAULT_LOCALE,
	};
}

/** Follows the learner's language, which they may change after saving the reminder; it only touches an existing row, so it never switches a reminder on. */
export async function saveReminderLocale(
	db: AppDatabase,
	userId: string,
	locale: Locale,
): Promise<void> {
	await db
		.update(studyReminder)
		.set({ locale })
		.where(eq(studyReminder.userId, userId));
}

// A learner never keeps more browsers than this; the oldest go first.
const MAX_SUBSCRIPTIONS_PER_USER = 5;

function reminderStatement(
	db: AppDatabase,
	userId: string,
	input: SaveReminderInput,
	now: Date,
) {
	const settings = {
		enabled: input.enabled,
		timeOfDay: input.timeOfDay,
		timeZone: input.timeZone,
		locale: input.locale,
	};

	// A save never fires a reminder at once: if today's time has already come, today counts as sent, and the first message is the next occurrence.
	const skipToday =
		dueReminder(now, { ...input, lastSentOn: null })?.day ?? null;
	const today = localDay(now, input.timeZone);

	return db
		.insert(studyReminder)
		.values({ userId, ...settings, lastSentOn: skipToday })
		.onConflictDoUpdate({
			target: studyReminder.userId,
			set: {
				...settings,
				// A time or zone change must never rewind a recorded delivery.
				lastSentOn: sql`case when ${studyReminder.lastSentOn} >= ${today} then ${studyReminder.lastSentOn} else ${skipToday} end`, // SQL. i18n-ignore
			},
		});
}

function subscriptionStatements(
	db: AppDatabase,
	userId: string,
	subscription: NonNullable<SaveReminderInput["subscription"]>,
) {
	const { endpoint, keys } = subscription;

	return [
		db
			.insert(pushSubscription)
			.values({ endpoint, userId, p256dh: keys.p256dh, auth: keys.auth })
			.onConflictDoUpdate({
				target: pushSubscription.endpoint,
				set: {
					userId,
					lastSentOn: sql`case when ${pushSubscription.userId} = ${userId} then ${pushSubscription.lastSentOn} end`, // SQL. i18n-ignore
					p256dh: keys.p256dh,
					auth: keys.auth,
					createdAt: new Date(),
				},
			}),
		db.delete(pushSubscription).where(
			and(
				eq(pushSubscription.userId, userId),
				notInArray(
					pushSubscription.endpoint,
					db
						.select({ endpoint: pushSubscription.endpoint })
						.from(pushSubscription)
						.where(eq(pushSubscription.userId, userId))
						.orderBy(
							desc(pushSubscription.createdAt),
							desc(sql`${pushSubscription.endpoint} = ${endpoint}`),
							desc(sql`rowid`),
						)
						.limit(MAX_SUBSCRIPTIONS_PER_USER),
				),
			),
		),
	];
}

/**
 * Saves the settings. Turning the reminder off removes every push address of the learner, so nothing keeps arriving
 * on a device they no longer see; turning it on adds the address of the browser they are using.
 */
export async function saveReminder(
	db: AppDatabase,
	userId: string,
	input: SaveReminderInput,
	now: Date = new Date(),
): Promise<void> {
	const reminder = reminderStatement(db, userId, input, now);

	if (!input.enabled) {
		await db.batch([
			reminder,
			db.delete(pushSubscription).where(eq(pushSubscription.userId, userId)),
		]);

		return;
	}

	await db.batch([
		reminder,
		...(input.subscription
			? subscriptionStatements(db, userId, input.subscription)
			: []),
	]);
}
