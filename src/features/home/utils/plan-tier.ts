export type PlanTier = "far" | "soon" | "final";

const SOON_DAYS = 14;
const FINAL_DAYS = 7;

/** How close the exam is: more than two weeks, one to two weeks, or the last week. Null without an upcoming exam. */
export function planTier(
	daysLeft: number | null,
	passed: boolean,
): PlanTier | null {
	if (passed || daysLeft === null || daysLeft < 0) {
		return null;
	}

	if (daysLeft > SOON_DAYS) {
		return "far";
	}

	return daysLeft > FINAL_DAYS ? "soon" : "final";
}
