import isInAndroidApp from "@/lib/pwa/android-app";

// The Play listing; ratings there come from people who installed the app, testers included.
export const PLAY_LISTING_URL =
	"https://play.google.com/store/apps/details?id=eu.kormilo.app";

const ASKED_KEY = "kormilo:play-rating-asked";

/** Rating makes sense only inside the Play app, where the learner can actually leave one. */
export function canRateOnPlay(): boolean {
	return isInAndroidApp();
}

/** The one-time card after a passed mock exam shows once per device, whatever the answer. */
export function playRatingAsked(): boolean {
	try {
		return window.localStorage.getItem(ASKED_KEY) !== null;
	} catch {
		return true;
	}
}

export function markPlayRatingAsked() {
	try {
		window.localStorage.setItem(ASKED_KEY, String(Date.now()));
	} catch {
		// Without storage the card may come back next visit, which is harmless.
	}
}
