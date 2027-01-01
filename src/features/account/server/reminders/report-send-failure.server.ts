import { trackServerEvent } from "@/lib/analytics/server-events.server";

/** A short code for what went wrong. Never a message: those can carry a push address or a learner id. */
export function failureCode(error: unknown): string {
	const { statusCode, code, cause, name, message } = (error ?? {}) as {
		statusCode?: number;
		code?: string;
		cause?: { code?: string };
		name?: string;
		message?: string;
	};

	if (statusCode) return String(statusCode);
	// web-push gives its timeout neither a status nor a code.
	if (message === "Socket timeout") return "timeout"; // Matched, never shown. i18n-ignore

	return cause?.code ?? code ?? name ?? "unknown";
}

/** Keeps the reason a reminder was not sent: the host keeps its log for about an hour, PostHog for a year. */
export async function reportSendFailure(
	channel: "web" | "apns" | "run",
	reason: string,
): Promise<void> {
	console.error("reminder send failed", channel, reason);
	await trackServerEvent("reminder_send_failed", { channel, reason });
}
