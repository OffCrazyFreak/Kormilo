import {
	and,
	eq,
	inArray,
	isNull,
	like,
	lt,
	not,
	notExists,
	notLike,
	or,
	sql,
} from "drizzle-orm";
import {
	pushSubscription,
	studyReminder,
	user,
	userProfile,
} from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { DELETED_EMAIL_DOMAIN } from "@/features/account/server/delete-account.server";
import {
	dueReminder,
	reminderWindow,
} from "@/features/account/server/reminders/due-reminders";
import type {
	IStoredSubscription,
	PushResult,
	PushSender,
} from "@/features/account/server/reminders/push-sender.server";
import { reminderMessage } from "@/features/account/server/reminders/reminder-message";
import { LOCALES, type Locale } from "@/lib/i18n/locales";

const BATCH_SIZE = 25;

// The scheduled function gives up after 30 seconds, so no new batch starts after this.
const RUN_BUDGET_MS = 18_000;

interface IReminderRunResult {
	sent: number;
	failed: number;
	deferred: number;
	unreachable: number;
}

interface IDueReminder {
	userId: string;
	locale: Locale;
	day: string;
	timeOfDay: string;
	timeZone: string;
	expiresAt: number;
	// What the row held before the claim, restored when the send fails so the next run can retry.
	lastSentOn: string | null;
}

function toLocale(value: string): Locale {
	return LOCALES.find((locale) => locale === value) ?? "hr";
}

function shuffle<T>(items: T[]): T[] {
	const copy = [...items];

	for (let index = copy.length - 1; index > 0; index--) {
		const other = Math.floor(Math.random() * (index + 1));

		[copy[index], copy[other]] = [copy[other] as T, copy[index] as T];
	}

	return copy;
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
		.innerJoin(user, eq(user.id, studyReminder.userId))
		.leftJoin(userProfile, eq(userProfile.userId, studyReminder.userId))
		.where(
			and(
				eq(studyReminder.enabled, true),
				isNull(userProfile.passedAt),
				// A save that raced an account deletion can leave a reminder behind; a deleted account never gets one.
				notLike(user.email, `%${DELETED_EMAIL_DOMAIN}`),
			),
		);

	const due: IDueReminder[] = [];

	const windows = new Map<string, ReturnType<typeof reminderWindow>>();
	for (const row of rows) {
		const window =
			windows.get(row.timeZone) ?? reminderWindow(now, row.timeZone);
		windows.set(row.timeZone, window);
		const delivery = dueReminder(now, row, window);

		if (delivery) {
			due.push({
				userId: row.userId,
				locale: toLocale(row.locale),
				...delivery,
				timeOfDay: row.timeOfDay,
				timeZone: row.timeZone,
				lastSentOn: row.lastSentOn,
			});
		}
	}

	// Serve the oldest deadlines first and randomize ties so repeated failures cannot monopolize a run.
	return shuffle(due).sort((a, b) => a.expiresAt - b.expiresAt);
}

// "dead" means every address was refused for good, and "none" that there was nothing to send to; neither can ever succeed.
// "skipped" means another run already claimed the day.
type Outcome = "sent" | "failed" | "dead" | "none" | "skipped";

interface IPending extends IStoredSubscription {
	rowId: number;
	previous: string | null;
}

interface IAttempt {
	rowId: number;
	previous: string | null;
	endpoint: string;
	result: PushResult;
}

async function deliver(
	send: PushSender,
	subscriptions: IPending[],
	locale: Locale,
	ttl: number,
): Promise<IAttempt[]> {
	return Promise.all(
		subscriptions.map(async (subscription) => ({
			rowId: subscription.rowId,
			previous: subscription.previous,
			endpoint: subscription.endpoint,
			result: await send(subscription, reminderMessage(locale), ttl).catch(
				(): PushResult => "failed",
			),
		})),
	);
}

async function recordDeliveries(
	db: AppDatabase,
	reminder: IDueReminder,
	attempts: IAttempt[],
) {
	const owner = eq(pushSubscription.userId, reminder.userId);
	const gone = attempts
		.filter((a) => a.result === "gone")
		.map((a) => a.endpoint);
	const failed = attempts.filter((a) => a.result === "failed");
	if (failed.length) {
		// Renewal changes the endpoint in place. Restore each failed browser's own date before releasing the account.
		const restore = failed.map((browser) =>
			db
				.update(pushSubscription)
				.set({ lastSentOn: browser.previous })
				.where(
					and(
						owner,
						eq(sql`rowid`, browser.rowId),
						eq(pushSubscription.lastSentOn, reminder.day),
					),
				),
		);
		const [first, ...rest] = restore;
		if (first) {
			const statements = [first, ...rest, releaseDay(db, reminder)] as const;
			await db.batch([...statements]).catch(() => db.batch([...statements]));
		}
	}
	if (gone.length) {
		await db
			.delete(pushSubscription)
			.where(and(owner, inArray(pushSubscription.endpoint, gone)))
			.catch(() => console.error("Subscription cleanup failed"));
	}
}

