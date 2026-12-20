import { createPrivateKey, sign } from "node:crypto";
import type { IApnsConfig } from "@/features/account/server/reminders/apns-config.server";

// APNs refuses a token older than an hour and one renewed more often than every 20 minutes.
const REUSE_MS = 40 * 60 * 1000;

let cached: { keyId: string; token: string; issuedAt: number } | null = null;

function base64Url(value: Buffer | string): string {
	return Buffer.from(value).toString("base64url");
}

/** The ES256 JWT APNs wants as the bearer token, reused while a warm server keeps it. */
export function apnsProviderToken(
	config: IApnsConfig,
	now: number = Date.now(),
): string {
	if (
		cached?.keyId === config.keyId &&
		now - cached.issuedAt < REUSE_MS &&
		now >= cached.issuedAt
	) {
		return cached.token;
	}

	const header = base64Url(JSON.stringify({ alg: "ES256", kid: config.keyId }));
	const payload = base64Url(
		JSON.stringify({ iss: config.teamId, iat: Math.floor(now / 1000) }),
	);
	const signature = sign("sha256", Buffer.from(`${header}.${payload}`), {
		key: createPrivateKey(config.privateKey),
		dsaEncoding: "ieee-p1363",
	});
	const token = `${header}.${payload}.${base64Url(signature)}`;

	cached = { keyId: config.keyId, token, issuedAt: now };

	return token;
}
