export const SHAPES = [
	"ball",
	"cone-up",
	"cone-down",
	"diamond",
	"hourglass",
	"cylinder",
] as const;

export type Shape = (typeof SHAPES)[number];

export const STATES = [
	"anchored",
	"not-under-command",
	"aground",
	"restricted-manoeuvrability",
	"constrained-by-draught",
	"fishing",
	"motor-sailing",
	"towing",
] as const;

export type DayState = (typeof STATES)[number];

/** Shapes from top to bottom, hung in a vertical line; names and notes are in `visuals.day-shapes.states.<id>`. */
export const DAY_STATES: Record<DayState, { shapes: Shape[] }> = {
	anchored: { shapes: ["ball"] },
	"not-under-command": { shapes: ["ball", "ball"] },
	aground: { shapes: ["ball", "ball", "ball"] },
	"restricted-manoeuvrability": { shapes: ["ball", "diamond", "ball"] },
	"constrained-by-draught": { shapes: ["cylinder"] },
	fishing: { shapes: ["hourglass"] },
	"motor-sailing": { shapes: ["cone-down"] },
	towing: { shapes: ["diamond"] },
};

export function matchesState(
	stack: readonly Shape[],
	state: DayState,
): boolean {
	const target = DAY_STATES[state].shapes;

	return (
		stack.length === target.length &&
		stack.every((shape, index) => shape === target[index])
	);
}

/** Whether more shapes can still complete the state, so "not yet" is true. */
export function canStillMatch(
	stack: readonly Shape[],
	state: DayState,
): boolean {
	const target = DAY_STATES[state].shapes;

	return (
		stack.length < target.length &&
		stack.every((shape, index) => shape === target[index])
	);
}
