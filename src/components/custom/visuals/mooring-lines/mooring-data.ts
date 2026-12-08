import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

export type MooringMode = "side" | "four-buoy" | "four-anchor";

export const MOORING_MODES = ["side", "four-buoy", "four-anchor"] as const;

export const LINE_COLORS = {
	bow: "#d98200",
	stern: PALETTE.ocean,
	spring: SIGNAL.green,
	mooring: PALETTE.navy,
} as const;

interface IMooringLegendItem {
	/** Message key in `visuals.mooring-lines.legend`. */
	id: "bowLine" | "sternLine" | "spring" | "stern" | "bowBuoy" | "bowAnchor";
	color: string;
}

/** Wording from the lesson table "Konopi za vez bokom" and the lesson text on the four-mooring. */
const SIDE_LEGEND: readonly IMooringLegendItem[] = [
	{ id: "bowLine", color: LINE_COLORS.bow },
	{ id: "sternLine", color: LINE_COLORS.stern },
	{ id: "spring", color: LINE_COLORS.spring },
];

const FOUR_BUOY_LEGEND: readonly IMooringLegendItem[] = [
	{ id: "stern", color: LINE_COLORS.stern },
	{ id: "bowBuoy", color: LINE_COLORS.mooring },
];

const FOUR_ANCHOR_LEGEND: readonly IMooringLegendItem[] = [
	{ id: "stern", color: LINE_COLORS.stern },
	{ id: "bowAnchor", color: LINE_COLORS.mooring },
];

export const LEGENDS: Record<MooringMode, readonly IMooringLegendItem[]> = {
	side: SIDE_LEGEND,
	"four-buoy": FOUR_BUOY_LEGEND,
	"four-anchor": FOUR_ANCHOR_LEGEND,
};
