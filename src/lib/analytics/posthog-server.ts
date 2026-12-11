import { PostHog } from "posthog-node";

let posthogClient: PostHog | null = null;
let hasWarnedMissingToken = false;

/** The one server-side PostHog client, or null while the project token is not configured. */
export function getPostHogClient(): PostHog | null {
	const rawToken =
		process.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN ??
		import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
	const token =
		typeof rawToken === "string" && rawToken.trim()
			? rawToken.trim()
			: undefined;

	if (!token) {
		if (
			!import.meta.env.PROD &&
			process.env.NODE_ENV !== "production" &&
			!hasWarnedMissingToken
		) {
			hasWarnedMissingToken = true;
			console.warn(
				"VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
			);
		}

		return null;
	}

	if (!posthogClient) {
		posthogClient = new PostHog(token, {
			host:
				process.env.VITE_PUBLIC_POSTHOG_HOST ||
				import.meta.env.VITE_PUBLIC_POSTHOG_HOST ||
				"https://eu.i.posthog.com",
			flushAt: 1,
			flushInterval: 0,
			requestTimeout: 2000,
			fetchRetryCount: 0,
			enableExceptionAutocapture: true,
			// Native PostHog Logs; only lines emitted through logServerEvent() leave the server.
			logs: { serviceName: "kormilo-server" },
		});
	}

	return posthogClient;
}

/**
 * Sends one purpose-written line to PostHog Logs through the PostHog client's own logger.
 * It never touches console or the app's other logging, never throws and waits at most the client's 2s request timeout.
 */
export async function logServerEvent(
	level: "info" | "warn" | "error",
	message: string,
	attributes?: Record<string, string | number | boolean>,
): Promise<void> {
	try {
		const posthog = getPostHogClient();

		if (!posthog) {
			return;
		}

		posthog.logger[level](message, attributes);
		// Server functions can be torn down once they return, so the queued line is sent before that.
		await posthog.flush().catch(() => {});
	} catch {
		// Logging must never fail the request it describes.
	}
}
