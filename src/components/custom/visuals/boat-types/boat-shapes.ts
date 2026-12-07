export const BOAT_TYPE_IDS = [
	"pasara",
	"gajeta",
	"guc",
	"leut",
	"batana",
] as const;

export type BoatTypeId = (typeof BOAT_TYPE_IDS)[number];

export interface IBoatType {
	name: string;
	/** How to recognise it, in the words of the lesson. */
	hint: string;
	/** Rough feel of the hull, so the reader can compare the types. */
	feel: string;
	/** Hull seen from the side, bow to the right, waterline at y = 72. */
	profile: string;
	/** Hull seen from above, bow to the right, centre line at y = 50. */
	plan: string;
	/** Extra strokes on the side view (windscreen, bow beak). */
	extra?: string;
}

export const BOAT_TYPES: Record<BoatTypeId, IBoatType> = {
	pasara: {
		name: "Pasara",
		hint: "Ravno odsječena krma (zrcalo) i šiljast pramac. Česta brodica za izlete.",
		feel: "Široka krma, oštar pramac.",
		profile: "M40 52 Q160 56 292 40 Q272 74 238 92 L52 92 Z",
		plan: "M36 22 L36 78 Q150 82 220 72 Q290 62 308 50 Q290 38 220 28 Q150 18 36 22 Z",
		extra: "M150 52 L172 34 L188 34 L192 52",
	},
	gajeta: {
		name: "Gajeta",
		hint: "Šiljast pramac i šiljasta krma. Široka i stabilna, ribarska.",
		feel: "Najšira, oba kraja šiljasta.",
		profile: "M30 42 Q165 72 300 42 Q278 80 250 94 L84 94 Q54 82 30 42 Z",
		plan: "M20 50 Q70 14 170 14 Q270 16 308 50 Q270 84 170 86 Q70 86 20 50 Z",
	},
	guc: {
		name: "Guc",
		hint: "Sličan gajeti, ali uži.",
		feel: "Uža od gajete, oba kraja šiljasta.",
		profile: "M30 52 Q165 72 300 52 Q282 82 256 92 L80 92 Q52 82 30 52 Z",
		plan: "M20 50 Q80 28 170 28 Q260 30 308 50 Q260 70 170 72 Q80 72 20 50 Z",
	},
	leut: {
		name: "Leut",
		hint: "Šiljast pramac i krma, a na pramcu je istaknut kljun (rilo).",
		feel: "Kao gajeta, ali s kljunom naprijed.",
		profile:
			"M36 50 Q160 66 268 50 L318 40 L276 64 Q262 82 244 92 L84 92 Q58 82 36 50 Z",
		plan: "M24 50 Q80 20 170 20 Q250 22 290 48 L316 50 L290 52 Q250 78 170 80 Q80 80 24 50 Z",
		extra: "M268 50 L318 40",
	},
	batana: {
		name: "Batana",
		hint: "Ravno dno i ravna krma. Mala ribarska brodica.",
		feel: "Uska, ravno dno, nisko uz vodu.",
		profile: "M40 62 Q170 68 292 54 Q282 80 266 92 L46 92 Z",
		plan: "M36 34 L36 66 Q150 72 230 64 Q282 58 306 50 Q282 42 230 36 Q150 28 36 34 Z",
	},
};
