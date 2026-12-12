import { createServerFn } from "@tanstack/react-start";
import { getDb } from "@/db";
import {
	readEndpoints,
	readReminder,
	saveReminder,
	saveReminderLocale,
} from "@/features/account/server/reminders/reminder-store.server";
import { getVapidConfig } from "@/features/account/server/reminders/vapid.server";
import { lookupRequestSession } from "@/features/account/server/request-session.server";
import { requireUser } from "@/features/account/server/require-user";
import {
	type IReminderSettings,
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
			await saveReminder(getDb(), user.id, data);
		} catch (error) {
			// A raw database error can carry the SQL and its values, so only the log keeps it.
			console.error("saveReminderSettings failed", error);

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
