// fallow-ignore-file unused-file
import { createHmac } from "node:crypto";

// Netlify cron runs in UTC and only on the published deploy. The app sends the notifications; this only wakes it up, because the sender lives with the database code and the keys.
// The token is derived exactly as in src/features/account/server/reminders/cron-token.server.ts.
export default async function sendStudyReminders(): Promise<void> {
	const secret = process.env.BETTER_AUTH_SECRET;
	const baseUrl = process.env.BETTER_AUTH_URL;

	if (!secret || !baseUrl) {
		throw new Error("Missing reminder settings");
	}

	const token = createHmac("sha256", secret)
		.update("study-reminders-run")
		.digest("hex");

	const response = await fetch(new URL("/api/reminders/run", baseUrl), {
		method: "POST",
		headers: { authorization: `Bearer ${token}` },
		signal: AbortSignal.timeout(25_000),
	});

	if (!response.ok) throw new Error(`Reminder run answered ${response.status}`);

	const result: unknown = await response.json();
	if (
		!result ||
		typeof result !== "object" ||
		!("sent" in result) ||
		!("failed" in result) ||
		!("deferred" in result) ||
		!("unreachable" in result)
	)
		throw new Error("Missing reminder counts");

	const { sent, failed, deferred, unreachable } = result;
	if (
		![sent, failed, deferred, unreachable].every(
			(count) =>
				typeof count === "number" && Number.isSafeInteger(count) && count >= 0,
		)
	)
		throw new Error("Invalid reminder counts");

	console.info("Study reminders", { sent, failed, deferred, unreachable });
	if (failed)
		throw new Error("Reminder delivery failed for one or more accounts");
	if (deferred) console.warn("Reminder run reached its time limit");
}

export const config = {
	schedule: "*/15 * * * *",
};
