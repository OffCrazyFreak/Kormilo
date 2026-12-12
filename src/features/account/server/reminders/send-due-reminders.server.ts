import { and, eq, inArray, isNull } from "drizzle-orm";
import { pushSubscription, studyReminder, userProfile } from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { dueReminderDay } from "@/features/account/server/reminders/due-reminders";
import type {
	IStoredSubscription,
	PushResult,
	PushSender,
} from "@/features/account/server/reminders/push-sender.server";
import { reminderMessage } from "@/features/account/server/reminders/reminder-message";
import { LOCALES, type Locale } from "@/lib/i18n/locales";

// One run stays well inside the function time limit; learners left over are picked up by the next run, which is 30 minutes later.
const MAX_PER_RUN = 300;
const BATCH_SIZE = 25;

interface IReminderRunResult {
	sent: number;
	failed: number;
}

interface IDueReminder {
	userId: string;
	locale: Locale;
	day: string;
}

function toLocale(value: string): Locale {
	return LOCALES.find((locale) => locale === value) ?? "hr";
}

async function findDueReminders(
	db: AppDatabase,
	now: Date,
): Promise<IDueReminder[]> {
	const rows = await db
		.select({
			userId: studyReminder.userId,
			timeOfDay: studyReminder.timeOfDay,
			timeZone: studyReminder.timeZone,
			locale: studyReminder.locale,
			lastSentOn: studyReminder.lastSentOn,
		})
		.from(studyReminder)
		.leftJoin(userProfile, eq(userProfile.userId, studyReminder.userId))
		.where(and(eq(studyReminder.enabled, true), isNull(userProfile.passedAt)));

	const due: IDueReminder[] = [];

	for (const row of rows) {
		const day = dueReminderDay(now, row);

		if (day) {
			due.push({ userId: row.userId, locale: toLocale(row.locale), day });
		}
	}

	return due.slice(0, MAX_PER_RUN);
}

async function readSubscriptions(
	db: AppDatabase,
	userIds: string[],
): Promise<Map<string, (IStoredSubscription & { userId: string })[]>> {
	const rows = await db
		.select({
			userId: pushSubscription.userId,
			endpoint: pushSubscription.endpoint,
			p256dh: pushSubscription.p256dh,
			auth: pushSubscription.auth,
		})
		.from(pushSubscription)
		.where(inArray(pushSubscription.userId, userIds));

	const byUser = new Map<
		string,
		(IStoredSubscription & { userId: string })[]
	>();

	for (const row of rows) {
		byUser.set(row.userId, [...(byUser.get(row.userId) ?? []), row]);
	}

	return byUser;
}

// "dead" means every address was refused for good, and "none" that there was nothing to send to; neither can ever succeed.
type Outcome = "sent" | "failed" | "dead" | "none";

interface IAttempt {
	endpoint: string;
	result: PushResult;
}

async function deliver(
	send: PushSender,
	subscriptions: IStoredSubscription[],
	locale: Locale,
): Promise<IAttempt[]> {
	return Promise.all(
		subscriptions.map(async (subscription) => ({
			endpoint: subscription.endpoint,
			result: await send(subscription, reminderMessage(locale)),
		})),
	);
}

function summarize(attempts: IAttempt[]): Outcome {
	if (attempts.some(({ result }) => result === "sent")) {
		return "sent";
	}

	if (attempts.some(({ result }) => result === "failed")) {
		return "failed";
	}

	return attempts.length > 0 ? "dead" : "none";
}

async function dropGoneSubscriptions(db: AppDatabase, attempts: IAttempt[]) {
	const gone = attempts
		.filter(({ result }) => result === "gone")
		.map(({ endpoint }) => endpoint);

	if (gone.length > 0) {
		await db
			.delete(pushSubscription)
			.where(inArray(pushSubscription.endpoint, gone));
	}
}

async function remindOne(
	db: AppDatabase,
	send: PushSender,
	reminder: IDueReminder,
	subscriptions: IStoredSubscription[],
): Promise<Outcome> {
	const attempts = await deliver(send, subscriptions, reminder.locale);

	await dropGoneSubscriptions(db, attempts);

	const outcome = summarize(attempts);

	// A failed send leaves the day empty, so the next run tries again inside the catch-up window.
	if (outcome === "sent") {
		await db
			.update(studyReminder)
			.set({ lastSentOn: reminder.day })
			.where(eq(studyReminder.userId, reminder.userId));
	}

	// With no working address the switch would stay on and do nothing, so it goes off and the card tells the truth.
	if (outcome === "dead" || outcome === "none") {
		await db
			.update(studyReminder)
			.set({ enabled: false })
			.where(eq(studyReminder.userId, reminder.userId));
	}

	return outcome;
}

/** Sends today's reminder to every learner whose local time has reached theirs, and records the day so it is sent once. */
export async function sendDueReminders(
	db: AppDatabase,
	send: PushSender,
	now: Date = new Date(),
): Promise<IReminderRunResult> {
	const due = await findDueReminders(db, now);
	const result: IReminderRunResult = { sent: 0, failed: 0 };

	for (let start = 0; start < due.length; start += BATCH_SIZE) {
		const batch = due.slice(start, start + BATCH_SIZE);
		const subscriptions = await readSubscriptions(
			db,
			batch.map((reminder) => reminder.userId),
		);

		const outcomes = await Promise.all(
			batch.map((reminder) =>
				remindOne(
					db,
					send,
					reminder,
					subscriptions.get(reminder.userId) ?? [],
				).catch((error): Outcome => {
					// One learner's database error must not stop the others.
					console.error("remindOne failed", error);

					return "failed";
				}),
			),
		);

		result.sent += outcomes.filter((outcome) => outcome === "sent").length;
		result.failed += outcomes.filter((outcome) => outcome === "failed").length;
	}

	return result;
}
