import { createPrivateKey, sign } from "node:crypto";
import type { IApnsConfig } from "@/features/account/server/reminders/apns-config.server";

// APNs refuses a token older than an hour and one renewed more often than every 20 minutes. Every 15-minute run starts a fresh server, so the issue time is rounded to a 30-minute step: runs in one step send tokens with the same issue time (each signature still differs; whether Apple counts the time or the string is not documented).
const STEP_MS = 30 * 60 * 1000;

let cached: { keyId: string; token: string; issuedAt: number } | null = null;

function base64Url(value: Buffer | string): string {
	return Buffer.from(value).toString("base64url");
}

/** The ES256 JWT APNs wants as the bearer token; ES256 signatures differ each time, so a warm server reuses its own. */
export function apnsProviderToken(
	config: IApnsConfig,
	now: number = Date.now(),
): string {
	const issuedAt = Math.floor(now / STEP_MS) * STEP_MS;

	if (cached?.keyId === config.keyId && cached.issuedAt === issuedAt) {
		return cached.token;
	}

	const header = base64Url(JSON.stringify({ alg: "ES256", kid: config.keyId }));
	const payload = base64Url(
		JSON.stringify({ iss: config.teamId, iat: issuedAt / 1000 }),
	);
	const signature = sign("sha256", Buffer.from(`${header}.${payload}`), {
		key: createPrivateKey(config.privateKey),
		dsaEncoding: "ieee-p1363",
	});
	const token = `${header}.${payload}.${base64Url(signature)}`;

	cached = { keyId: config.keyId, token, issuedAt };

	return token;
}
