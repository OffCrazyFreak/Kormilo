import { createFileRoute } from "@tanstack/react-router";
import { getDb } from "@/db";
import { getApnsConfig } from "@/features/account/server/reminders/apns-config.server";
import { createReminderSender } from "@/features/account/server/reminders/reminder-sender.server";
import { sendDueReminders } from "@/features/account/server/reminders/send-due-reminders.server";
import { getVapidConfig } from "@/features/account/server/reminders/vapid.server";
import { isCronRequestAuthorized } from "@/lib/cron/cron-token.server";

// Called by the scheduled function in netlify/functions every 15 minutes.
export const Route = createFileRoute("/api/reminders/run")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				if (
					!isCronRequestAuthorized(
						"study-reminders-run",
						request.headers.get("authorization"),
					)
				) {
					return new Response(null, { status: 401 });
				}

				const sender = createReminderSender(getVapidConfig(), getApnsConfig());

				if (!sender) {
					return new Response(null, { status: 503 });
				}

				try {
					return Response.json(await sendDueReminders(getDb(), sender.send));
				} catch {
					console.error("sendDueReminders failed");

					return new Response(null, { status: 500 });
				} finally {
					sender.close();
				}
			},
		},
	},
});
