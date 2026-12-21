export const COURSE_SLUG = "voditelj-brodice";

export const AREA_SLUGS = [
	"karte-navigacija",
	"plovne-oznake",
	"svjetla-znakovi",
	"izbjegavanje-sudara",
	"meteorologija",
	"pomorstvo-manevriranje",
	"sigurnost-prva-pomoc",
	"propisi",
	"motoristika",
	"vhf-radio",
] as const;

export type AreaSlug = (typeof AREA_SLUGS)[number];

export const INTRO_LESSON = {
	slug: "kako-do-dozvole",
	area: "propisi",
} as const satisfies { slug: string; area: AreaSlug };

/** Category A is examined as one subject; B as these five (Pravilnik o brodicama i jahtama, Dodatak 6 and 7). */
export const A_SUBJECT_ID = "osnove-plovidbe";

/** The five category B subjects, in exam order. */
export const EXAM_SUBJECT_IDS = [
	"pomorska-plovidba",
	"motoristika",
	"pomorstvo-propisi-meteorologija",
	"manevriranje-sigurnost-prva-pomoc",
	"radiotelefonija",
] as const;

export const ALL_DECKS = "sve";
export const RECURRING_DECK = "redovito";
export const ORAL_DECK_IDS = [
	ALL_DECKS,
	RECURRING_DECK,
	...EXAM_SUBJECT_IDS,
] as const;

export type ExamSubjectId = (typeof EXAM_SUBJECT_IDS)[number];
export type ReadinessSubjectId = ExamSubjectId | typeof A_SUBJECT_ID;

export function isExamSubjectId(id: string): id is ExamSubjectId {
	return (EXAM_SUBJECT_IDS as readonly string[]).includes(id);
}

// Badge IDs are stored in learner records and must stay stable even if a subject changes.
export const SUBJECT_BADGES = {
	[A_SUBJECT_ID]: { id: "majstor-osnove-plovidbe", icon: "Ship" },
	"pomorska-plovidba": { id: "majstor-pomorska-plovidba", icon: "Navigation" },
	motoristika: { id: "majstor-motoristika", icon: "Wrench" },
	"pomorstvo-propisi-meteorologija": {
		id: "majstor-pomorstvo-propisi-meteorologija",
		icon: "CloudSun",
	},
	"manevriranje-sigurnost-prva-pomoc": {
		id: "majstor-manevriranje-sigurnost-prva-pomoc",
		icon: "LifeBuoy",
	},
	radiotelefonija: { id: "majstor-radiotelefonija", icon: "Radio" },
} as const satisfies Record<ReadinessSubjectId, { id: string; icon: string }>;
