/** The ten steps of "Redoslijed na postaji" in the lesson's order; their texts are the lesson's wording, word for word. */
export const FUELLING_STEPS = [
	"moor",
	"engineOff",
	"disembark",
	"noFlame",
	"extinguisher",
	"closeOpenings",
	"static",
	"fill",
	"ventilate",
	"restart",
] as const;

/** A fixed shuffle (indexes into FUELLING_STEPS), so server and browser render the same order. */
export const SHUFFLED_ORDER: readonly number[] = [6, 2, 9, 0, 4, 8, 1, 5, 3, 7];

interface IBoardState {
	motor: "started" | "stopped" | "running";
	passengers: "aboard" | "ashore";
}

/** What is true on the boat once `placed` steps are done; step 2 stops the motor, 3 lands the passengers, 10 restores both. */
export function boardAfter(placed: number): IBoardState {
	const motor = placed >= 10 ? "started" : placed >= 2 ? "stopped" : "running";
	const passengers =
		placed >= 10 ? "aboard" : placed >= 3 ? "ashore" : "aboard";

	return { motor, passengers };
}
