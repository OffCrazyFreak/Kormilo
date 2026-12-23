import { createHash } from "node:crypto";
import {
	and,
	desc,
	eq,
	exists,
	gt,
	like,
	max,
	notInArray,
	sql,
} from "drizzle-orm";
import { pushSubscription, session, studyReminder, user } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { DELETED_EMAIL_DOMAIN } from "@/features/account/server/delete-account.server";
import { dueReminder } from "@/features/account/server/reminders/due-reminders";
import {
	DEFAULT_REMINDER_TIME,
	DEFAULT_TIME_ZONE,
	type DeviceSubscription,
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

type ReminderWriter = Pick<AppDatabase, "delete" | "insert" | "select">;

function reminderStatement(
	db: ReminderWriter,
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
	// Disabling removes browser rows. Preserve the latest success even after a time zone change.
	const latestBrowser = input.enabled
		? null
		: db
				.select({ day: max(pushSubscription.lastSentOn) })
				.from(pushSubscription)
				.where(eq(pushSubscription.userId, userId));
	return db
		.insert(studyReminder)
		.values({ userId, ...settings, lastSentOn: skipToday })
		.onConflictDoUpdate({
			target: studyReminder.userId,
			set: {
				...settings,
				// A time or zone change must never rewind a recorded delivery.
				lastSentOn: sql`nullif(max(coalesce(${studyReminder.lastSentOn}, ''), coalesce(${skipToday}, ''), coalesce(${latestBrowser}, '')), '')`, // SQL. i18n-ignore
			},
		});
}

// The table needs keys, and an Apple push token has none: its rows hold empty ones, never read.
function subscriptionKeys(subscription: DeviceSubscription) {
	return "keys" in subscription ? subscription.keys : { p256dh: "", auth: "" };
}

function subscriptionStatements(
	db: ReminderWriter,
	userId: string,
	subscription: NonNullable<SaveReminderInput["subscription"]>,
) {
	const { endpoint } = subscription;
	const keys = subscriptionKeys(subscription);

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

// A save let in just before the account was deleted can still write after it; these run last in the same batch and take it back.
function dropIfDeletedStatements(db: ReminderWriter, userId: string) {
	const isDeleted = exists(
		db
			.select({ id: user.id })
			.from(user)
			.where(
				and(eq(user.id, userId), like(user.email, `%${DELETED_EMAIL_DOMAIN}`)),
			),
	);

	return [
		db
			.delete(pushSubscription)
			.where(and(eq(pushSubscription.userId, userId), isDeleted)),
		db
			.delete(studyReminder)
			.where(and(eq(studyReminder.userId, userId), isDeleted)),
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
	sessionId: string,
	now: Date = new Date(),
): Promise<void> {
	const subscription = input.subscription;
	if (input.enabled && subscription && !("keys" in subscription)) {
		await db.transaction(async (tx) => {
			// A native request may still reach the database after its client signed out.
			const [active] = await tx
				.select({ id: session.id })
				.from(session)
				.where(
					and(
						eq(session.id, sessionId),
						eq(session.userId, userId),
						gt(session.expiresAt, new Date()),
					),
				);
			if (!active) throw new Error("The native reminder session has ended");

			await reminderStatement(tx, userId, input, now);
			for (const statement of subscriptionStatements(
				tx,
				userId,
				subscription,
			)) {
				await statement;
			}
		});
		return;
	}

	const reminder = reminderStatement(db, userId, input, now);

	if (!input.enabled) {
		await db.batch([
			reminder,
			db.delete(pushSubscription).where(eq(pushSubscription.userId, userId)),
			...dropIfDeletedStatements(db, userId),
		]);

		return;
	}

	await db.batch([
		reminder,
		...(input.subscription
			? subscriptionStatements(db, userId, input.subscription)
			: []),
		...dropIfDeletedStatements(db, userId),
	]);
}

// Only replace an address the current account still owns. Never transfer another browser or reactivate reminders here.
export async function renewSubscription(
	db: AppDatabase,
	userId: string,
	previous: string,
	subscription: NonNullable<SaveReminderInput["subscription"]>,
) {
	const addresses = await readEndpoints(db, userId);
	const oldAddress = addresses.find(
		(endpoint) =>
			createHash("sha256").update(endpoint).digest("hex") === previous,
	);
	// A response can be lost after a successful renewal.
	if (addresses.includes(subscription.endpoint)) return true;
	if (!oldAddress) return false;

	const updated = await db
		.update(pushSubscription)
		.set({
			endpoint: subscription.endpoint,
			...subscriptionKeys(subscription),
			createdAt: new Date(),
		})
		.where(
			and(
				eq(pushSubscription.endpoint, oldAddress),
				eq(pushSubscription.userId, userId),
				exists(
					db
						.select({ id: studyReminder.userId })
						.from(studyReminder)
						.where(
							and(
								eq(studyReminder.userId, userId),
								eq(studyReminder.enabled, true),
							),
						),
				),
			),
		)
		.returning({ id: pushSubscription.userId });
	return updated.length > 0;
}
