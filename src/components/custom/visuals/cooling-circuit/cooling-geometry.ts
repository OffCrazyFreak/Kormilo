export const COOLING_MODES = ["direct", "indirect"] as const;
export type CoolingMode = (typeof COOLING_MODES)[number];

export const MODE_LABELS: Record<CoolingMode, string> = {
	direct: "Izravno",
	indirect: "Neizravno",
};

export const MODE_INFO: Record<
	CoolingMode,
	{ title: string; lines: string[] }
> = {
	direct: {
		title: "Vodeno izravno hlađenje",
		lines: [
			"Morska voda prolazi kroz motor i izlazi van.",
			"Jeftinije i češće.",
		],
	},
	indirect: {
		title: "Vodeno neizravno hlađenje",
		lines: [
			"Slatka voda kruži kroz motor, a nju u hladnjaku hladi morska voda.",
			"Motor je zaštićen od soli.",
		],
	},
};

export const VALVE_NOTE =
	"Morska voda ulazi kroz ventil morske vode na trupu. Prije paljenja ga otvori, a nakon gašenja ga je preporučljivo zatvoriti.";

export interface IArrowSpot {
	x: number;
	y: number;
	/** Degrees clockwise from up. */
	angle: number;
}

interface IPipe {
	path: string;
	arrows: IArrowSpot[];
}

/** Both circuits share the hull valve at x=290 and the outlet at x=338, so switching mode keeps them in place. */
export const SEA_PIPE: Record<CoolingMode, IPipe> = {
	direct: {
		path: "M290 232 V190 H55 V45 H338 V232",
		arrows: [
			{ x: 290, y: 208, angle: 0 },
			{ x: 170, y: 190, angle: 270 },
			{ x: 200, y: 45, angle: 90 },
			{ x: 338, y: 215, angle: 180 },
		],
	},
	indirect: {
		path: "M290 232 V45 H338 V232",
		arrows: [
			{ x: 290, y: 208, angle: 0 },
			{ x: 314, y: 45, angle: 90 },
			{ x: 338, y: 215, angle: 180 },
		],
	},
};

export const FRESH_PIPE: IPipe = {
	path: "M110 95 H255 V135 H110 Z",
	arrows: [
		{ x: 180, y: 95, angle: 90 },
		{ x: 180, y: 135, angle: 270 },
	],
};

export const ENGINE_BOX = { x: 30, y: 65, width: 110, height: 90 };
export const EXCHANGER_BOX = { x: 200, y: 65, width: 120, height: 90 };
