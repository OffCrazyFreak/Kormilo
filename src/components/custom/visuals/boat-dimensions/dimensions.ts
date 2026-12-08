export const DIMENSION_IDS = ["duljina", "sirina", "visina", "gaz"] as const;

export type DimensionId = (typeof DIMENSION_IDS)[number];

/** Names and what each measures are in `visuals.boat-dimensions.dimensions.<id>`. */
export const DIMENSIONS: Record<DimensionId, { color: string }> = {
	duljina: { color: "#0a63b0" },
	sirina: { color: "#14a05a" },
	visina: { color: "#e07a00" },
	gaz: { color: "#e0322b" },
};
