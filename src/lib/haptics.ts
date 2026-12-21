import { IS_IOS_APP } from "@/lib/native/ios-app";
import { nativeAnswerHaptic } from "@/lib/native/native-features";
import { HAPTICS_STORAGE_KEY } from "@/lib/product/storage";

// Holds the choice for this tab when storage refuses the write.
let unsavedChoice: boolean | undefined;

const PATTERNS = {
	correct: 12,
	wrong: [18, 60, 18],
} satisfies Record<string, VibratePattern>;

/** Vibration works on Android browsers, the Play app and the iPhone app; iPhone browsers and desktops have none. */
export function canVibrate(): boolean {
	if (IS_IOS_APP) return true;

	// Desktop Chrome has vibrate() as a no-op, so a touch screen is required too.
	return (
		typeof navigator !== "undefined" &&
		typeof navigator.vibrate === "function" &&
		navigator.maxTouchPoints > 0
	);
}

/** On unless the learner switched it off on this device. */
export function hapticsEnabled(): boolean {
	if (unsavedChoice !== undefined) return unsavedChoice;

	try {
		return window.localStorage.getItem(HAPTICS_STORAGE_KEY) !== "off";
	} catch {
		return true;
	}
}

export function setHapticsEnabled(enabled: boolean) {
	try {
		window.localStorage.setItem(HAPTICS_STORAGE_KEY, enabled ? "on" : "off");
		unsavedChoice = undefined;
	} catch {
		unsavedChoice = enabled;
	}
}

/** A short tick for a right answer and a double buzz for a wrong one, felt only where the device can vibrate. */
export function answerHaptic(correct: boolean) {
	if (!canVibrate() || !hapticsEnabled()) return;

	if (IS_IOS_APP) {
		void nativeAnswerHaptic(correct).catch(() => undefined);

		return;
	}

	navigator.vibrate(correct ? PATTERNS.correct : PATTERNS.wrong);
}
