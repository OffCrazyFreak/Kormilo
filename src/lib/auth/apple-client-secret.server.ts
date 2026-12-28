import { createPrivateKey, sign } from "node:crypto";
import type { IAppleKey } from "@/lib/auth/apple-key";

// Apple refuses a client secret that lives longer than six months; the server instance is rebuilt long before this one runs out.
const LIFETIME_SECONDS = 180 * 24 * 60 * 60;

function base64Url(value: Buffer | string): string {
	return Buffer.from(value).toString("base64url");
}

/** The ES256 JWT Apple wants as client_secret for its token and revoke endpoints. */
export default function appleClientSecret({
	teamId,
	keyId,
	privateKey,
	clientId,
}: IAppleKey): string {
	const issuedAt = Math.floor(Date.now() / 1000);
	const header = base64Url(JSON.stringify({ alg: "ES256", kid: keyId }));
	const payload = base64Url(
		JSON.stringify({
			iss: teamId,
			iat: issuedAt,
			exp: issuedAt + LIFETIME_SECONDS,
			aud: "https://appleid.apple.com",
			sub: clientId,
		}),
	);
	const key = createPrivateKey(privateKey.replaceAll("\\n", "\n"));
	const signature = sign("sha256", Buffer.from(`${header}.${payload}`), {
		key,
		dsaEncoding: "ieee-p1363",
	});

	return `${header}.${payload}.${base64Url(signature)}`;
}
