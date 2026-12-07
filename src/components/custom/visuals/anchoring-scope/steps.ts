export const STEP_IDS = [
	"karta",
	"prilaz",
	"spusti",
	"popustaj",
	"krmom",
	"provjeri",
] as const;

export type StepId = (typeof STEP_IDS)[number];

interface IStep {
	label: string;
	text: string;
}

/** Lesson "Postupak sidrenja", steps 1 to 6 in order. */
export const STEPS: Record<StepId, IStep> = {
	karta: {
		label: "1 Karta",
		text: "Na karti provjeri dno, dubinu i zabrane (kabeli, cjevovodi).",
	},
	prilaz: {
		label: "2 Prilaz",
		text: "Polako priđi točki sidrenja uz vjetar ili struju, pramcem prema njima.",
	},
	spusti: {
		label: "3 Spusti",
		text: "Zaustavi brodicu i spusti sidro, nemoj ga bacati.",
	},
	popustaj: {
		label: "4 Popuštaj",
		text: "Pusti da te vjetar odgura unatrag i popuštaj lanac.",
	},
	krmom: {
		label: "5 Krmom",
		text: "Lagano zavozi krmom da se sidro ukopa.",
	},
	provjeri: {
		label: "6 Provjeri",
		text: "Zapamti dvije točke na obali i povremeno provjeri da se ne pomičeš.",
	},
};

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
