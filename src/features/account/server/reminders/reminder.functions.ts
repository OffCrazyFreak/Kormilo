import { createServerFn } from "@tanstack/react-start";
import { getDb } from "@/db";
import { getApnsConfig } from "@/features/account/server/reminders/apns-config.server";
import { validPushKeys } from "@/features/account/server/reminders/push-sender.server";
import {
	readEndpoints,
	readReminder,
	renewSubscription,
	saveReminder,
	saveReminderLocale,
} from "@/features/account/server/reminders/reminder-store.server";
import { getVapidConfig } from "@/features/account/server/reminders/vapid.server";
import { lookupRequestSession } from "@/features/account/server/request-session.server";
import {
	requireSession,
	requireUser,
} from "@/features/account/server/require-user";
import {
	type DeviceSubscription,
	type IReminderSettings,
	reminderSettingsQuerySchema,
	renewSubscriptionSchema,
	saveReminderLocaleSchema,
	saveReminderSchema,
} from "@/features/account/utils/reminder-schema";

export const getReminderSettings = createServerFn({ method: "GET" })
	.validator(reminderSettingsQuerySchema)
	.handler(async ({ data }): Promise<IReminderSettings> => {
		const user = await requireUser(lookupRequestSession);
		const vapid = getVapidConfig();
		const inApp = data.client === "ios-app";

		return {
			...(await readReminder(getDb(), user.id)),
			registeredEndpoints: await readEndpoints(getDb(), user.id),
			available: inApp ? getApnsConfig() !== null : vapid !== null,
			publicKey: inApp ? null : (vapid?.publicKey ?? null),
		};
	});

function hasValidKeys(subscription: DeviceSubscription): boolean {
	return !("keys" in subscription) || validPushKeys(subscription.keys);
}

export const saveReminderSettings = createServerFn({ method: "POST" })
	.validator(saveReminderSchema)
	.handler(async ({ data }) => {
		const { user, session } = await requireSession(lookupRequestSession);

		try {
			if (data.subscription && !hasValidKeys(data.subscription))
				throw new Error("Invalid push keys");
			await saveReminder(getDb(), user.id, data, session.id);
		} catch {
			// Database errors can contain private subscription addresses.
			console.error("saveReminderSettings failed");

			throw new Error("Spremanje nije uspjelo");
		}

		return { saved: true };
	});

export const saveReminderLanguage = createServerFn({ method: "POST" })
	.validator(saveReminderLocaleSchema)
	.handler(async ({ data }) => {
		const user = await requireUser(lookupRequestSession);

		await saveReminderLocale(getDb(), user.id, data.locale);

		return { saved: true };
	});

export const renewBrowserSubscription = createServerFn({ method: "POST" })
	.validator(renewSubscriptionSchema)
	.handler(async ({ data }) => {
		const user = await requireUser(lookupRequestSession);
		if (!hasValidKeys(data.subscription)) return false;
		return renewSubscription(
			getDb(),
			user.id,
			data.previous,
			data.subscription,
		).catch(() => false);
	});
