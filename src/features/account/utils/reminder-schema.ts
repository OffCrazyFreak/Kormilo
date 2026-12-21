import { z } from "zod";
import { LOCALES, type Locale } from "@/lib/i18n/locales";
import { APNS_ENDPOINT_PREFIX } from "@/lib/native/ios-app";

export const DEFAULT_REMINDER_TIME = "08:30";

export const DEFAULT_TIME_ZONE = "Europe/Zagreb";

// The scheduled job runs every quarter hour, so only :00, :15, :30 and :45 can be honoured.
const REMINDER_TIME_PATTERN = /^([01]\d|2[0-3]):(00|15|30|45)$/;

function isTimeZone(value: string): boolean {
	try {
		new Intl.DateTimeFormat("en", { timeZone: value });

		return true;
	} catch {
		return false;
	}
}

// The push services of the browser makers; the server posts to the saved address, so it must not be any host a learner types.
const PUSH_SERVICE_HOSTS = [
	"fcm.googleapis.com",
	"push.services.mozilla.com",
	"push.apple.com",
	"notify.windows.com",
];

// `URL.parse` is missing in Safari before 18 and Chrome and Firefox before 126, so the constructor is used.
function parseUrl(value: string): URL | null {
	try {
		return new URL(value);
	} catch {
		return null;
	}
}

function isPushServiceEndpoint(value: string): boolean {
	const url = parseUrl(value);

	return (
		url?.protocol === "https:" &&
		PUSH_SERVICE_HOSTS.some(
			(host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
		)
	);
}

const BASE64_URL = /^[A-Za-z0-9_-]+$/;

export const pushSubscriptionSchema = z.object({
	endpoint: z.url().max(2048).refine(isPushServiceEndpoint),
	keys: z.object({
		p256dh: z.string().length(87).regex(BASE64_URL),
		auth: z.string().length(22).regex(BASE64_URL),
	}),
});

// The iPhone app's Apple push token as hex, kept with a prefix where the web push addresses are; it needs no keys, Apple encrypts the way to the phone.
export const apnsSubscriptionSchema = z.object({
	endpoint: z
		.string()
		.regex(new RegExp(`^${APNS_ENDPOINT_PREFIX}[0-9a-f]{64,200}$`)),
});

const deviceSubscriptionSchema = z.union([
	pushSubscriptionSchema,
	apnsSubscriptionSchema,
]);

export type DeviceSubscription = z.infer<typeof deviceSubscriptionSchema>;

export const renewSubscriptionSchema = z.object({
	previous: z.string().regex(/^[a-f0-9]{64}$/),
	subscription: deviceSubscriptionSchema,
});

export const saveReminderSchema = z.object({
	enabled: z.boolean(),
	timeOfDay: z.string().regex(REMINDER_TIME_PATTERN),
	timeZone: z.string().max(64).refine(isTimeZone),
	locale: z.enum(LOCALES),
	// Sent when the switch is turned on, so this browser or iPhone app can receive the reminder.
	subscription: deviceSubscriptionSchema.optional(),
});

export const saveReminderLocaleSchema = z.object({ locale: z.enum(LOCALES) });

// The iPhone app reaches Apple's push service, not web push, so the server answers whether that one has keys.
// An older website tab sends no client field.
export const reminderSettingsQuerySchema = z
	.object({ client: z.enum(["web", "ios-app"]).default("web") })
	.prefault({});

export type SaveReminderInput = z.infer<typeof saveReminderSchema>;

export interface IReminderSettings {
	enabled: boolean;
	timeOfDay: string;
	timeZone: string;
	// The server has no push keys for this kind of device, so the switch cannot work and the card says so.
	available: boolean;
	// The language the notification text is written in, as of the last save.
	locale: Locale;
	// The push addresses the server holds for this learner, so the card can tell whether this browser is among them.
	registeredEndpoints: string[];
	// The public key a browser needs to subscribe; null when the server has none, and always in the iPhone app.
	publicKey: string | null;
}
