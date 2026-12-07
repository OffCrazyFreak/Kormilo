import type { RopeTone } from "@/components/custom/visuals/knot-steps/rope-path";

export const KNOT_IDS = [
	"pasnjak",
	"muski",
	"zastavni",
	"vrzni",
	"sidreni",
	"osmica",
] as const;

export type KnotId = (typeof KNOT_IDS)[number];

interface IRope {
	d: string;
	tone: RopeTone;
}

interface IKnotStep {
	caption: string;
	/** Drawn in order: later stretches cross over earlier ones. */
	ropes: IRope[];
}

interface IKnot {
	name: string;
	use: string;
	/** Something the rope is tied to, drawn under the rope. */
	prop?: "rail" | "ring";
	mnemonic?: string;
	steps: IKnotStep[];
}

function r(d: string, tone: RopeTone = "rope"): IRope {
	return { d, tone };
}

// Each knot is split into stretches so that every crossing shows the right strand on top.
const PASNJAK = {
	standingAndHole:
		"M134 6 C134 36 136 54 138 66 C140 82 130 98 112 98 C96 98 86 88 88 76 C90 66 98 58 112 58",
	holeTopAndEye:
		"M112 58 C128 58 138 70 146 86 C156 106 174 120 174 146 C174 174 150 192 120 192 C90 192 70 174 70 150",
	endStub: "M70 150 C70 140 72 132 76 126",
	endUp: "M70 150 C72 126 98 120 106 108 C110 100 110 92 108 84",
	endOut: "M108 84 C106 70 104 58 100 46 C96 30 110 20 124 22",
	collar: "M124 22 C136 22 146 24 152 30",
	collarStub: "M152 30 C160 38 160 46 156 52",
	endBack: "M152 30 C162 40 156 56 140 62 C128 66 118 72 116 84",
	endDown: "M116 84 C118 96 120 108 120 126",
};

const MUSKI = {
	leftIn: "M10 132 H92 C104 132 110 138 118 146",
	leftUp: "M118 146 C128 152 136 136 142 116 C148 96 156 70 170 46",
	rightIn: "M230 132 H148 C136 132 130 138 122 146",
	rightUp: "M122 146 C112 152 104 136 98 116 C92 96 84 70 70 46",
	leftArc: "M150 76 C182 76 182 124 150 124",
	leftLegs: "M10 124 H150 M150 76 H60",
	rightArc:
		"M110 90 C96 90 92 62 76 62 C56 62 56 138 76 138 C92 138 96 110 110 110",
	rightLegs: "M230 110 H110 M110 90 H180",
};

// The same shape as the bowline: the thin rope's loop takes the place of the bowline's small loop.
const ZASTAVNI = {
	bight:
		"M92 190 C94 160 104 140 104 120 C104 108 104 96 104 84 C104 70 104 58 106 46 C108 30 120 22 134 22 C150 22 162 24 168 34 C176 48 168 64 150 68 C138 72 130 78 128 90 C128 110 130 140 132 190",
	leftLegLow: "M92 190 C94 160 104 140 104 120 C104 108 104 96 104 84",
	leftLegHigh: "M104 84 C104 70 104 58 106 46 C108 30 120 22 134 22",
	top: "M134 22 C150 22 162 24 168 34",
	rightLegHigh: "M168 34 C176 48 168 64 150 68 C138 72 130 78 128 90",
	rightLegLow: "M128 90 C128 110 130 140 132 190",
	thinStanding:
		"M150 6 C150 40 152 60 154 74 C156 96 140 112 116 112 C94 112 80 100 82 84 C84 70 96 62 112 62",
	thinEnd: "M112 62 C132 62 148 70 160 90 C166 100 174 108 184 112",
};

const VRZNI = {
	standing: "M228 188 H124 C112 188 110 178 110 166 V80",
	firstFront: "M110 78 L118 50",
	firstHanging: "M134 78 C134 100 150 112 170 112",
	firstUnder: "M134 78 C134 96 126 96 126 80",
	secondFront: "M126 78 L90 50",
	endHanging: "M78 78 C76 100 64 112 48 116",
	endUnder: "M78 78 C78 96 94 96 94 80",
	endUp: "M94 80 L98 50 V34",
};

const SIDRENI = {
	standing: "M104 196 V110",
	firstTurn: "M104 110 C104 90 106 78 106 54 C106 46 114 44 114 52",
	secondTurn: "M114 72 C114 86 122 88 122 74 V54 C122 46 130 44 130 52",
	end: "M130 72 C130 84 136 92 146 96",
	firstHitchOver: "M146 96 C150 120 120 132 100 130 C88 129 82 118 84 108",
	firstHitchUnder: "M84 108 C86 96 110 86 140 82",
	secondHitchOver: "M140 82 C168 92 170 150 140 160 C124 166 104 160 92 166",
	secondHitchUnder: "M92 166 C80 172 88 186 104 184 C120 182 126 166 134 156",
};

