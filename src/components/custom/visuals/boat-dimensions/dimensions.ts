export const DIMENSION_IDS = ["duljina", "sirina", "visina", "gaz"] as const;

export type DimensionId = (typeof DIMENSION_IDS)[number];
