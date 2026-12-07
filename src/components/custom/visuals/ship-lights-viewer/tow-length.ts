export const TOW_LENGTHS = ["short", "long"] as const;

export type TowLength = (typeof TOW_LENGTHS)[number];

export const TOW_OPTIONS = [
	{ value: "short", label: "Tegalj do 200 m" },
	{ value: "long", label: "Tegalj dulji od 200 m" },
] as const;

/** COLREG rule 24: 200 m itself still counts as the short tow. */
export const TOW_DESCRIPTIONS: Record<TowLength, string> = {
	short: "Tegalj do 200 m (i točno 200 m): dva jarbolna svjetla u okomici.",
	long: "Tegalj dulji od 200 m: tri jarbolna svjetla u okomici.",
};

export const TOW_SPAN_LABELS: Record<TowLength, string> = {
	short: "tegalj do 200 m",
	long: "tegalj dulji od 200 m",
};
