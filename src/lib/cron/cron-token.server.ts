import { createHmac, timingSafeEqual } from "node:crypto";

// Derived from the auth secret, so a scheduled job needs no extra variable of its own; each job's label keeps its token from working for another job or anywhere else the secret is used.
function cronToken(
	label: string,
	secret: string | undefined = process.env.BETTER_AUTH_SECRET,
): string | null {
	return secret
		? createHmac("sha256", secret).update(label).digest("hex")
		: null;
}

/** Whether a request's bearer token is the one the scheduled job with this label sends. */
export function isCronRequestAuthorized(
	label: string,
	authorization: string | null,
): boolean {
	const expected = cronToken(label);
	const given = authorization?.replace(/^Bearer /, "");

	if (!expected || !given) {
		return false;
	}

	const expectedBytes = Buffer.from(expected);
	const givenBytes = Buffer.from(given);

	return (
		expectedBytes.length === givenBytes.length &&
		timingSafeEqual(expectedBytes, givenBytes)
	);
}
