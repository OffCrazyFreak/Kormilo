import { type ClientHttp2Session, connect, constants } from "node:http2";
import type { IApnsConfig } from "@/features/account/server/reminders/apns-config.server";
import { apnsProviderToken } from "@/features/account/server/reminders/apns-token.server";
import type {
	IStoredSubscription,
	PushResult,
	PushSender,
} from "@/features/account/server/reminders/push-sender.server";
import type { IReminderMessage } from "@/features/account/server/reminders/reminder-message";
import { reportSendFailure } from "@/features/account/server/reminders/report-send-failure.server";
import { APNS_ENDPOINT_PREFIX } from "@/lib/native/ios-app";

// An Xcode run registers with the sandbox; TestFlight and the App Store with production. The token does not say which, so a token production calls bad gets one try in the sandbox.
const APNS_HOSTS = {
	production: "https://api.push.apple.com",
	sandbox: "https://api.sandbox.push.apple.com",
} as const;

type ApnsHost = keyof typeof APNS_HOSTS;

// Apple must not hold up the learners behind a slow answer, as with web push.
const REQUEST_TIMEOUT_MS = 5000;

const DEVICE_TOKEN = /^[0-9a-f]{64,200}$/;

// 410 means the app was removed or the token expired. DeviceTokenNotForTopic stays a failure: a wrong bundle id in one deploy must not delete every iPhone address.
const GONE_REASONS = ["BadDeviceToken"];

interface IApnsAnswer {
	status: number;
	reason: string | null;
}

export interface IClosablePushSender {
	send: PushSender;
	close: () => void;
}

function readReason(body: string): string | null {
	try {
		return (JSON.parse(body) as { reason?: string }).reason ?? null;
	} catch {
		return null;
	}
}

function post(
	session: ClientHttp2Session,
	headers: Record<string, string>,
	body: string,
	deadline: number,
): Promise<IApnsAnswer> {
	const remaining = deadline - performance.now();
	if (remaining <= 0) return Promise.reject(new Error("APNs timeout"));

	return new Promise((resolve, reject) => {
		const request = session.request({ ":method": "POST", ...headers });
		let status = 0;
		let answer = "";
		// A stream still waiting for a connection ignores close(), so the promise has its own deadline.
		const timer = setTimeout(() => {
			request.close(constants.NGHTTP2_CANCEL);
			reject(new Error("APNs timeout"));
		}, remaining);

		request.on("close", () => clearTimeout(timer));
		request.setEncoding("utf8");
		request.on("response", (response) => {
			status = Number(response[":status"]);
		});
		request.on("data", (chunk: string) => {
			answer += chunk;
		});
		request.on("end", () => resolve({ status, reason: readReason(answer) }));
		request.on("error", reject);
		// A timeout or a dropped connection ends the stream without "end"; a settled promise ignores this.
		request.on("close", () => reject(new Error("APNs stream closed")));
		request.end(body);
	});
}

async function outcome(answer: IApnsAnswer): Promise<PushResult> {
	if (answer.status === 200) {
		return "sent";
	}

	if (
		answer.status === 410 ||
		(answer.status === 400 && GONE_REASONS.includes(answer.reason ?? ""))
	) {
		return "gone";
	}

	// Never the device token: it addresses one learner's phone.
	await reportSendFailure("apns", `${answer.status} ${answer.reason}`);

	return "failed";
}

/** Sends reminders to the iPhone app through Apple's push service over one HTTP/2 connection per host, closed with close(). */
export function createApnsSender(
	config: IApnsConfig,
	hosts: Record<ApnsHost, string> = APNS_HOSTS,
): IClosablePushSender {
	const sessions = new Map<ApnsHost, ClientHttp2Session>();

	function session(host: ApnsHost): ClientHttp2Session {
		const open = sessions.get(host);

		if (open && !open.closed && !open.destroyed) {
			return open;
		}

		const created = connect(hosts[host]);

		// A broken connection is dropped here and opened again by the next send.
		created.on("error", () => sessions.delete(host));
		created.on("goaway", () => sessions.delete(host));
		// A handshake that never finishes is torn down, so its waiting streams fail instead of hanging.
		created.setTimeout(REQUEST_TIMEOUT_MS, () => {
			sessions.delete(host);
			created.destroy();
		});
		created.unref();
		sessions.set(host, created);

		return created;
	}

	async function sendTo(
		host: ApnsHost,
		token: string,
		body: string,
		ttl: number,
		deadline: number,
	): Promise<IApnsAnswer> {
		return post(
			session(host),
			{
				":path": `/3/device/${token}`,
				authorization: `bearer ${apnsProviderToken(config)}`,
				"apns-topic": config.topic,
				"apns-push-type": "alert",
				"apns-priority": "10",
				"apns-expiration": String(Math.floor(Date.now() / 1000) + ttl),
				"content-type": "application/json",
			},
			body,
			deadline,
		);
	}

	async function send(
		subscription: IStoredSubscription,
		message: IReminderMessage,
		ttl: number,
	): Promise<PushResult> {
		const token = subscription.endpoint.slice(APNS_ENDPOINT_PREFIX.length);

		if (!DEVICE_TOKEN.test(token)) {
			return "gone";
		}

		const body = JSON.stringify({
			aps: {
				alert: { title: message.title, body: message.body },
				sound: "default",
			},
			url: message.url,
		});

		try {
			const deadline = performance.now() + REQUEST_TIMEOUT_MS;
			const production = await sendTo("production", token, body, ttl, deadline);

			if (production.status === 400 && production.reason === "BadDeviceToken") {
				return await outcome(
					await sendTo("sandbox", token, body, ttl, deadline),
				);
			}

			return await outcome(production);
		} catch (error) {
			// Our own timeout and closed-stream errors carry no code, only a safe message.
			const { code, message: text } = error as {
				code?: string;
				message: string;
			};
			await reportSendFailure("apns", code ?? text);

			return "failed";
		}
	}

	function close() {
		// destroy, not close: close waits for streams that may never end.
		for (const open of sessions.values()) {
			open.destroy();
		}

		sessions.clear();
	}

	return { send, close };
}
