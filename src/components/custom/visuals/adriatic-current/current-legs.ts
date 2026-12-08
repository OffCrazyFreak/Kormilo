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

/** Same simplified Adriatic as the wind visual, drawn a little longer so the Otrantska vrata fit. */
export const SEA_PATH =
	"M20 30 L95 8 L170 48 L238 118 L300 196 L320 232 V340 H256 L262 300 L208 246 L140 188 L72 124 L30 76 z";

export const ISLANDS = [
	{ cx: 160, cy: 70, rx: 9, ry: 4, angle: 40 },
	{ cx: 190, cy: 104, rx: 12, ry: 4, angle: 40 },
	{ cx: 226, cy: 150, rx: 14, ry: 4, angle: 30 },
	{ cx: 258, cy: 186, rx: 10, ry: 3.5, angle: 35 },
] as const;

/** The loop runs counter-clockwise: north along the east coast, south along the Italian coast. */
export const CURRENT_LEGS: readonly ICurrentLeg[] = [
	{ id: "ulaz", d: "M306 336 L302 270" },
	{
		id: "istok",
		d: "M302 270 Q299 232 286 204 L230 130 L166 60 Q130 42 96 32",
	},
	{
		id: "zapad",
		d: "M96 32 Q56 28 44 66 L86 114 L154 178 L222 236 L276 290 L274 336",
	},
];

export const CURRENT_STEPS: readonly ICurrentStep[] = [
	{ id: "entry", leg: "ulaz" },
	{ id: "east", leg: "istok" },
	{ id: "west", leg: "zapad" },
	{ id: "loop" },
];
