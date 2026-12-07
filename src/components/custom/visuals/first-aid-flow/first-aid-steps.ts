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

export const QUESTIONS: Partial<Record<FlowStep, string>> = {
	"check-response": "Reagira li osoba na glas i protresanje?",
	"check-breathing": "Diše li normalno?",
};

export interface IStepCard {
	title: string;
	lines: readonly string[];
	/** Numbered when the order matters. */
	numbered?: boolean;
}

export const CARDS: Record<FlowStep, IStepCard> = {
	"check-response": {
		title: "Provjeri osobu",
		lines: [
			"Provjeri je li mjesto sigurno.",
			"Glasno pozovi osobu i lagano je protresi za ramena.",
		],
	},
	responds: {
		title: "Osoba reagira",
		lines: [
			"Ovaj slijed vrijedi za osobu koja ne reagira.",
			"Ova osoba reagira, pa ti ne treba.",
		],
	},
	"check-breathing": {
		title: "Zovi pomoć i provjeri disanje",
		numbered: true,
		lines: [
			"Odmah zovi 112 (na moru 195) ili neka to učini netko drugi.",
			"Zabaci osobi glavu i podigni joj bradu.",
			"Najviše 10 sekundi gledaj, slušaj i osjećaj diše li normalno.",
		],
	},
	recovery: {
		title: "Bočni (stabilni) položaj",
		lines: [
			"Okreni je u bočni (stabilni) položaj i stalno je prati.",
			"Ako prestane normalno disati, odmah počni oživljavanje.",
		],
	},
	cpr: {
		title: "Oživljavanje odrasle osobe",
		numbered: true,
		lines: [
			"Ruke na sredinu prsa, laktovi ispruženi.",
			"30 pritisaka na prsa, brzo i snažno (oko 100 do 120 u minuti, 5 do 6 cm duboko).",
			"2 upuha usta na usta.",
			"Ponavljaj 30 : 2 dok ne stigne pomoć ili osoba ne prodiše.",
		],
	},
};

export const DROWNING_FIRST =
	"Osobi izvađenoj iz vode prvo daj 5 upuha, pa nastavi 30 : 2.";

export const AED_NOTE =
	"Ako je blizu AED (automatski vanjski defibrilator), uključi ga i slijedi glasovne upute.";
