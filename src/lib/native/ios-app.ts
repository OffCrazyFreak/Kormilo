import { APP_ID } from "@/lib/product/identity";
import { SITE_ORIGIN } from "@/lib/seo/site";

/** The address the iPhone app runs at: Capacitor's own scheme, which only an app can send as an Origin, never a website. */
export const IOS_APP_ORIGIN = "capacitor://localhost";

/** Fixed at build time, so the website bundle drops every iPhone-only branch. */
export const IS_IOS_APP =
	typeof __KORMILO_IOS_APP__ !== "undefined" && __KORMILO_IOS_APP__ === true;

/** The iPhone app runs from capacitor://localhost, so its server calls need the site's full address; the website keeps relative ones. */
export function serverUrl(path: string): string {
	return IS_IOS_APP ? new URL(path, SITE_ORIGIN).href : path;
}

/** The iPhone app's bundle ID: the audience of its Apple ID tokens and the client its Apple tokens belong to. */
export const IOS_APP_BUNDLE_ID = APP_ID;

/** Marks an iPhone app's Apple push token where the reminder tables keep web push addresses, so the two can never collide. */
export const APNS_ENDPOINT_PREFIX = "apns:";
