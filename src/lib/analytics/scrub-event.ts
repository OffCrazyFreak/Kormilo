import type { CaptureResult } from "posthog-js";
import { localeOfPath, stripLocale } from "@/lib/i18n/locales";

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

const ABSOLUTE_URL = /^https?:\/\//i;

// Autocapture writes clicked links as attr__href="..." inside one string, often as relative addresses.
const HREF_QUERY = /(attr__href="[^"?#]*)[?#][^"]*"/g;

function withoutQuery(url: string): string {
	try {
		const parsed = new URL(url);

		return parsed.origin + parsed.pathname;
	} catch {
		return url;
	}
}

function originOnly(url: string): string {
	try {
		return new URL(url).origin;
	} catch {
		return url;
	}
}

/** Cuts the query and hash from every address anywhere in the value, keys included (heatmap data is keyed by the page address). */
function scrubUrls(value: unknown): unknown {
	if (typeof value === "string") {
		return ABSOLUTE_URL.test(value) ? withoutQuery(value) : value;
	}

	if (Array.isArray(value)) {
		return value.map(scrubUrls);
	}

	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value).map(([key, inner]) => [
				scrubUrls(key) as string,
				scrubUrls(inner),
			]),
		);
	}

	return value;
}

/** The page as a report should group it: one path for every language and every exam session. */
function reportPath(pathname: string): string {
	return stripLocale(pathname).replace(UUID, ":id");
}

/**
 * Runs on every PostHog event before it leaves the browser.
 * Search strings (the exam moves between questions with one) and the full address of the page someone came from stay in the browser.
 */
export function scrubEvent(event: CaptureResult, signedIn: boolean) {
	const props = scrubUrls(event.properties) as CaptureResult["properties"];

	if (
		typeof props.$referrer === "string" &&
		ABSOLUTE_URL.test(props.$referrer)
	) {
		props.$referrer = originOnly(props.$referrer);
	}

	if (typeof props.$elements_chain === "string") {
		props.$elements_chain = props.$elements_chain.replace(HREF_QUERY, '$1"');
	}

	// PostHog records a page change before React updates <html lang>, so the language comes from the address.
	props.path = reportPath(window.location.pathname);
	props.locale = localeOfPath(window.location.pathname);
	props.signed_in = signedIn;
	props.display_mode = window.matchMedia("(display-mode: standalone)").matches
		? "standalone"
		: "browser";

	event.properties = props;

	return event;
}
