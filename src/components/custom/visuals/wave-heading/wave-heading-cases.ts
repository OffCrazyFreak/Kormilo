export const WAVE_HEADING_IDS = ["bow", "beam", "stern"] as const;

export type WaveHeadingId = (typeof WAVE_HEADING_IDS)[number];

export interface IWaveHeadingCase {
	name: string;
	/** Degrees clockwise from the direction the waves come from. */
	heading: number;
	verdict?: { text: string; tone: "good" | "bad" };
	title: string;
	text: string;
}

/** Texts follow the lesson "Plovidba po valovima i nevremenu", block "Kako prema valu?". */
export const WAVE_HEADING_CASES: Record<WaveHeadingId, IWaveHeadingCase> = {
	bow: {
		name: "Val u pramac",
		heading: 20,
		verdict: { text: "Tako primaj val", tone: "good" },
		title: "Pramac prema valu, pod malim kutom",
		text: "Primaj val i vjetar u pramac, otprilike do 30 stupnjeva lijevo ili desno od pramca. Podesi brzinu tako da pramac ne udara silovito u svaki val.",
	},
	beam: {
		name: "Val u bok",
		heading: 90,
		verdict: { text: "Izbjegavaj", tone: "bad" },
		title: "Val u bok je najopasniji",
		text: "Bočni val najlakše nagne i prevrne malu brodicu.",
	},
	stern: {
		name: "Val u krmu",
		heading: 180,
		title: "Val dolazi u krmu",
		text: "Pazi da te ne zakrene bočno na val.",
	},
};

export const WAVE_HALF_ANGLE = 30;
