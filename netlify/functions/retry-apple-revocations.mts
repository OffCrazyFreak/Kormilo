// fallow-ignore-file unused-file
import { createHmac } from "node:crypto";

// Netlify cron runs in UTC and only on the published deploy. The app does the work; this only wakes it up, because the retry lives with the database code and the Apple key.
// The token is derived exactly as in src/lib/cron/cron-token.server.ts, with the label "apple-revocations-run".
export default async function retryAppleRevocations(): Promise<void> {
	const secret = process.env.BETTER_AUTH_SECRET;
	const baseUrl = process.env.BETTER_AUTH_URL;

	if (!secret || !baseUrl) {
		throw new Error("Missing Apple revocation settings");
	}

	const token = createHmac("sha256", secret)
		.update("apple-revocations-run")
		.digest("hex");

	const response = await fetch(new URL("/api/apple-revocations/run", baseUrl), {
		method: "POST",
		headers: { authorization: `Bearer ${token}` },
		signal: AbortSignal.timeout(25_000),
	});

	if (!response.ok)
		throw new Error(`Apple revocation run answered ${response.status}`);

	const result: unknown = await response.json();
	const counts = ["expired", "unreadable", "finished", "kept"] as const;

	if (!result || typeof result !== "object")
		throw new Error("Missing Apple revocation counts");

	const read = Object.fromEntries(
		counts.map((name) => [name, (result as Record<string, unknown>)[name]]),
	);

	if (
		!Object.values(read).every(
			(count) =>
				typeof count === "number" && Number.isSafeInteger(count) && count >= 0,
		)
	)
		throw new Error("Invalid Apple revocation counts");

	console.info("Apple revocations", read);
}

export const config = {
	schedule: "0 * * * *",
};
