/**
 * Single source of truth for the FACTS shown on the landing page; their wording is in src/messages/<locale>/landing.json.
 */

type Category = {
	code: "A" | "B";
	messageKey: "a" | "b";
	minAge: number;
};

export const categories: Category[] = [
	{ code: "A", messageKey: "a", minAge: 15 },
	{ code: "B", messageKey: "b", minAge: 16 },
];

type ProcedureStep = {
	n: number;
	id:
		| "category"
		| "study"
		| "office"
		| "date"
		| "documents"
		| "fee"
		| "exam"
		| "result";
	/** The step where Kormilo helps. Studying can start right away. */
	app?: boolean;
};

/**
 * Ordered steps to the licence. Studying is placed early on purpose: with
 * Kormilo you can start the moment you pick a category, while the paperwork
 * and the exam date are still ahead of you.
 */
export const procedure: ProcedureStep[] = [
	{ n: 1, id: "category" },
	{ n: 2, id: "study", app: true },
	{ n: 3, id: "office" },
	{ n: 4, id: "date" },
	{ n: 5, id: "documents" },
	{ n: 6, id: "fee" },
	{ n: 7, id: "exam" },
	{ n: 8, id: "result" },
];

type Harbour = {
	id:
		| "zagreb"
		| "pula"
		| "rijeka"
		| "senj"
		| "zadar"
		| "sibenik"
		| "split"
		| "ploce"
		| "dubrovnik";
	kind: "ministarstvo" | "kapetanija";
};

/** Where you can sit the exam. */
export const harbours: Harbour[] = [
	{ id: "zagreb", kind: "ministarstvo" },
	{ id: "pula", kind: "kapetanija" },
	{ id: "rijeka", kind: "kapetanija" },
	{ id: "senj", kind: "kapetanija" },
	{ id: "zadar", kind: "kapetanija" },
	{ id: "sibenik", kind: "kapetanija" },
	{ id: "split", kind: "kapetanija" },
	{ id: "ploce", kind: "kapetanija" },
	{ id: "dubrovnik", kind: "kapetanija" },
];

type CostItem =
	| { id: "examA" | "examB" | "examRtf"; amount: number }
	| { id: "course"; from: number; to: number };

/** Changeable costs in EUR, matching the lesson "Kako do dozvole" (lecture-0.ts). */
export const costs: CostItem[] = [
	{ id: "examA", amount: 23.23 },
	{ id: "examB", amount: 58.4 },
	{ id: "examRtf", amount: 19.24 },
	{ id: "course", from: 100, to: 350 },
];

type Pillar = {
	id: "ucenje" | "vjezbanje" | "ispit";
	messageKey: "learn" | "practice" | "exam";
};

/** The 3 app pillars. */
export const pillars: Pillar[] = [
	{ id: "ucenje", messageKey: "learn" },
	{ id: "vjezbanje", messageKey: "practice" },
	{ id: "ispit", messageKey: "exam" },
];

export const faqs = ["languages", "dates", "duration", "free"] as const;
