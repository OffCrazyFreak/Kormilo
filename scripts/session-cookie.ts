import { createHmac } from "node:crypto";

/** The cookie value better-auth accepts: the token plus its HMAC-SHA256 signature in base64, URL-encoded. */
export function signSessionCookie(token: string, secret: string): string {
	const signature = createHmac("sha256", secret).update(token).digest("base64");

	return encodeURIComponent(`${token}.${signature}`);
}
