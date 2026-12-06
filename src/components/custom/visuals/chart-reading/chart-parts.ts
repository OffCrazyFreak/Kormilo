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
			label: "Točkasti krug s križićem",
			meaning:
				"Podvodna stijena nepoznate dubine, opasna za plovidbu. Zaobiđi je u širokom luku.",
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
	{
		letter: "M",
		name: "mulj",
		look: "Sitne meke čestice, dno je glatko i tamno.",
	},
	{ letter: "P", name: "pijesak", look: "Sitna zrnca, dno je svijetlo." },
	{ letter: "Š", name: "šljunak", look: "Sitno zaobljeno kamenje." },
	{ letter: "K", name: "kamen", look: "Veće stijene s oštrim bridovima." },
	{ letter: "Šk", name: "školjke", look: "Ljušture školjaka razasute po dnu." },
	{ letter: "Kor", name: "koralji", look: "Koralji rastu u granama iz dna." },
	{ letter: "T", name: "trava", look: "Morska trava raste uspravno s dna." },
	{ letter: "Hr", name: "hrid", look: "Stijena koja strši iz dna." },
] as const;

export type SeabedLetter = (typeof SEABED)[number]["letter"];

/** The soundings on the sample chart; in the seabed view each carries the letter of the bottom. */
export const SOUNDINGS = [
	{ depth: 6, letter: "T", x: 140, y: 46 },
	{ depth: 3, letter: "Hr", x: 128, y: 112 },
	{ depth: 11, letter: "K", x: 136, y: 84 },
	{ depth: 9, letter: "Šk", x: 98, y: 172 },
	{ depth: 18, letter: "P", x: 216, y: 66 },
	{ depth: 27, letter: "M", x: 262, y: 114 },
	{ depth: 35, letter: "Š", x: 204, y: 156 },
	{ depth: 24, letter: "Kor", x: 258, y: 40 },
] as const satisfies readonly {
	depth: number;
	letter: SeabedLetter;
	x: number;
	y: number;
}[];

export const SYMBOL_PARTS = [
	"cable",
	"pipeline",
	"prohibited",
	"anchorage",
	"dangerous",
	"board",
] as const;

export type SymbolPart = (typeof SYMBOL_PARTS)[number];

export const SYMBOL_INFO: Record<
	SymbolPart,
	{ label: string; meaning: string }
> = {
	cable: {
		label: "Vijugava crta",
		meaning:
			"Vijugava ljubičastocrvena (magenta) crta je podmorski kabel za struju ili telefon. Iznad njega se ne sidri.",
	},
	pipeline: {
		label: "Isprekidana crta s natpisom",
		meaning:
			"Isprekidana magenta crta s natpisom, na primjer Oil ili Gas, je podmorski cjevovod. Iznad njega se ne sidri.",
	},
	prohibited: {
		label: "Prekriženo sidro",
		meaning:
			"Prekriženo sidro u isprekidanom području znači da je sidrenje zabranjeno.",
	},
	anchorage: {
		label: "Crno sidro",
		meaning: "Crno uspravno sidro je sidrište, mjesto gdje se smije sidriti.",
	},
	dangerous: {
		label: "Sidro i plamen",
		meaning:
			"Sidro i znak plamena u isprekidanom okviru je sidrište za brodove koji prevoze opasne terete.",
	},
	board: {
		label: "Ploča na obali",
		meaning:
			"Bijela ploča s crnim sidrom okrenutim naopako stoji na obali na mjestu gdje podmorski kabel, cjevovod ili ispust ulazi u more. Znači: ovdje ne sidri.",
	},
};
