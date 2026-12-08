export const CHART_PARTS = [
	"land",
	"shallow",
	"deep",
	"reef",
	"sounding",
	"height",
] as const;

export type ChartPart = (typeof CHART_PARTS)[number];

/** Bottom types of the seabed; each one's chart letter, name and look are in `visuals.chart-reading.seabed.<id>`. */
export const SEABED = [
	"mud",
	"sand",
	"gravel",
	"stone",
	"shells",
	"coral",
	"grass",
	"reef",
] as const;

export type Seabed = (typeof SEABED)[number];

/** The soundings on the sample chart; in the seabed view each carries the letter of the bottom. */
export const SOUNDINGS = [
	{ depth: 6, bottom: "grass", x: 140, y: 46 },
	{ depth: 3, bottom: "reef", x: 128, y: 112 },
	{ depth: 11, bottom: "stone", x: 136, y: 84 },
	{ depth: 9, bottom: "shells", x: 98, y: 172 },
	{ depth: 18, bottom: "sand", x: 216, y: 66 },
	{ depth: 27, bottom: "mud", x: 262, y: 114 },
	{ depth: 35, bottom: "gravel", x: 204, y: 156 },
	{ depth: 24, bottom: "coral", x: 258, y: 40 },
] as const satisfies readonly {
	depth: number;
	bottom: Seabed;
	x: number;
	y: number;
}[];

export const SYMBOL_PARTS = [
	"cable",
	"pipeline",
	"prohibited",
	"anchorage",
	"dangerous",
	"board",
] as const;

export type SymbolPart = (typeof SYMBOL_PARTS)[number];
