export interface ICurrentLeg {
	id: "ulaz" | "istok" | "zapad";
	d: string;
}

interface ICurrentStep {
	/** The label and text are in `visuals.adriatic-current.steps.<id>`. */
	id: "entry" | "east" | "west" | "loop";
	/** Leg to highlight; no leg means the whole loop. */
	leg?: ICurrentLeg["id"];
}

/** The loop runs counter-clockwise: north along the east coast, south along the Italian coast. */
export const CURRENT_LEGS: readonly ICurrentLeg[] = [
	{ id: "ulaz", d: "M306 336 L302 270" },
	{
		id: "istok",
		d: "M302 270 Q299 232 286 204 L209 137 L147 85 Q120 60 88 38",
	},
	{
		id: "zapad",
		d: "M88 38 Q55 30 49 64 L91 113 L156 173 L229 230 L280 287 L276 336",
	},
];

export const CURRENT_STEPS: readonly ICurrentStep[] = [
	{ id: "entry", leg: "ulaz" },
	{ id: "east", leg: "istok" },
	{ id: "west", leg: "zapad" },
	{ id: "loop" },
];
