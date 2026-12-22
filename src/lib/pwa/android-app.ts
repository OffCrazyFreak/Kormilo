import { APP_ID } from "@/lib/product/identity";
import { ANDROID_APP_SESSION_KEY } from "@/lib/product/storage";

// Chrome gives any Android app that opens a link a referrer like this, so only our own package counts.
const PLAY_APP_REFERRER = `android-app://${APP_ID}`;

function openedFromPlayApp(): boolean {
	const referrer = document.referrer;

	return (
		referrer === PLAY_APP_REFERRER ||
		referrer.startsWith(`${PLAY_APP_REFERRER}/`)
	);
}

// Only the first page of an Android app launch carries the android-app:// referrer, so the tab remembers it for later reloads.
let inAndroidAppMemory = false;

function sessionStore(): Storage | null {
	try {
		return typeof window === "undefined" ? null : window.sessionStorage;
	} catch {
		return null;
	}
}

/** True when this tab runs inside the Google Play app (a Trusted Web Activity). */
export default function isInAndroidApp(): boolean {
	if (typeof document === "undefined") return false;

	if (openedFromPlayApp()) {
		inAndroidAppMemory = true;

		try {
			sessionStore()?.setItem(ANDROID_APP_SESSION_KEY, "1");
		} catch {
			// The memory flag above still holds until the next reload.
		}
	}

	try {
		return (
			inAndroidAppMemory ||
			sessionStore()?.getItem(ANDROID_APP_SESSION_KEY) === "1"
		);
	} catch {
		return inAndroidAppMemory;
	}
}
