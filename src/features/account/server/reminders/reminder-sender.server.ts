import type { IApnsConfig } from "@/features/account/server/reminders/apns-config.server";
import {
	createApnsSender,
	type IClosablePushSender,
} from "@/features/account/server/reminders/apns-sender.server";
import {
	createPushSender,
	type IStoredSubscription,
	type PushResult,
} from "@/features/account/server/reminders/push-sender.server";
import type { IReminderMessage } from "@/features/account/server/reminders/reminder-message";
import { reportSendFailure } from "@/features/account/server/reminders/report-send-failure.server";
import type { getVapidConfig } from "@/features/account/server/reminders/vapid.server";
import { APNS_ENDPOINT_PREFIX } from "@/lib/native/ios-app";

/** Routes each address to its service, Apple's for the iPhone app and web push for browsers; null when neither has keys. */
export function createReminderSender(
	vapid: ReturnType<typeof getVapidConfig>,
	apns: IApnsConfig | null,
): IClosablePushSender | null {
	if (!vapid && !apns) {
		return null;
	}

	const web = vapid ? createPushSender(vapid) : null;
	const apple = apns ? createApnsSender(apns) : null;

	async function send(
		subscription: IStoredSubscription,
		message: IReminderMessage,
		ttl: number,
	): Promise<PushResult> {
		const isApple = subscription.endpoint.startsWith(APNS_ENDPOINT_PREFIX);
		const sender = isApple ? apple?.send : web;

		// Without its keys a service cannot send now; the address stays for when they are back.
		if (sender) return sender(subscription, message, ttl);

		await reportSendFailure(isApple ? "apns" : "web", "no_keys");

		return "failed";
	}

	return { send, close: () => apple?.close() };
}
