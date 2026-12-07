import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

export type MooringMode = "side" | "four-buoy" | "four-anchor";

export const MOORING_MODES = ["side", "four-buoy", "four-anchor"] as const;

export const MODE_LABELS: Record<MooringMode, string> = {
	side: "Bokom uz obalu",
	"four-buoy": "Četverovez, plutača",
	"four-anchor": "Četverovez, sidro",
};

export const LINE_COLORS = {
	bow: "#d98200",
	stern: PALETTE.ocean,
	spring: SIGNAL.green,
	mooring: PALETTE.navy,
} as const;

export interface IMooringLegendItem {
	name: string;
	color: string;
	text: string;
}

/** Wording from the lesson table "Konopi za vez bokom" and the lesson text on the four-mooring. */
const SIDE_LEGEND: readonly IMooringLegendItem[] = [
	{ name: "Pramčani", color: LINE_COLORS.bow, text: "drži pramac uz obalu" },
	{ name: "Krmeni", color: LINE_COLORS.stern, text: "drži krmu uz obalu" },
	{
		name: "Špring",
		color: LINE_COLORS.spring,
		text: "sprječava da brodica klizi naprijed ili natrag uz obalu",
	},
];

const FOUR_BUOY_LEGEND: readonly IMooringLegendItem[] = [
	{ name: "Krma", color: LINE_COLORS.stern, text: "vezana za obalu" },
	{
		name: "Pramac",
		color: LINE_COLORS.mooring,
		text: "na plutači (mooringu)",
	},
];

const FOUR_ANCHOR_LEGEND: readonly IMooringLegendItem[] = [
	{ name: "Krma", color: LINE_COLORS.stern, text: "vezana za obalu" },
	{ name: "Pramac", color: LINE_COLORS.mooring, text: "na sidru" },
];

export const LEGENDS: Record<MooringMode, readonly IMooringLegendItem[]> = {
	side: SIDE_LEGEND,
	"four-buoy": FOUR_BUOY_LEGEND,
	"four-anchor": FOUR_ANCHOR_LEGEND,
};

export const MODE_NOTES: Record<MooringMode, string> = {
	side: "Brodica se veže bokom uz obalu ili uz drugo plovilo.",
	"four-buoy": "Tako stane više plovila uz istu obalu.",
	"four-anchor": "Tako stane više plovila uz istu obalu.",
};

export const MODE_DESCRIPTIONS: Record<MooringMode, string> = {
	side: "Brodica leži bokom uz obalu, vezana pramčanim, krmenim konopom i špringom.",
	"four-buoy":
		"Četverovez: brodica je krmom okrenuta obali i vezana za nju, a pramac drži plutača.",
	"four-anchor":
		"Četverovez: brodica je krmom okrenuta obali i vezana za nju, a pramac drži sidro.",
};
