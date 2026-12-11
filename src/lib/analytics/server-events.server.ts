import { getRequestHost } from "@tanstack/react-start/server";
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
	// A function may be frozen as soon as it answers, so each event is sent at once and a slow PostHog is given up after 2 s.
	client ??= new PostHog(POSTHOG_TOKEN, {
		host: POSTHOG_INGEST_HOST,
		flushAt: 1,
		flushInterval: 0,
		requestTimeout: 2000,
		fetchRetryCount: 0,
	});

	return client;
}

function isRealSite(): boolean {
	try {
		return getRequestHost() === new URL(SITE_ORIGIN).host;
	} catch {
		return false;
	}
}

/** Counts something that only the server sees. It never throws, so a PostHog outage cannot fail the request it describes. */
export async function trackServerEvent<Name extends keyof IServerEvents>(
	name: Name,
	props: IServerEvents[Name],
): Promise<void> {
	if (!isProductionRuntime() || !isRealSite()) {
		return;
	}

	try {
		const posthog = getClient();

		posthog.capture({
			distinctId: SERVER_DISTINCT_ID,
			event: name,
			properties: { ...props, $process_person_profile: false },
		});

		await posthog.flush();
	} catch {
		// Measurement is best effort.
	}
}
