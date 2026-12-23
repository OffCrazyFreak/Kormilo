import { canTrackHere } from "@/lib/analytics/gate";
import {
	POSTHOG_BROWSER_HOST,
	POSTHOG_TOKEN,
	POSTHOG_UI_HOST,
} from "@/lib/analytics/project-config";
import { scrubEvent } from "@/lib/analytics/scrub-event";
import { registerSender } from "@/lib/analytics/track";
import { lookUpVisitorCountry } from "@/lib/analytics/visitor-country";

let signedIn = false;
let started = false;

/** Signed-in learners are counted like everyone else; only this yes or no says they have an account. */
export function setSignedIn(next: boolean) {
	signedIn = next;
}

/**
 * Loads PostHog in cookieless mode: nothing is stored in the browser and nobody is identified, so no cookie banner is needed.
 * The SDK is a separate chunk that the service worker precaches for everyone; pages that never measure (development, previews) never run it.
 */
export async function startPostHog() {
	// Re-checked here because a stale state in the bridge can call this just after an opt-out in another tab, and the country lookup would send the IP.
	if (started || !canTrackHere()) {
		return;
	}

	started = true;

	const [{ default: posthog }, country] = await Promise.all([
		import("posthog-js").catch((error) => {
			// A blocked or dropped download may be retried on the next start.
			started = false;
			throw error;
		}),
		lookUpVisitorCountry(),
	]);

	posthog.init(POSTHOG_TOKEN, {
		api_host: POSTHOG_BROWSER_HOST,
		ui_host: POSTHOG_UI_HOST,
		defaults: "2026-08-30",
		cookieless_mode: "always",
		person_profiles: "never",
		capture_pageview: "history_change",
		capture_heatmaps: true,
		// A tap on a slider handle or a drag surface that does not move it changes nothing, so it is not a dead click. A custom list replaces PostHog's defaults, so they are repeated.
		capture_dead_clicks: {
			css_selector_ignorelist: [
				".ph-no-deadclick",
				".ph-no-capture",
				'[data-slot="slider"]',
				".cursor-grab",
				'[style*="cursor: grab"]',
			],
		},
		capture_performance: { web_vitals: true, network_timing: false },
		mask_personal_data_properties: true,
		// Errors go to Sentry; this keeps a project setting from switching PostHog's error capture on.
		capture_exceptions: false,
		disable_session_recording: true,
		disable_surveys: true,
		advanced_disable_flags: true,
		// Checked on every event, so an opt-out or Global Privacy Control stops sending without a reload.
		before_send: (event) =>
			event && canTrackHere() ? scrubEvent(event, signedIn, country) : null,
	});

	registerSender((name, props) => {
		posthog.capture(name, props as Record<string, unknown>);
	});
}