// The day is recorded before the send, so a run that crashes or overlaps another one cannot send twice; only one run changes the row.
async function claimDay(db: AppDatabase, reminder: IDueReminder) {
	const claim = db
		.update(studyReminder)
		.set({ lastSentOn: reminder.day })
		.where(
			and(
				eq(studyReminder.userId, reminder.userId),
				eq(studyReminder.timeOfDay, reminder.timeOfDay),
				eq(studyReminder.timeZone, reminder.timeZone),
				eq(studyReminder.locale, reminder.locale),
				notExists(
					db
						.select({ id: userProfile.userId })
						.from(userProfile)
						.where(
							and(
								eq(userProfile.userId, reminder.userId),
								not(isNull(userProfile.passedAt)),
							),
						),
				),
				notExists(
					db
						.select({ id: user.id })
						.from(user)
						.where(
							and(
								eq(user.id, reminder.userId),
								like(user.email, `%${DELETED_EMAIL_DOMAIN}`),
							),
						),
				),
				eq(studyReminder.enabled, true),
				or(
					isNull(studyReminder.lastSentOn),
					lt(studyReminder.lastSentOn, reminder.day),
				),
			),
		)
		.returning({ userId: studyReminder.userId });

	const eligible = and(
		eq(pushSubscription.userId, reminder.userId),
		or(
			isNull(pushSubscription.lastSentOn),
			lt(pushSubscription.lastSentOn, reminder.day),
		),
	);
	// Read each prior date in the same transaction. SQLite changes() gates the browser update on the account claim.
	const [subscriptions, claimed] = await db.batch([
		db
			.select({
				rowId: sql<number>`rowid`,
				previous: pushSubscription.lastSentOn,
				endpoint: pushSubscription.endpoint,
				p256dh: pushSubscription.p256dh,
				auth: pushSubscription.auth,
			})
			.from(pushSubscription)
			.where(eligible),
		claim,
		db
			.update(pushSubscription)
			.set({ lastSentOn: reminder.day })
			.where(and(sql`changes() = 1`, eligible)),
	]);
	return claimed.length ? subscriptions : null;
}

function releaseDay(db: AppDatabase, reminder: IDueReminder) {
	return db
		.update(studyReminder)
		.set({ lastSentOn: reminder.lastSentOn })
		.where(
			and(
				eq(studyReminder.userId, reminder.userId),
				eq(studyReminder.lastSentOn, reminder.day),
				eq(studyReminder.timeOfDay, reminder.timeOfDay),
				eq(studyReminder.timeZone, reminder.timeZone),
			),
		);
}

async function remindOne(
	db: AppDatabase,
	send: PushSender,
	reminder: IDueReminder,
	clockOffset: number,
): Promise<Outcome> {
	const pending = await claimDay(db, reminder);
	if (!pending) return "skipped";
	if (!pending.length) return "none";
	const ttl = Math.floor(
		(reminder.expiresAt - (Date.now() + clockOffset)) / 1000,
	);
	if (ttl <= 0) return "skipped";

	const attempts = await deliver(send, pending, reminder.locale, ttl);
	await recordDeliveries(db, reminder, attempts);

	if (attempts.some((a) => a.result === "failed")) {
		return "failed";
	}
	return attempts.some((a) => a.result === "sent") ? "sent" : "dead";
}

/** Sends today's reminder to every learner whose local time has reached theirs, and records the day so it is sent once. */
export async function sendDueReminders(
	db: AppDatabase,
	send: PushSender,
	now: Date = new Date(),
): Promise<IReminderRunResult> {
	const started = Date.now();
	const deadline = started + RUN_BUDGET_MS;
	const due = await findDueReminders(db, now);
	const result: IReminderRunResult = {
		sent: 0,
		failed: 0,
		deferred: due.length,
		unreachable: 0,
	};

	for (
		let start = 0;
		start < due.length && Date.now() < deadline;
		start += BATCH_SIZE
	) {
		const batch = due.slice(start, start + BATCH_SIZE);
		const outcomes = await Promise.all(
			batch.map((reminder) =>
				remindOne(db, send, reminder, now.getTime() - started).catch(
					(): Outcome => {
						// One learner's database error must not stop the others.
						console.error("remindOne failed");

						return "failed";
					},
				),
			),
		);

		result.deferred -= batch.length;
		result.unreachable += outcomes.filter(
			(outcome) => outcome === "none" || outcome === "dead",
		).length;
		result.sent += outcomes.filter((outcome) => outcome === "sent").length;
		result.failed += outcomes.filter((outcome) => outcome === "failed").length;
	}

	return result;
}
