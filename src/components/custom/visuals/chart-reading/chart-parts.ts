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

export const DEPTH_MARKS = (
	[
		[282, 90, 10],
		[378, 211, 10],
		[322, 277, 15],
		[180, 295, 8],
		[114, 338, 10],
		[79, 372, 16],
		[132, 395, 26],
		[233, 310, 19],
		[285, 388, 32],
		[352, 341, 29],
		[416, 376, 10],
		[474, 365, 7],
		[530, 321, 10],
		[560, 263, 14],
		[631, 260, 10],
		[649, 229, 19],
		[485, 259, 25],
		[438, 208, 16],
		[459, 155, 13],
		[498, 49, 12],
		[390, 54, 15],
		[335, 77, 12],
		[434, 125, 5],
		[613, 179, 24],
		[664, 71, 29],
		[524, 153, 22],
		[305, 140, 8],
		[256, 145, 4],
		[214, 154, 3],
		[156, 177, 3],
		[188, 379, 32],
		[366, 387, 19],
		[44, 364, 6],
		[490, 304, 16],
		[609, 281, 8],
	] as const
).map(([x, y, depth], index) => ({
	x: x + 6,
	y: y - 4,
	depth,
	decimal: depth < 10 ? (index % 8) + 1 : 0,
}));
