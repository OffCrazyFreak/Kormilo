import { z } from "zod";
import { LOCALES } from "@/lib/i18n/locales";

export const DEFAULT_REMINDER_TIME = "08:30";

export const DEFAULT_TIME_ZONE = "Europe/Zagreb";

// The scheduled job runs every half hour, so only :00 and :30 can be honoured.
export const REMINDER_TIME_PATTERN = /^([01]\d|2[0-3]):(00|30)$/;

function isTimeZone(value: string): boolean {
	try {
		new Intl.DateTimeFormat("en", { timeZone: value });

		return true;
	} catch {
		return false;
	}
}

export const pushSubscriptionSchema = z.object({
	endpoint: z.url().max(2048).startsWith("https://"),
	keys: z.object({
		p256dh: z.string().min(1).max(256),
		auth: z.string().min(1).max(64),
	}),
});

export const saveReminderSchema = z.object({
	enabled: z.boolean(),
	timeOfDay: z.string().regex(REMINDER_TIME_PATTERN),
	timeZone: z.string().max(64).refine(isTimeZone),
	locale: z.enum(LOCALES),
	// Sent when the switch is turned on, so this browser can receive the reminder.
	subscription: pushSubscriptionSchema.optional(),
});

export type SaveReminderInput = z.infer<typeof saveReminderSchema>;

export interface IReminderSettings {
	enabled: boolean;
	timeOfDay: string;
	timeZone: string;
	// The learner marked the exam as passed, so reminders have stopped for good.
	passed: boolean;
	// The server has no push keys, so the switch cannot work and the card says so.
	available: boolean;
	// The public key the browser needs to subscribe; null when the server has none.
	publicKey: string | null;
}
