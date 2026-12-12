export type PlanTier = "far" | "soon" | "final";

/** The tiers from the closest: the last week, then the two weeks before it, else more than two weeks. */
const NEAR_TIERS: { upToDays: number; tier: PlanTier }[] = [
	{ upToDays: 7, tier: "final" },
	{ upToDays: 14, tier: "soon" },
];

/** True from today until the exam day, and false once the exam is passed or its date is past. */
export function hasUpcomingExam(
	daysLeft: number | null,
	passed: boolean,
): daysLeft is number {
	return !passed && daysLeft !== null && daysLeft >= 0;
}

/** How close the exam is. Null without an upcoming exam. */
export function planTier(
	daysLeft: number | null,
	passed: boolean,
): PlanTier | null {
	if (!hasUpcomingExam(daysLeft, passed)) {
		return null;
	}

	return NEAR_TIERS.find((near) => daysLeft <= near.upToDays)?.tier ?? "far";
}
