import { queryOptions } from "@tanstack/react-query";
import { getReminderSettings } from "@/features/account/server/reminders/reminder.functions";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { localPushEndpoint } from "@/lib/pwa/push-support";
import {
	REMINDER_SETTINGS_KEY,
	SUBSCRIBED_HERE_KEY,
} from "@/lib/query/reminder-query-keys";

// Long enough for a prefetch to meet the page that opens next. Sign-out and account deletion remove the entries at once (clear-reminder-cache.ts), and a change of learner empties the cache: signing in reloads the page, and an open tab that sees another learner has it reset by the session provider.
const KEEP_AFTER_UNMOUNT_MS = 60_000;

// A second hover in this time reuses the answer instead of asking the server again.
export const PREFETCH_FRESH_MS = 30_000;

export function reminderSettingsQueryOptions() {
	return queryOptions({
		queryKey: REMINDER_SETTINGS_KEY,
		queryFn: () =>
			getReminderSettings({
				data: { client: IS_IOS_APP ? "ios-app" : "web" },
			}),
		gcTime: KEEP_AFTER_UNMOUNT_MS,
	});
}

export function subscribedHereQueryOptions() {
	return queryOptions({
		queryKey: SUBSCRIBED_HERE_KEY,
		queryFn: localPushEndpoint,
		gcTime: KEEP_AFTER_UNMOUNT_MS,
	});
}
