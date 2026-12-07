export const RULE_EXAMPLE_IDS = ["lesson", "question"] as const;
export type RuleExampleId = (typeof RULE_EXAMPLE_IDS)[number];

export interface IRuleExample {
	/** Clock time of the 45 degree reading, in minutes after midnight. */
	startMinutes: number;
	runMinutes: number;
	knots: number;
	/** The lesson's wording of the run as a fraction of an hour. */
	hourWords: string;
	hourFraction: string;
	distanceNm: number;
}

/** The two worked examples stay separate: the lesson block "Pravilo 45° i 90°" and question karte-navigacija-033. */
export const RULE_EXAMPLES: Record<RuleExampleId, IRuleExample> = {
	lesson: {
		startMinutes: 14 * 60,
		runMinutes: 20,
		knots: 9,
		hourWords: "trećinu sata",
		hourFraction: "1/3",
		distanceNm: 3,
	},
	question: {
		startMinutes: 10 * 60,
		runMinutes: 30,
		knots: 8,
		hourWords: "pola sata",
		hourFraction: "1/2",
		distanceNm: 4,
	},
};

/** Minutes of sailing shown before the 45 degree reading and after the beam reading. */
export const MINUTES_BEFORE = 10;
export const MINUTES_AFTER = 3;

export function formatClock(minutes: number): string {
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;

	return `${String(hours).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

/** Relative bearing from the bow, in degrees, of an object `offset` to starboard and `ahead` along a straight course. */
export function relativeBearing(ahead: number, offset: number): number {
	return (Math.atan2(offset, ahead) * 180) / Math.PI;
}
