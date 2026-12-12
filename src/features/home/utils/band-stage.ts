export type BandStage = "passed" | "past" | "upcoming" | "undated";

/** Where the learner is with the exam: passed, date gone by, date ahead, or no date yet. */
export function bandStage(daysLeft: number | null, passed: boolean): BandStage {
	if (passed) {
		return "passed";
	}

	if (daysLeft === null) {
		return "undated";
	}

	return daysLeft < 0 ? "past" : "upcoming";
}
