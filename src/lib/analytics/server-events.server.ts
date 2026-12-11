import { getRequestHeader, getRequestHost } from "@tanstack/react-start/server";
import { PostHog } from "posthog-node";
import {
	POSTHOG_INGEST_HOST,
	POSTHOG_TOKEN,
} from "@/lib/analytics/posthog-config";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import { SITE_ORIGIN } from "@/lib/seo/site";

/** Server events never point to a person: they all share this id and create no person profile. */
const SERVER_DISTINCT_ID = "kormilo-server";

interface IServerEvents {
	account_created: Record<string, never>;
	signed_in: Record<string, never>;
	account_deleted: Record<string, never>;
	progress_sync_failed: { error_name: string };
}

let client: PostHog | undefined;

function getClient(): PostHog {
	// Each event is sent on its own (captureImmediate), and a slow PostHog is given up after 2 s with no retry.
	client ??= new PostHog(POSTHOG_TOKEN, {
		host: POSTHOG_INGEST_HOST,
		requestTimeout: 2000,
		fetchRetryCount: 0,
	});

	return client;
}

/** Only the real site counts, and never a request whose browser sends Global Privacy Control. */
function mayCount(): boolean {
	try {
		return (
			getRequestHost() === new URL(SITE_ORIGIN).host &&
			getRequestHeader("sec-gpc") !== "1"
		);
	} catch {
		return false;
	}
}

/** Counts something that only the server sees. It never throws, so a PostHog outage cannot fail the request it describes. */
export async function trackServerEvent<Name extends keyof IServerEvents>(
	name: Name,
	props: IServerEvents[Name],
): Promise<void> {
	if (!isProductionRuntime() || !mayCount()) {
		return;
	}

	try {
		// A function may be frozen as soon as it answers, so the event is sent before it does.
		await getClient().captureImmediate({
			distinctId: SERVER_DISTINCT_ID,
			event: name,
			properties: { ...props, $process_person_profile: false },
		});
	} catch {
		// Measurement is best effort.
	}
}