const OSMICA = {
	standing: "M14 130 H100",
	loop: "M100 130 C140 130 160 105 150 80 C142 58 108 58 100 78",
	crossOver: "M100 78 C94 96 110 118 120 140",
	aroundBack: "M120 140 C126 160 100 172 84 160 C70 150 72 128 80 118",
	intoLoop: "M80 118 C88 106 100 100 116 100",
	outOfLoop: "M116 100 C134 100 144 122 150 160 C152 172 160 184 176 186",
};

export const KNOTS: Record<KnotId, IKnot> = {
	pasnjak: {
		name: "Pašnjak",
		use: "Čvrsta omča na kraju konopa koja se ne steže; za vez na bitvu ili spašavanje osobe.",
		mnemonic: "Zec izađe iz rupe, obiđe drvo i vrati se u rupu.",
		steps: [
			{
				caption:
					"Na stojećem dijelu napravi malu petlju (rupu), tako da dio prema slobodnom kraju leži preko stojećeg dijela.",
				ropes: [
					r(PASNJAK.standingAndHole),
					r(PASNJAK.holeTopAndEye),
					r(PASNJAK.endStub, "active"),
				],
			},
			{
				caption: "Slobodni kraj provuci kroz rupu odozdo prema gore.",
				ropes: [
					r(PASNJAK.endUp, "active"),
					r(PASNJAK.standingAndHole),
					r(PASNJAK.holeTopAndEye),
					r(PASNJAK.endOut, "active"),
				],
			},
			{
				caption: "Kraj provuci iza stojećeg dijela.",
				ropes: [
					r(PASNJAK.collar, "active"),
					r(PASNJAK.endUp),
					r(PASNJAK.standingAndHole),
					r(PASNJAK.holeTopAndEye),
					r(PASNJAK.endOut),
					r(PASNJAK.collarStub, "active"),
				],
			},
			{
				caption:
					"Vrati kraj kroz istu rupu prema dolje, uz dio s kojim je izašao, i zategni.",
				ropes: [
					r(PASNJAK.collar),
					r(PASNJAK.endDown, "active"),
					r(PASNJAK.endUp),
					r(PASNJAK.standingAndHole),
					r(PASNJAK.holeTopAndEye),
					r(PASNJAK.endOut),
					r(PASNJAK.endBack, "active"),
				],
			},
		],
	},
	muski: {
		name: "Muški uzao",
		use: "Spaja dva konopa iste debljine.",
		mnemonic: "Lijevi preko desnog, pa desni preko lijevog.",
		steps: [
			{
				caption:
					"Lijevi kraj stavi preko desnog, omotaj ga oko njega i izvuci gore. To je prvi polu-uzao.",
				ropes: [
					r(MUSKI.rightIn, "second"),
					r(MUSKI.leftIn),
					r(MUSKI.rightUp, "second"),
					r(MUSKI.leftUp),
				],
			},
			{
				caption:
					"Sada desni kraj stavi preko lijevog i opet ga omotaj. Dobiješ dvije petlje koje se drže jedna za drugu.",
				ropes: [
					r(MUSKI.leftArc),
					r(MUSKI.rightArc, "second"),
					r(MUSKI.rightLegs, "second"),
					r(MUSKI.leftLegs),
				],
			},
			{
				caption:
					"Zategni. Kraj i stojeći dio svakog konopa izlaze zajedno, s iste strane. Ako ne izlaze, dobio si ženski uzao koji popušta.",
				ropes: [
					r("M144 82 C164 82 164 118 144 118"),
					r(
						"M112 92 C104 92 100 74 90 74 C78 74 78 126 90 126 C100 126 104 108 112 108",
						"second",
					),
					r("M230 108 H112 M112 92 H170", "second"),
					r("M10 118 H144 M144 82 H70"),
				],
			},
		],
	},
	zastavni: {
		name: "Zastavni uzao",
		use: "Spaja dva konopa različite debljine, ili konop s omčom zastave.",
		steps: [
			{
				caption: "Na debljem konopu napravi zavoj u obliku slova U.",
				ropes: [r(ZASTAVNI.bight, "second")],
			},
			{
				caption:
					"Tanji konop provuci kroz zavoj, pa ga vodi iza oba kraka zavoja.",
				ropes: [
					r(ZASTAVNI.leftLegHigh, "second"),
					r(ZASTAVNI.rightLegHigh, "second"),
					r(ZASTAVNI.thinStanding, "active"),
					r(ZASTAVNI.leftLegLow, "second"),
					r(ZASTAVNI.rightLegLow, "second"),
					r(ZASTAVNI.top, "second"),
				],
			},
			{
				caption:
					"Kraj provuci preko oba kraka, a ispod samog sebe, i zategni. Oba kratka kraja ostaju s iste strane.",
				ropes: [
					r(ZASTAVNI.leftLegHigh, "second"),
					r(ZASTAVNI.rightLegHigh, "second"),
					r(ZASTAVNI.thinEnd, "active"),
					r(ZASTAVNI.thinStanding),
					r(ZASTAVNI.leftLegLow, "second"),
					r(ZASTAVNI.rightLegLow, "second"),
					r(ZASTAVNI.top, "second"),
				],
			},
		],
	},
	vrzni: {
		name: "Vrzni uzao",
		use: "Brzi vez za stup, ogradu ili bitvu; vješanje bokobrana.",
		prop: "rail",
		steps: [
			{
				caption: "Konop prebaci preko šipke i obavij je jednom.",
				ropes: [
					r(VRZNI.standing),
					r(VRZNI.firstFront),
					r(VRZNI.firstHanging, "active"),
				],
			},
			{
				caption:
					"Kraj prebaci koso preko prvog zavoja i obavij šipku još jednom, malo dalje.",
				ropes: [
					r(VRZNI.standing),
					r(VRZNI.firstFront),
					r(VRZNI.firstUnder, "active"),
					r(VRZNI.endHanging, "active"),
					r(VRZNI.secondFront, "active"),
				],
			},
			{
				caption:
					"Kraj provuci ispod kosog zavoja i zategni. Krajevi izlaze na suprotne strane. Za duži vez dodaj još jedan polu-uzao.",
				ropes: [
					r(VRZNI.standing),
					r(VRZNI.firstFront),
					r(VRZNI.firstUnder),
					r(VRZNI.endUnder, "active"),
					r(VRZNI.endUp, "active"),
					r(VRZNI.secondFront),
				],
			},
		],
	},
	sidreni: {
		name: "Sidreni uzao",
		use: "Vezanje konopa za kolut (oko) sidra.",
		prop: "ring",
		steps: [
			{
				caption:
					"Provuci kraj dvaput kroz kolut sidra, tako da oko koluta budu dva zavoja. Drugi zavoj ostavi malo labav.",
				ropes: [
					r(SIDRENI.standing),
					r(SIDRENI.firstTurn, "active"),
					r(SIDRENI.secondTurn, "active"),
					r(SIDRENI.end, "active"),
				],
			},
			{
				caption:
					"Kraj prebaci preko stojećeg dijela i provuci ga ispod oba zavoja. To je prvi polu-uzao.",
				ropes: [
					r(SIDRENI.firstHitchUnder, "active"),
					r(SIDRENI.standing),
					r(SIDRENI.firstTurn),
					r(SIDRENI.secondTurn),
					r(SIDRENI.end),
					r(SIDRENI.firstHitchOver, "active"),
				],
			},
			{
				caption:
					"Kraj još jednom obiđi oko stojećeg dijela i provuci ga kroz petlju: drugi polu-uzao. Zategni i kraj podveži uz stojeći dio.",
				ropes: [
					r(SIDRENI.secondHitchUnder, "active"),
					r(SIDRENI.firstHitchUnder),
					r(SIDRENI.standing),
					r(SIDRENI.firstTurn),
					r(SIDRENI.secondTurn),
					r(SIDRENI.end),
					r(SIDRENI.firstHitchOver),
					r(SIDRENI.secondHitchOver, "active"),
				],
			},
		],
	},
	osmica: {
		name: "Osmica",
		use: "Zadebljanje na kraju da konop ne isklizne kroz koloturnik ili rupu.",
		steps: [
			{
				caption:
					"Na kraju konopa napravi petlju: slobodni kraj prebaci preko stojećeg dijela.",
				ropes: [
					r(OSMICA.standing),
					r(OSMICA.loop),
					r(OSMICA.crossOver, "active"),
				],
			},
			{
				caption: "Kraj provuci ispod stojećeg dijela i vrati ga gore.",
				ropes: [
					r(OSMICA.aroundBack, "active"),
					r(OSMICA.standing),
					r(OSMICA.loop),
					r(OSMICA.crossOver),
				],
			},
			{
				caption:
					"Kraj provuci kroz petlju odozgo i zategni. Uzao izgleda kao broj 8.",
				ropes: [
					r(OSMICA.aroundBack),
					r(OSMICA.outOfLoop, "active"),
					r(OSMICA.standing),
					r(OSMICA.loop),
					r(OSMICA.crossOver),
					r(OSMICA.intoLoop, "active"),
				],
			},
		],
	},
};
