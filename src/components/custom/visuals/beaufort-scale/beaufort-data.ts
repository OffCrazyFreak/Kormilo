export const FORCES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

type SmallBoatAdvice = "calm" | "gentle" | "whitecaps" | "dangerous" | "storm";

/** General guidance for a small open boat, following the lesson: from about 4 Bf it gets wet and unstable. */
export function smallBoatAdvice(force: number): SmallBoatAdvice {
	if (force <= 2) {
		return "calm";
	}

	if (force === 3) {
		return "gentle";
	}

	if (force === 4) {
		return "whitecaps";
	}

	if (force <= 6) {
		return "dangerous";
	}

	return "storm";
}

// Illustrative scale shared by the water surface and the hull, not a wave-height forecast.
export function seaAmplitude(force: number) {
	return 0.008 + 0.022 * force + 0.005 * force * force;
}
