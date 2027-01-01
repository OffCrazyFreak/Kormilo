import { ECDH } from "node:crypto";
import { sendNotification } from "web-push";
import type { IReminderMessage } from "@/features/account/server/reminders/reminder-message";
import {
	failureCode,
	reportSendFailure,
} from "@/features/account/server/reminders/report-send-failure.server";
import type { getVapidConfig } from "@/features/account/server/reminders/vapid.server";

export type PushResult = "sent" | "gone" | "failed";

export interface IStoredSubscription {
	endpoint: string;
	p256dh: string;
	auth: string;
}

export type PushSender = (
	subscription: IStoredSubscription,
	message: IReminderMessage,
	ttl: number,
) => Promise<PushResult>;

// A reminder is stale after a few hours, so the push service drops it instead of delivering it at noon.
const TTL_SECONDS = 3 * 60 * 60;

// A push service that never answers must not hold up the learners behind it.
const REQUEST_TIMEOUT_MS = 5000;

// The push service answers 404 or 410 once the browser has dropped the subscription.
const GONE_STATUSES = [404, 410];

export function validPushKeys({
	p256dh,
	auth,
}: Pick<IStoredSubscription, "p256dh" | "auth">) {
	const point = Buffer.from(p256dh, "base64url");
	const secret = Buffer.from(auth, "base64url");
	if (
		point.length !== 65 ||
		point[0] !== 4 ||
		secret.length !== 16 ||
		point.toString("base64url") !== p256dh ||
		secret.toString("base64url") !== auth
	)
		return false;
	try {
		ECDH.convertKey(point, "prime256v1");
		return true;
	} catch {
		return false;
	}
}

export function createPushSender(
	config: NonNullable<ReturnType<typeof getVapidConfig>>,
): PushSender {
	return async function send(subscription, message, ttl) {
		if (!validPushKeys(subscription)) return "gone";

		try {
			await sendNotification(
				{
					endpoint: subscription.endpoint,
					keys: { p256dh: subscription.p256dh, auth: subscription.auth },
				},
				JSON.stringify(message),
				{
					TTL: Math.min(ttl, TTL_SECONDS),
					timeout: REQUEST_TIMEOUT_MS,
					urgency: "high",
					vapidDetails: {
						subject: config.subject,
						publicKey: config.publicKey,
						privateKey: config.privateKey,
					},
				},
			);

			return "sent";
		} catch (error) {
			const status = (error as { statusCode?: number }).statusCode;

			if (status && GONE_STATUSES.includes(status)) {
				return "gone";
			}

			// Never the subscription: its address is a credential for that browser.
			await reportSendFailure("web", failureCode(error));

			return "failed";
		}
	};
}
