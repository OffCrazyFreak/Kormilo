import { isProductionRuntime } from "@/lib/is-production-runtime";
import { SITE_ORIGIN } from "@/lib/seo/site";

const ANALYTICS_OPT_OUT_KEY = "kormilo:analytics-off";

interface IGateInput {
	isBrowser: boolean;
	isProduction: boolean;
	/** The host the page runs on, and the host of the real site: previews and localhost never measure. */
	host: string;
	siteHost: string;
	optedOut: boolean;
	globalPrivacyControl: boolean;
}

/** Measurement runs only on the real site, for a visitor who has not opted out. */
function canTrack(input: IGateInput): boolean {
	return (
		input.isBrowser &&
		input.isProduction &&
		input.host === input.siteHost &&
		!input.optedOut &&
		!input.globalPrivacyControl
	);
}

function isAnalyticsOptedOut(): boolean {
	try {
		return window.localStorage.getItem(ANALYTICS_OPT_OUT_KEY) === "1";
	} catch {
		return false;
	}
}

function hasGlobalPrivacyControl(): boolean {
	return (
		(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ===
		true
	);
}

export function canTrackHere(): boolean {
	const isBrowser = typeof window !== "undefined";

	return canTrack({
		isBrowser,
		isProduction: isProductionRuntime(),
		host: isBrowser ? window.location.host : "",
		siteHost: new URL(SITE_ORIGIN).host,
		optedOut: isBrowser && isAnalyticsOptedOut(),
		globalPrivacyControl: isBrowser && hasGlobalPrivacyControl(),
	});
}
