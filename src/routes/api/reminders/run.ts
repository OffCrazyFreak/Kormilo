import { createFileRoute } from "@tanstack/react-router";
import { getDb } from "@/db";
import { getApnsConfig } from "@/features/account/server/reminders/apns-config.server";
import { isReminderRunAuthorized } from "@/features/account/server/reminders/cron-token.server";
import { createReminderSender } from "@/features/account/server/reminders/reminder-sender.server";
import {
	failureCode,
	reportSendFailure,
} from "@/features/account/server/reminders/report-send-failure.server";
import { sendDueReminders } from "@/features/account/server/reminders/send-due-reminders.server";
import { getVapidConfig } from "@/features/account/server/reminders/vapid.server";

// Called by the scheduled function in netlify/functions every 15 minutes.
export const Route = createFileRoute("/api/reminders/run")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				if (!isReminderRunAuthorized(request.headers.get("authorization"))) {
					return new Response(null, { status: 401 });
				}

				const sender = createReminderSender(getVapidConfig(), getApnsConfig());

				if (!sender) {
					await reportSendFailure("run", "no_keys");
					return new Response(null, { status: 503 });
				}

				try {
					return Response.json(await sendDueReminders(getDb(), sender.send));
				} catch (error) {
					await reportSendFailure("run", failureCode(error));

					return new Response(null, { status: 500 });
				} finally {
					sender.close();
				}
			},
		},
	},
});
