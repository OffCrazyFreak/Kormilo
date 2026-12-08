export const WIND_IDS = [
	"tramontana",
	"bura",
	"levanat",
	"jugo",
	"ostro",
	"lebic",
	"ponente",
	"maestral",
] as const;

export type WindId = (typeof WIND_IDS)[number];

export const DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;

export type Direction = (typeof DIRECTIONS)[number];

type WindSign =
	| "cloudCap"
	| "dryAir"
	| "pressureRises"
	| "seaFalls"
	| "pressureFalls"
	| "haze"
	| "moreClouds"
	| "seaRises";

interface IWind {
	direction: Direction;
	/** Degrees the wind blows from. */
	from: number;
	alsoCalled?: "levanat" | "jugo" | "lebic" | "ponente";
	signs?: readonly WindSign[];
	advice?: "bura" | "jugo" | "maestral";
}

export const WINDS: Record<WindId, IWind> = {
	tramontana: { direction: "N", from: 0 },
	bura: {
		direction: "NE",
		from: 45,
		signs: ["cloudCap", "dryAir", "pressureRises", "seaFalls"],
		advice: "bura",
	},
	levanat: { direction: "E", from: 90, alsoCalled: "levanat" },
	jugo: {
		direction: "SE",
		from: 135,
		alsoCalled: "jugo",
		signs: ["pressureFalls", "haze", "moreClouds", "seaRises"],
		advice: "jugo",
	},
	ostro: { direction: "S", from: 180 },
	lebic: { direction: "SW", from: 225, alsoCalled: "lebic" },
	ponente: { direction: "W", from: 270, alsoCalled: "ponente" },
	maestral: { direction: "NW", from: 315, advice: "maestral" },
};

/** Hrvatska enciklopedija: the maestral starts at 8 to 9 h, peaks about 14 h and dies before sunset. */
export const MAESTRAL_START_HOUR = 9;

/** Relative strength of a typical summer maestral by hour, 0 to 1. */
export function maestralStrength(hour: number): number {
	if (hour <= MAESTRAL_START_HOUR || hour >= 19.5) {
		return 0;
	}

	return hour <= 14
		? (hour - MAESTRAL_START_HOUR) / (14 - MAESTRAL_START_HOUR)
		: (19.5 - hour) / 5.5;
}
