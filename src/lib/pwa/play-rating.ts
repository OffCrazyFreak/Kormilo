import { PLAY_RATING_ASKED_KEY } from "@/lib/product/storage";
import isInAndroidApp from "@/lib/pwa/android-app";

// The Play listing; ratings there come from people who installed the app, testers included.
export { PLAY_LISTING_URL } from "@/lib/product/identity";

/** Rating makes sense only inside the Play app, where the learner can actually leave one. */
export function canRateOnPlay(): boolean {
	return isInAndroidApp();
}

/** The one-time card after a passed mock exam shows once per device, whatever the answer. */
export function playRatingAsked(): boolean {
	try {
		return window.localStorage.getItem(PLAY_RATING_ASKED_KEY) !== null;
	} catch {
		return true;
	}
}

export function markPlayRatingAsked() {
	try {
		window.localStorage.setItem(PLAY_RATING_ASKED_KEY, String(Date.now()));
	} catch {
		// Without storage the card may come back next visit, which is harmless.
	}
}
