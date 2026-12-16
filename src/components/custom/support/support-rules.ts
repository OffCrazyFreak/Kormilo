import type { IProgressState } from "@/lib/progress/progress-schema";

// Leave both requests off until the shared creator page names Kormilo.
export const SUPPORT_URL: string = "";

const WEEK = 7 * 86_400_000;
const keys = {
	weekly: "support:weekly",
	passed: "support:passed",
	practice: "support:first-practice",
};

export function weeklySupportDue(progress: IProgressState, now: number) {
	const last = progress.dismissedNudges[keys.weekly];
	if (!SUPPORT_URL || progress.passedAt !== null || !navigator.onLine) {
		return false;
	}

	if (last !== undefined) {
		return now - last >= WEEK;
	}

	return hasEarlierActivity(progress, now - WEEK);
}

function hasEarlierActivity(progress: IProgressState, cutoff: number) {
	return (
		(progress.dismissedNudges[keys.practice] ?? Infinity) <= cutoff ||
		progress.attempts.some((attempt) => attempt.answeredAt <= cutoff) ||
		Object.values(progress.lessonsDone).some((time) => time <= cutoff) ||
		Object.values(progress.cardBoxes).some(
			(card) => card.reviewedAt !== undefined && card.reviewedAt <= cutoff,
		)
	);
}

export function canShowPassRequest(progress: IProgressState) {
	return (
		Boolean(SUPPORT_URL) && progress.dismissedNudges[keys.passed] === undefined
	);
}

export function recordSupportEvent(
	progress: IProgressState,
	event: keyof typeof keys,
	now: number,
): IProgressState {
	const key = keys[event];

	if (event === "practice" && progress.dismissedNudges[key] !== undefined) {
		return progress;
	}

	return {
		...progress,
		dismissedNudges: { ...progress.dismissedNudges, [key]: now },
	};
}
