export type SignalMark = "long" | "short";
export type PassSide = "starboard" | "port";
export type AheadAnswer = "agree" | "refuse";

export const PASS_SIDES = ["starboard", "port"] as const;
export const AHEAD_ANSWERS = ["agree", "refuse"] as const;

export interface IAskSignal {
	buttonLabel: string;
	marks: readonly SignalMark[];
	meaning: string;
}

/** The overtaking signals of the lesson block "Plovilo straga pita, plovilo ispred odgovara". */
export const ASK_SIGNALS: Record<PassSide, IAskSignal> = {
	starboard: {
		buttonLabel: "2 duga i 1 kratak",
		marks: ["long", "long", "short"],
		meaning: "Želim proći s tvoje desne strane.",
	},
	port: {
		buttonLabel: "2 duga i 2 kratka",
		marks: ["long", "long", "short", "short"],
		meaning: "Želim proći s tvoje lijeve strane.",
	},
};

export interface IAheadAnswer {
	buttonLabel: string;
	marks: readonly SignalMark[];
	meaning: string;
}

export const AHEAD_REPLIES: Record<AheadAnswer, IAheadAnswer> = {
	agree: {
		buttonLabel: "Slaže se",
		marks: ["long", "short", "long", "short"],
		meaning: "Slažem se.",
	},
	refuse: {
		buttonLabel: "Ne odgovara",
		marks: [],
		meaning:
			"Bez odgovora ili s najmanje 5 kratkih: bez pristanka ne pretječeš.",
	},
};

export function describeMarks(marks: readonly SignalMark[]): string {
	if (marks.length === 0) {
		return "bez signala";
	}

	return marks.map((mark) => (mark === "long" ? "dugi" : "kratki")).join(", ");
}
