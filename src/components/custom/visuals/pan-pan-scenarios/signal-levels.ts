import {
	CALL_SCRIPTS,
	type CallId,
	DEFAULT_FIELDS,
} from "@/components/custom/visuals/vhf-radio-call/call-scripts";

/** The three levels of the ladder, most urgent first. */
export const SIGNAL_IDS = [
	"mayday",
	"pan-pan",
	"securite",
] as const satisfies readonly CallId[];

export type SignalId = (typeof SIGNAL_IDS)[number];

interface ISignalLevel {
	name: string;
	meaning: string;
	/** Where the call goes, from the lesson and the vhf-radio-call script. */
	channel: string;
	/** Same wording as the first step of the matching vhf-radio-call script. */
	opening: string;
	color: string;
}

const MEANINGS: Record<SignalId, string> = {
	mayday: "Pogibelj: neposredna životna opasnost",
	"pan-pan": "Žurnost: ozbiljan problem, ali bez neposredne opasnosti za život",
	securite: "Sigurnost: upozorenje drugima",
};

const CHANNELS: Record<SignalId, string> = {
	mayday: "Kanal 16, puna snaga (25 W), svim postajama.",
	"pan-pan": "Kanal 16, pa radni kanal kad se netko javi.",
	securite: "Najava na kanalu 16, obavijest na radnom kanalu.",
};

const COLORS: Record<SignalId, string> = {
	mayday: "#e0322b",
	"pan-pan": "#ffb43c",
	securite: "#2f6fe4",
};

function buildLevel(id: SignalId): ISignalLevel {
	const script = CALL_SCRIPTS[id];

	return {
		name: script.name,
		meaning: MEANINGS[id],
		channel: CHANNELS[id],
		opening: script.steps(DEFAULT_FIELDS[id])[0]?.line ?? "",
		color: COLORS[id],
	};
}

export const SIGNAL_LEVELS: Record<SignalId, ISignalLevel> = {
	mayday: buildLevel("mayday"),
	"pan-pan": buildLevel("pan-pan"),
	securite: buildLevel("securite"),
};
