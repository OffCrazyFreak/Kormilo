export const STEP_IDS = [
	"karta",
	"prilaz",
	"spusti",
	"popustaj",
	"krmom",
	"provjeri",
] as const;

export type StepId = (typeof STEP_IDS)[number];

/** How far the bow sits from the anchor, as a share of the final distance, in each step. */
export function bowShare(step: StepId | undefined): number {
	switch (step) {
		case "karta":
			return 1.25;
		case "prilaz":
			return 0.35;
		case "spusti":
			return 0;
		case "popustaj":
			return 0.6;
		default:
			return 1;
	}
}

export function anchorDown(step: StepId | undefined): boolean {
	return step !== "karta" && step !== "prilaz";
}
