import { VISITOR_COUNTRY_URL } from "@/lib/analytics/posthog-config";

const LOOKUP_TIMEOUT_MS = 1500;

const COUNTRY_CODE = /^[A-Z]{2}$/;

/**
 * The visitor's country as a two-letter code, or null when the lookup is blocked, slow (over 1.5 s) or unknown.
 * PostHog removes the IP address before its own location lookup in cookieless mode, so the country comes from our Worker, which never returns the IP.
 */
export async function lookUpVisitorCountry(): Promise<string | null> {
	try {
		const response = await fetch(VISITOR_COUNTRY_URL, {
			cache: "no-store",
			credentials: "omit",
			signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
		});
		const body: { country?: unknown } = await response.json();

		return typeof body.country === "string" && COUNTRY_CODE.test(body.country)
			? body.country
			: null;
	} catch {
		return null;
	}
}
