type SignalElement = "short" | "long" | "bell" | "stroke";

export type SignalSet = "manoeuvre" | "fog" | "distress";

interface ISignalPattern {
	set: SignalSet;
	elements: SignalElement[];
	/** Morse-speed timing for SOS; prolonged blasts of 4 to 6 s would stretch it past recognition. */
	morse?: boolean;
	/** Seconds of silence between blasts when the rule sets one. */
	gap?: number;
}

const S: SignalElement = "short";
const L: SignalElement = "long";

export const PATTERNS = {
	short: { set: "manoeuvre", elements: [S] },
	"short-short": {
		set: "manoeuvre",
		elements: [S, S],
	},
	"short-short-short": {
		set: "manoeuvre",
		elements: [S, S, S],
	},
	"five-short": {
		set: "manoeuvre",
		elements: [S, S, S, S, S],
	},
	long: {
		set: "manoeuvre",
		elements: [L],
	},
	"long-long-short": {
		set: "manoeuvre",
		elements: [L, L, S],
	},
	"long-long-short-short": {
		set: "manoeuvre",
		elements: [L, L, S, S],
	},
	"long-short-long-short": {
		set: "manoeuvre",
		elements: [L, S, L, S],
	},
	"fog-power-making-way": {
		set: "fog",
		elements: [L],
	},
	"fog-power-stopped": {
		set: "fog",
		elements: [L, L],
		/** COLREG rule 35(b): two prolonged blasts about 2 s apart. */
		gap: 2,
	},
	"fog-long-short-short": {
		set: "fog",
		elements: [L, S, S],
	},
	"fog-towed": {
		set: "fog",
		elements: [L, S, S, S],
	},
	"fog-anchored": {
		set: "fog",
		elements: ["bell"],
	},
	"fog-aground": {
		set: "fog",
		elements: [
			"stroke",
			"stroke",
			"stroke",
			"bell",
			"stroke",
			"stroke",
			"stroke",
		],
	},
	sos: {
		set: "distress",
		elements: [S, S, S, L, L, L, S, S, S],
		morse: true,
	},
} as const satisfies Record<string, ISignalPattern>;

export type PatternId = keyof typeof PATTERNS;

export const PATTERN_IDS = Object.keys(PATTERNS) as PatternId[];

export interface IScheduledSound {
	element: SignalElement;
	/** Seconds from the start. */
	start: number;
	duration: number;
}

/** Short blast about 1 s and prolonged 4 to 6 s (COLREG rule 32); 5 s is the middle of that range. */
const TIMING = {
	normal: { short: 1, long: 5, gap: 1 },
	morse: { short: 0.4, long: 1.2, gap: 0.4 },
	bell: 5,
	stroke: 0.6,
	strokeGap: 0.5,
} as const;

/** Lays out a pattern on a timeline, which drives both the sound and the dot and dash display. */
export function scheduleSignal(id: PatternId): IScheduledSound[] {
	const pattern: ISignalPattern = PATTERNS[id];
	const timing = pattern.morse ? TIMING.morse : TIMING.normal;
	const sounds: IScheduledSound[] = [];
	let cursor = 0;

	for (const element of pattern.elements) {
		const duration =
			element === "bell"
				? TIMING.bell
				: element === "stroke"
					? TIMING.stroke
					: timing[element];

		sounds.push({ element, start: cursor, duration });
		cursor +=
			duration +
			(element === "stroke" ? TIMING.strokeGap : (pattern.gap ?? timing.gap));
	}

	return sounds;
}

export function signalLength(sounds: readonly IScheduledSound[]): number {
	const last = sounds.at(-1);

	return last ? last.start + last.duration : 0;
}
