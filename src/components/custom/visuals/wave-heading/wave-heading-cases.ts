export const WAVE_HEADING_IDS = ["bow", "beam", "stern"] as const;

export type WaveHeadingId = (typeof WAVE_HEADING_IDS)[number];

interface IWaveHeadingCase {
	/** Degrees clockwise from the direction the waves come from. */
	heading: number;
}

/** Texts follow the lesson "Plovidba po valovima i nevremenu", block "Kako prema valu?". */
export const WAVE_HEADING_CASES: Record<WaveHeadingId, IWaveHeadingCase> = {
	bow: {
		heading: 25,
	},
	beam: {
		heading: 90,
	},
	stern: {
		heading: 180,
	},
};

export const WAVE_HALF_ANGLE = 30;
