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
	{ id: "ulaz", d: "M269 324 L267 285" },
	{
		id: "istok",
		d: "M267 285 L267 240 Q258 218 254 215 L222 195 L184 186 L146 170 L109 135 L83 100 L66 64",
	},
	{
		id: "zapad",
		d: "M66 64 Q54 55 51 90 L58 112 L90 141 L116 171 L148 195 L181 217 L206 241 L233 262 L255 291 L253 325",
	},
];

export const CURRENT_STEPS: readonly ICurrentStep[] = [
	{ id: "entry", leg: "ulaz" },
	{ id: "east", leg: "istok" },
	{ id: "west", leg: "zapad" },
	{ id: "loop" },
];
