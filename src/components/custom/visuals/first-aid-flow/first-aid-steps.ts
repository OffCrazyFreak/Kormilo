/** Answers given so far: the first is "reagira li", the second (only after "ne") is "diše li normalno". */
export type Answers = readonly boolean[];

export type FlowStep =
	| "check-response"
	| "responds"
	| "check-breathing"
	| "recovery"
	| "cpr";

export function stepFor(answers: Answers): FlowStep {
	if (answers[0] === undefined) {
		return "check-response";
	}

	if (answers[0]) {
		return "responds";
	}

	if (answers[1] === undefined) {
		return "check-breathing";
	}

	return answers[1] ? "recovery" : "cpr";
}

export const QUESTIONS: Partial<
	Record<FlowStep, "questions.check-response" | "questions.check-breathing">
> = {
	"check-response": "questions.check-response",
	"check-breathing": "questions.check-breathing",
};

interface IStepCard {
	/** Message keys in `visuals.first-aid-flow`; the title is `cards.<step>.title`. */
	lines: readonly CardLine[];
	/** Numbered when the order matters. */
	numbered?: boolean;
}

type CardLine =
	| `cards.check-response.${"safety" | "shout"}`
	| `cards.responds.${"scope" | "notNeeded"}`
	| `cards.check-breathing.${"call" | "airway" | "look"}`
	| `cards.recovery.${"turn" | "monitor"}`
	| `cards.cpr.${"hands" | "compressions" | "breaths" | "repeat"}`;

export const CARDS: Record<FlowStep, IStepCard> = {
	"check-response": {
		lines: ["cards.check-response.safety", "cards.check-response.shout"],
	},
	responds: {
		lines: ["cards.responds.scope", "cards.responds.notNeeded"],
	},
	"check-breathing": {
		numbered: true,
		lines: [
			"cards.check-breathing.call",
			"cards.check-breathing.airway",
			"cards.check-breathing.look",
		],
	},
	recovery: {
		lines: ["cards.recovery.turn", "cards.recovery.monitor"],
	},
	cpr: {
		numbered: true,
		lines: [
			"cards.cpr.hands",
			"cards.cpr.compressions",
			"cards.cpr.breaths",
			"cards.cpr.repeat",
		],
	},
};
