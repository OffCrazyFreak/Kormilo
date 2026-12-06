export const CHART_PARTS = [
	"land",
	"shallow",
	"deep",
	"reef",
	"sounding",
	"height",
] as const;

export type ChartPart = (typeof CHART_PARTS)[number];

export const PART_INFO: Record<ChartPart, { label: string; meaning: string }> =
	{
		land: { label: "Žuto područje", meaning: "Kopno." },
		shallow: {
			label: "Plavo more",
			meaning:
				"Plića voda. Točkasta crta na vanjskom rubu je izobata, crta jednake dubine.",
		},
		deep: {
			label: "Bijelo more",
			meaning: "Dublja voda, sigurna za plovidbu.",
		},
		reef: {
			label: "Plavo s točkastim rubom i križićem",
			meaning: "Dubina manja od 2 m: oprez, ovdje se brodica može nasukati.",
		},
		sounding: {
			label: "Broj u moru",
			meaning:
				"Dubina u metrima. Slovo uz broj kaže od čega je dno (M mulj, P pijesak).",
		},
		height: {
			label: "Broj na kopnu",
			meaning: "Visina iznad mora u metrima.",
		},
	};

export const SEABED = [
	{ letter: "M", name: "mulj" },
	{ letter: "P", name: "pijesak" },
	{ letter: "Š", name: "šljunak" },
	{ letter: "K", name: "kamen" },
	{ letter: "Šk", name: "školjke" },
	{ letter: "Kor", name: "koralji" },
	{ letter: "T", name: "trava" },
	{ letter: "Hr", name: "hrid" },
] as const;

export type SeabedLetter = (typeof SEABED)[number]["letter"];
