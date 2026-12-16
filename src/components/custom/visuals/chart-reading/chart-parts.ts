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
] as const;

export type Seabed = (typeof SEABED)[number];

/** The soundings on the sample chart; in the seabed view each carries the letter of the bottom. */
export const SOUNDINGS = [
	{ depth: 6, bottom: "grass", x: 224, y: 93 },
	{ depth: 11, bottom: "stone", x: 357, y: 103 },
	{ depth: 9, bottom: "shells", x: 286, y: 229 },
	{ depth: 18, bottom: "sand", x: 399, y: 253 },
	{ depth: 27, bottom: "mud", x: 552, y: 199 },
	{ depth: 35, bottom: "gravel", x: 245, y: 354 },
	{ depth: 24, bottom: "coral", x: 451, y: 316 },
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
