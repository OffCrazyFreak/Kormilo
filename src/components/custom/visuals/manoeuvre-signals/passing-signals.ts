export type SignalMark = "long" | "short";
export type PassSide = "starboard" | "port";
export type AheadAnswer = "agree" | "refuse";

export const PASS_SIDES = ["starboard", "port"] as const;
export const AHEAD_ANSWERS = ["agree", "refuse"] as const;

/** The overtaking signals of the lesson block "Plovilo straga pita, plovilo ispred odgovara". */
export const ASK_SIGNALS: Record<PassSide, readonly SignalMark[]> = {
	starboard: ["long", "long", "short"],
	port: ["long", "long", "short", "short"],
};

export const AHEAD_REPLIES: Record<AheadAnswer, readonly SignalMark[]> = {
	agree: ["long", "short", "long", "short"],
	refuse: [],
};
