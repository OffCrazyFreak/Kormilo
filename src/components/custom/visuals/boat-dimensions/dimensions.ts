export const DIMENSION_IDS = ["duljina", "sirina", "visina", "gaz"] as const;

export type DimensionId = (typeof DIMENSION_IDS)[number];

export interface IDimension {
	name: string;
	/** What it measures, as in the lesson. */
	meaning: string;
	color: string;
}

export const DIMENSIONS: Record<DimensionId, IDimension> = {
	duljina: {
		name: "Duljina",
		meaning:
			"Od krajnje pramčane do krajnje krmene točke trupa, bez kormila, kosnika i krmenih platformi.",
		color: "#0a63b0",
	},
	sirina: {
		name: "Širina",
		meaning: "Najveća udaljenost između bokova.",
		color: "#14a05a",
	},
	visina: {
		name: "Visina",
		meaning: "Od kobilice do palube ili ruba boka.",
		color: "#e07a00",
	},
	gaz: {
		name: "Gaz",
		meaning: "Od kobilice do vodene linije, koliko je brodica uronjena.",
		color: "#e0322b",
	},
};
