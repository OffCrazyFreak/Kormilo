import { createServerFn } from "@tanstack/react-start";
import { getDb } from "@/db";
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
import { requireUser } from "@/features/account/server/require-user";
import {
	type IReminderSettings,
	renewSubscriptionSchema,
	saveReminderLocaleSchema,
	saveReminderSchema,
} from "@/features/account/utils/reminder-schema";

export const getReminderSettings = createServerFn({ method: "GET" }).handler(
	async (): Promise<IReminderSettings> => {
		const user = await requireUser(lookupRequestSession);
		const vapid = getVapidConfig();

		return {
			...(await readReminder(getDb(), user.id)),
			registeredEndpoints: await readEndpoints(getDb(), user.id),
			available: vapid !== null,
			publicKey: vapid?.publicKey ?? null,
		};
	},
);

export const saveReminderSettings = createServerFn({ method: "POST" })
	.validator(saveReminderSchema)
	.handler(async ({ data }) => {
		const user = await requireUser(lookupRequestSession);

		try {
			if (data.subscription && !validPushKeys(data.subscription.keys))
				throw new Error("Invalid push keys");
			await saveReminder(getDb(), user.id, data);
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
		if (!validPushKeys(data.subscription.keys)) return false;
		return renewSubscription(
			getDb(),
			user.id,
			data.previous,
			data.subscription,
		).catch(() => false);
	});
