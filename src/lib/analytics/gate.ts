import { isProductionRuntime } from "@/lib/is-production-runtime";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { ANALYTICS_OPT_OUT_KEY } from "@/lib/product/storage";
import { SITE_ORIGIN } from "@/lib/seo/site";

/** Fired in this tab when the visitor changes the choice; other tabs hear the storage event instead. */
export const ANALYTICS_CHOICE_EVENT = "kormilo:analytics-choice";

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

export function isAnalyticsOptedOut(): boolean {
	try {
		return window.localStorage.getItem(ANALYTICS_OPT_OUT_KEY) === "1";
	} catch {
		return false;
	}
}

/** The visitor's choice on the privacy page, remembered in this browser only. */
export function setAnalyticsOptOut(optedOut: boolean) {
	try {
		if (optedOut) {
			window.localStorage.setItem(ANALYTICS_OPT_OUT_KEY, "1");
		} else {
			window.localStorage.removeItem(ANALYTICS_OPT_OUT_KEY);
		}
	} catch {
		// Without storage the choice cannot be kept, and the switch shows what is really saved.
	}

	window.dispatchEvent(new Event(ANALYTICS_CHOICE_EVENT));
}

export function hasGlobalPrivacyControl(): boolean {
	return (
		(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ===
		true
	);
}

export function canTrackHere(): boolean {
	const isBrowser = typeof window !== "undefined";
	const siteHost = new URL(SITE_ORIGIN).host;

	return canTrack({
		isBrowser,
		// A simulator build is a production build too, so the app counts only when built in the production mode (`build:ios`, never `build:ios:simulator`).
		isProduction:
			isProductionRuntime() &&
			(!IS_IOS_APP || import.meta.env.MODE === "production"),
		// The iPhone app runs at capacitor://localhost but is the site itself, so it counts like kormilo.eu.
		host: isBrowser && !IS_IOS_APP ? window.location.host : siteHost,
		siteHost,
		optedOut: isBrowser && isAnalyticsOptedOut(),
		globalPrivacyControl: isBrowser && hasGlobalPrivacyControl(),
	});
}
