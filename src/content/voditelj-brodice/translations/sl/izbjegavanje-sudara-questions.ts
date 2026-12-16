import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "izbjegavanje-sudara-001",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Kako najlažje prepoznaš nevarnost trčenja s plovilom, ki se približuje?",
		media: {
			visual: "collision-situations",
			props: {
				focus: "constant-bearing",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Smer, v kateri ga vidiš (azimut), se ne spreminja, plovilo pa je vse bližje",
				correct: true,
			},
			{
				id: "b",
				text: "Plovilo je večje od tvojega",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo se hitro premika proti tvoji krmi",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo ima prižgane bočne luči",
				correct: false,
			},
		],
		explanation:
			"Če plovilo ves čas vidiš v isti smeri in se razdalja manjša, vaju kurza vodita v isto točko. Takrat obstaja nevarnost trčenja.",
		ruleRef: "COLREG, pravilo 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-002",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Plovilo je na tvoji desni in kot, pod katerim ga vidiš glede na premec, se hitro manjša (premika se proti tvojemu premcu). Kaj to pomeni?",
		options: [
			{
				id: "a",
				text: "Šlo bo pred tvojim premcem",
				correct: true,
			},
			{
				id: "b",
				text: "Šlo bo za tvojo krmo",
				correct: false,
			},
			{
				id: "c",
				text: "Zagotovo bo prišlo do trčenja",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo stoji na mestu",
				correct: false,
			},
		],
		explanation:
			"Če se premčni kot hitro manjša, se drugo plovilo premika proti tvojemu premcu in bo šlo pred tabo. Če kot hitro raste, bo šlo za krmo. Če se ne spreminja, obstaja nevarnost trčenja.",
		ruleRef: "COLREG, pravilo 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-003",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Plovilo, ki se izogiba trčenju, mora narediti niz majhnih sprememb kurza, da ne zmede drugih.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Drugo plovilo majhnih sprememb ne opazi. Ukrepaj pravočasno in dovolj odločno, da je sprememba takoj vidna. Izogibaj se nizu majhnih sprememb.",
		ruleRef: "COLREG, pravilo 8",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-004",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt: "Kaj je varna hitrost?",
		options: [
			{
				id: "a",
				text: "Hitrost, pri kateri se lahko pravočasno izogneš trčenju in ustaviš na razdalji, primerni razmeram",
				correct: true,
			},
			{
				id: "b",
				text: "Vedno največ 5 vozlov",
				correct: false,
			},
			{
				id: "c",
				text: "Največja hitrost, ki jo zmore motor",
				correct: false,
			},
			{
				id: "d",
				text: "Hitrost, ki jo predpiše pristaniška kapitanija za ves Jadran",
				correct: false,
			},
		],
		explanation:
			"Varna hitrost je odvisna od vidljivosti, prometa, vetra, morja in tvojega plovila. Omogočati ti mora dovolj časa in prostora, da se izogneš trčenju.",
		ruleRef: "COLREG, pravilo 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-005",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "multi",
		prompt: "Od česa je odvisna varna hitrost? (Označi vse pravilne odgovore.)",
		options: [
			{
				id: "a",
				text: "Od vidljivosti",
				correct: true,
			},
			{
				id: "b",
				text: "Od gostote prometa",
				correct: true,
			},
			{
				id: "c",
				text: "Od barve trupa",
				correct: false,
			},
			{
				id: "d",
				text: "Od vetra, morja in tokov",
				correct: true,
			},
		],
		explanation:
			"Pri izbiri varne hitrosti upoštevaj vidljivost, promet, stanje vetra, morja in tokov ter kako hitro se lahko tvoje plovilo ustavi ali zavije.",
		ruleRef: "COLREG, pravilo 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-006",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Opazovanje pomeni zgolj gledanje okoli sebe. Poslušanje ni potrebno.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Opazuj z vidom, sluhom in drugimi razpoložljivimi sredstvi (na primer radarjem). V megli je sluh pogosto pomembnejši od vida.",
		ruleRef: "COLREG, pravilo 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-007",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt: "Ne veš zagotovo, ali obstaja nevarnost trčenja. Kako ravnaš?",
		options: [
			{
				id: "a",
				text: "Ravnaš, kot da nevarnost obstaja",
				correct: true,
			},
			{
				id: "b",
				text: "Počakaš, da se položaj razjasni",
				correct: false,
			},
			{
				id: "c",
				text: "Pospešiš, da čim prej prideš mimo",
				correct: false,
			},
			{
				id: "d",
				text: "Odločitev prepustiš drugemu plovilu",
				correct: false,
			},
		],
		explanation:
			"Pravila pravijo, da v dvomu ravnaš, kot da nevarnost obstaja. Bolje je zgodaj zaviti, tudi če ni treba, kot ukrepati prepozno.",
		ruleRef: "COLREG, pravilo 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-008",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Dve motorni plovili plujeta drugo proti drugemu, s premcema naravnost drugo proti drugemu. Kaj naredita?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "head-on",
			},
		},
		options: [
			{
				id: "a",
				text: "Obe spremenita kurz v desno",
				correct: true,
			},
			{
				id: "b",
				text: "Obe spremenita kurz v levo",
				correct: false,
			},
			{
				id: "c",
				text: "Manjše plovilo zavije, večje ohrani kurz",
				correct: false,
			},
			{
				id: "d",
				text: "Počasnejše plovilo se ustavi",
				correct: false,
			},
		],
		explanation:
			"Pri srečanju nobeno plovilo nima prednosti. Obe zavijeta desno in plujeta mimo drugo drugega z levima bokoma.",
		ruleRef: "COLREG, pravilo 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-009",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Ponoči naravnost pred sabo vidiš rdečo in zeleno bočno luč ter belo jamborno luč nad njima. Upravljaš motorno plovilo. Kaj narediš?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "bow",
			},
		},
		options: [
			{
				id: "a",
				text: "Pravočasno in odločno zaviješ desno",
				correct: true,
			},
			{
				id: "b",
				text: "Ohraniš kurz, ker imaš prednost",
				correct: false,
			},
			{
				id: "c",
				text: "Zaviješ levo",
				correct: false,
			},
			{
				id: "d",
				text: "Ugasneš luči, da te bolje vidi",
				correct: false,
			},
		],
		explanation:
			"Obe bočni luči in jamborna luč pomenijo, da ti plovilo pluje naproti. Gre za srečanje v nasprotnih kurzih, zato zaviješ desno.",
		ruleRef: "COLREG, pravilo 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-010",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt: "Kakšna mora biti sprememba kurza pri izogibanju trčenju?",
		options: [
			{
				id: "a",
				text: "Pravočasna in dovolj velika, da jo drugo plovilo takoj opazi",
				correct: true,
			},
			{
				id: "b",
				text: "Čim manjša, da ne izgubiš veliko časa",
				correct: false,
			},
			{
				id: "c",
				text: "V zadnjem trenutku, da drugo plovilo ne utegne ukrepati",
				correct: false,
			},
			{
				id: "d",
				text: "Postopna, ena stopinja na minuto",
				correct: false,
			},
		],
		explanation:
			"Drugo plovilo mora jasno videti, kaj počneš. Kurz spremeni zgodaj, odločno in z enim večjim zavojem.",
		ruleRef: "COLREG, pravilo 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-011",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "true-false",
		prompt:
			"Pri srečanju dveh motornih plovil lahko zaviješ levo, če ti je tako lažje.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Če eno plovilo zavije levo in drugo desno, si znova plujeta naproti. Zato obe zavijeta desno.",
		ruleRef: "COLREG, pravilo 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-012",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Kurza dveh motornih plovil se križata in obstaja nevarnost trčenja. Katero se umakne?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "crossing",
			},
		},
		options: [
			{
				id: "a",
				text: "Tisto, ki drugo plovilo vidi na svoji desni",
				correct: true,
			},
			{
				id: "b",
				text: "Tisto, ki drugo plovilo vidi na svoji levi",
				correct: false,
			},
			{
				id: "c",
				text: "Manjše plovilo",
				correct: false,
			},
			{
				id: "d",
				text: "Hitrejše plovilo",
				correct: false,
			},
		],
		explanation:
			"Umakne se plovilo, ki ima drugo na desni. Plovilo, ki ima drugo na levi, ohrani kurz in hitrost.",
		ruleRef: "COLREG, pravilo 15",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-013",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Upravljaš motorni čoln. Drugo motorno plovilo prihaja z leve in vajina kurza se križata. Kaj narediš?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "crossing",
				own: "stand-on",
			},
		},
		options: [
			{
				id: "a",
				text: "Ohraniš kurz in hitrost ter ga pozorno spremljaš",
				correct: true,
			},
			{
				id: "b",
				text: "Takoj zaviješ levo",
				correct: false,
			},
			{
				id: "c",
				text: "Takoj se ustaviš",
				correct: false,
			},
			{
				id: "d",
				text: "Pospešiš, da greš pred njim",
				correct: false,
			},
		],
		explanation:
			"Imaš prednost, zato ohrani isti kurz in hitrost, da je tvoje ravnanje predvidljivo. Spremljaj ga in po potrebi ukrepaj, če se ne umakne.",
		ruleRef: "COLREG, pravilo 17",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-014",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt: "Kako se najbolje umakneš plovilu, ki prihaja z desne?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "crossing",
				own: "give-way",
			},
		},
		options: [
			{
				id: "a",
				text: "Zaviješ desno in pluješ za njegovo krmo",
				correct: true,
			},
			{
				id: "b",
				text: "Pospešiš in pluješ pred njegovim premcem",
				correct: false,
			},
			{
				id: "c",
				text: "Zaviješ levo in plovili plujeta vzporedno",
				correct: false,
			},
			{
				id: "d",
				text: "Daš pet kratkih signalov in nadaljuješ",
				correct: false,
			},
		],
		explanation:
			"Plovilo, ki se umika, naj se izogne plovbi pred premcem drugega plovila. Najjasneje je zaviti desno in pluti za njegovo krmo ali upočasniti in ga spustiti naprej.",
		ruleRef: "COLREG, pravili 15 in 16",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-015",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Ponoči na desni vidiš rdečo bočno in jamborno luč, smer do njiju pa se ne spreminja. Tvoje plovilo in drugo plovilo sta motorni. Kdo se umakne?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "port",
			},
		},
		options: [
			{
				id: "a",
				text: "Ti",
				correct: true,
			},
			{
				id: "b",
				text: "Drugo plovilo",
				correct: false,
			},
			{
				id: "c",
				text: "Nihče, obe plovili ohranita kurz",
				correct: false,
			},
			{
				id: "d",
				text: "Obe plovili zavijeta levo",
				correct: false,
			},
		],
		explanation:
			"Vidiš njegovo rdečo (levo) luč, plovilo pa je na tvoji desni. Zato se umakneš ti. Zapomni si: če vidiš rdečo, se umakneš.",
		ruleRef: "COLREG, pravilo 15",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-016",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Imaš prednost, vendar plovilo, ki se mora umakniti, ne ukrepa in je vse bližje. Kaj narediš najprej?",
		options: [
			{
				id: "a",
				text: "Daš najmanj pet kratkih zvočnih signalov",
				correct: true,
			},
			{
				id: "b",
				text: "Zaviješ levo proti njemu",
				correct: false,
			},
			{
				id: "c",
				text: "Pospešiš in pluješ pred njegovim premcem",
				correct: false,
			},
			{
				id: "d",
				text: "Ne storiš ničesar, ker imaš prednost",
				correct: false,
			},
		],
		explanation:
			"S petimi kratkimi signali opozoriš, da dvomiš o njegovi nameri. Če še vedno ne ukrepa, lahko manevriraš tudi ti. Ko se drugo plovilo samo ne more več izogniti trčenju, moraš ukrepati.",
		ruleRef: "COLREG, pravili 17 in 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-017",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "multi",
		prompt:
			"Plovilo s prednostjo opazi, da se drugo plovilo ne umika. Kako mora ravnati? (Označi vse pravilne odgovore.)",
		options: [
			{
				id: "a",
				text: "Dati najmanj pet kratkih signalov",
				correct: true,
			},
			{
				id: "b",
				text: "Manevrirati, ko drugo plovilo samo ne more več preprečiti trčenja",
				correct: true,
			},
			{
				id: "c",
				text: "Zaviti levo proti plovilu, ki ga ima na levi strani",
				correct: false,
			},
			{
				id: "d",
				text: "Pospešiti in pluti pred njegovim premcem",
				correct: false,
			},
		],
		explanation:
			"Plovilo s prednostjo opozori drugo plovilo in se po potrebi tudi samo izogne trčenju. Proti plovilu na svoji levi ne sme zaviti levo, saj bi mu zaplulo naravnost na pot.",
		ruleRef: "COLREG, pravilo 17",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-018",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Kdaj velja, da prehitevaš drugo plovilo?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "overtaking",
			},
		},
		options: [
			{
				id: "a",
				text: "Ko se mu približuješ iz smeri več kot 22,5° za njegovo prečnico",
				correct: true,
			},
			{
				id: "b",
				text: "Ko pluješ hitreje od njega, iz katere koli smeri",
				correct: false,
			},
			{
				id: "c",
				text: "Ko se mu približuješ naravnost z boka",
				correct: false,
			},
			{
				id: "d",
				text: "Samo v ozkem kanalu",
				correct: false,
			},
		],
		explanation:
			"Prehitevaš, ko prihajaš iz sektorja njegove krmne luči, več kot 22,5° za prečnico. Ponoči takrat vidiš samo njegovo krmno luč.",
		ruleRef: "COLREG, pravilo 13",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-019",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Katero plovilo se pri prehitevanju umakne?",
		options: [
			{
				id: "a",
				text: "Plovilo, ki prehiteva",
				correct: true,
			},
			{
				id: "b",
				text: "Plovilo, ki ga drugo plovilo prehiteva",
				correct: false,
			},
			{
				id: "c",
				text: "Manjše plovilo",
				correct: false,
			},
			{
				id: "d",
				text: "Vedno motorno plovilo",
				correct: false,
			},
		],
		explanation:
			"Plovilo, ki prehiteva, se vedno umika, ne glede na vrsto plovila. Plovilo spredaj ohrani kurz in hitrost.",
		ruleRef: "COLREG, pravilo 13",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-020",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "true-false",
		prompt:
			"Jadrnica, ki prehiteva motorni čoln, ima prednost, ker je jadrnica.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Pri prehitevanju velja pravilo za prehitevanje. Jadrnica, ki prehiteva, se mora umakniti tako kot vsako drugo plovilo.",
		ruleRef: "COLREG, pravili 13 in 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-021",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Ponoči pred sabo vidiš samo eno belo krmno luč in se ji počasi približuješ. Kako se imenuje ta položaj?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "stern",
			},
		},
		options: [
			{
				id: "a",
				text: "Prehitevaš ga in se moraš umakniti",
				correct: true,
			},
			{
				id: "b",
				text: "Srečanje v nasprotnih kurzih, obe plovili zavijeta desno",
				correct: false,
			},
			{
				id: "c",
				text: "Križanje, pri katerem imaš prednost",
				correct: false,
			},
			{
				id: "d",
				text: "To je zasidrano plovilo, zato ni pravil",
				correct: false,
			},
		],
		explanation:
			"Če vidiš samo krmno luč, gledaš plovilo od zadaj. Če se mu približuješ, ga prehitevaš in se umikaš ti. Zasidrano plovilo ima belo krožno luč in je videti podobno, zato spremljaj, ali se razdalja spreminja.",
		ruleRef: "COLREG, pravilo 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-022",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Na odprtem morju prehitevaš počasnejše plovilo. Po kateri strani lahko pluješ mimo?",
		options: [
			{
				id: "a",
				text: "Po kateri koli strani, vendar mu ne smeš sekati kurza pred premcem",
				correct: true,
			},
			{
				id: "b",
				text: "Samo po njegovi levi strani",
				correct: false,
			},
			{
				id: "c",
				text: "Samo po njegovi desni strani",
				correct: false,
			},
			{
				id: "d",
				text: "Po nobeni, na odprtem morju je prehitevanje prepovedano",
				correct: false,
			},
		],
		explanation:
			"Na odprtem morju izberi stran glede na promet okoli sebe. Ohrani varno razdaljo in ne pluj pred njegovim premcem, dokler ga povsem ne prehitiš.",
		ruleRef: "COLREG, pravilo 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-023",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt: "Dve jadrnici imata veter v različna boka. Katera se umakne?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "sail-opposite-tacks",
			},
		},
		options: [
			{
				id: "a",
				text: "Jadrnica, ki ima veter z leve strani",
				correct: true,
			},
			{
				id: "b",
				text: "Jadrnica, ki ima veter z desne strani",
				correct: false,
			},
			{
				id: "c",
				text: "Manjša jadrnica",
				correct: false,
			},
			{
				id: "d",
				text: "Jadrnica, ki je bližje obali",
				correct: false,
			},
		],
		explanation:
			"Če veter piha v različna boka, se umakne jadrnica, ki ima veter z leve strani.",
		ruleRef: "COLREG, pravilo 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-024",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt: "Dve jadrnici imata veter v isti bok. Katera se umakne?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "sail-same-tack",
			},
		},
		options: [
			{
				id: "a",
				text: "Jadrnica v privetrju (bližje vetru)",
				correct: true,
			},
			{
				id: "b",
				text: "Jadrnica v zavetrju",
				correct: false,
			},
			{
				id: "c",
				text: "Hitrejša jadrnica",
				correct: false,
			},
			{
				id: "d",
				text: "Nobena, obe ohranita kurz",
				correct: false,
			},
		],
		explanation:
			"Jadrnica v privetrju prva prestreže veter in lažje manevrira, zato se umakne. Jadrnica v zavetrju ima prednost.",
		ruleRef: "COLREG, pravilo 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-025",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt: "Kako določiš, katera stran jadrnice je v privetrju?",
		options: [
			{
				id: "a",
				text: "To je nasprotna stran od tiste, na kateri je glavno jadro",
				correct: true,
			},
			{
				id: "b",
				text: "To je vedno desna stran",
				correct: false,
			},
			{
				id: "c",
				text: "To je stran, na kateri je glavno jadro",
				correct: false,
			},
			{
				id: "d",
				text: "To je stran, obrnjena proti obali",
				correct: false,
			},
		],
		explanation:
			"Veter potiska glavno jadro na nasprotno stran od tiste, s katere piha. Zato je privetrna stran na nasprotni strani od glavnega jadra.",
		ruleRef: "COLREG, pravilo 12",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-026",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Kurza motornega čolna in jadrnice pod jadri se križata. Kdo se umakne?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "power-vs-sail",
			},
		},
		options: [
			{
				id: "a",
				text: "Motorni čoln",
				correct: true,
			},
			{
				id: "b",
				text: "Jadrnica",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo, ki vidi drugo na svoji desni",
				correct: false,
			},
			{
				id: "d",
				text: "Manjše plovilo",
				correct: false,
			},
		],
		explanation:
			"Motorno plovilo se umakne jadrnici pod jadri. Izjemi sta prehitevanje (kdor prehiteva, se umakne) in ozek kanal, kjer jadrnica ne sme ovirati velike ladje.",
		ruleRef: "COLREG, pravilo 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-027",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Jadrnica pod jadri in ribiško plovilo, ki lovi z mrežo, se približujeta. Katero plovilo se umakne?",
		options: [
			{
				id: "a",
				text: "Jadrnica",
				correct: true,
			},
			{
				id: "b",
				text: "Ribiško plovilo",
				correct: false,
			},
			{
				id: "c",
				text: "Obe plovili zavijeta desno",
				correct: false,
			},
			{
				id: "d",
				text: "Hitrejše plovilo",
				correct: false,
			},
		],
		explanation:
			"Ribiško plovilo med ribolovom težje manevrira zaradi mrež. Zato se mu jadrnica umakne.",
		ruleRef: "COLREG, pravilo 18",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-028",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Motorna jahta in ladja z dvema rdečima krožnima lučema. Katero plovilo se umakne?",
		options: [
			{
				id: "a",
				text: "Motorna jahta",
				correct: true,
			},
			{
				id: "b",
				text: "Ladja z dvema rdečima lučema",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo na levi strani",
				correct: false,
			},
			{
				id: "d",
				text: "Obe plovili zavijeta levo",
				correct: false,
			},
		],
		explanation:
			"Dve rdeči luči pomenita, da ladja ne more manevrirati. Ker se ne more umakniti, se ji umaknejo vsa druga plovila.",
		ruleRef: "COLREG, pravilo 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-029",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Vlačilec z vleko kaže rdečo, belo in rdečo luč, ker se zaradi vleke težko umakne. Približuje se mu jadrnica. Katero plovilo se umakne?",
		options: [
			{
				id: "a",
				text: "Jadrnica",
				correct: true,
			},
			{
				id: "b",
				text: "Vlačilec",
				correct: false,
			},
			{
				id: "c",
				text: "Obe plovili zavijeta desno",
				correct: false,
			},
			{
				id: "d",
				text: "Hitrejše plovilo",
				correct: false,
			},
		],
		explanation:
			"Plovilo z omejeno sposobnostjo manevriranja ima prednost tudi pred jadrnico. Vlačilec ima omejeno sposobnost manevriranja samo, če vleka bistveno omejuje njegovo sposobnost zavijanja (pravilo 3(g)(vi)). Sicer je motorno plovilo in ima jadrnica prednost.",
		ruleRef: "COLREG, pravili 18 in 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-030",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"V katerem vrstnem redu si sledijo plovila od tistega, ki se mu umaknejo vsi, do tistega, ki se umika največkrat?",
		options: [
			{
				id: "a",
				text: "Plovilo, ki ne more manevrirati, in plovilo z omejeno sposobnostjo manevriranja, nato ribiško plovilo, jadrnica in motorno plovilo",
				correct: true,
			},
			{
				id: "b",
				text: "Motorno plovilo, jadrnica, ribiško plovilo, plovilo, ki ne more manevrirati",
				correct: false,
			},
			{
				id: "c",
				text: "Jadrnica, motorno plovilo, ribiško plovilo, plovilo, ki ne more manevrirati",
				correct: false,
			},
			{
				id: "d",
				text: "Ribiško plovilo, jadrnica, plovilo, ki ne more manevrirati, motorno plovilo",
				correct: false,
			},
		],
		explanation:
			"Težje ko se plovilo umakne, višje je na seznamu. Motorno plovilo se najlažje umakne, zato se umakne vsem pred njim. Plovila, omejenega z ugrezom, ne smeš ovirati.",
		ruleRef: "COLREG, pravilo 18",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-031",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt: "Po kateri strani ozkega kanala pluješ?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "narrow-channel",
			},
		},
		options: [
			{
				id: "a",
				text: "Čim bližje desnemu robu kanala, kolikor je varno",
				correct: true,
			},
			{
				id: "b",
				text: "Po sredini kanala",
				correct: false,
			},
			{
				id: "c",
				text: "Čim bližje levemu robu",
				correct: false,
			},
			{
				id: "d",
				text: "Vseeno, odvisno je od vetra",
				correct: false,
			},
		],
		explanation:
			"V ozkem kanalu se držiš desnega roba, kolikor je varno in mogoče. Tako imajo plovila iz nasprotnih smeri vsako svojo stran.",
		ruleRef: "COLREG, pravilo 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-032",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"S čolnom, dolgim 8 m, pluješ po ozkem kanalu. Proti tebi prihaja velika ladja, ki lahko pluje samo v kanalu. Kako ravnaš?",
		options: [
			{
				id: "a",
				text: "Ne smeš ji ovirati plovbe, zato se pravočasno umakneš",
				correct: true,
			},
			{
				id: "b",
				text: "Ladja se mora umakniti tebi, ker je večja",
				correct: false,
			},
			{
				id: "c",
				text: "Obe plovili se ustavita na sredini kanala",
				correct: false,
			},
			{
				id: "d",
				text: "Prednost ima plovilo, ki je prvo vplulo v kanal",
				correct: false,
			},
		],
		explanation:
			"Plovila, krajša od 20 m, in jadrnice ne smejo ovirati plovila, ki lahko varno pluje samo v kanalu.",
		ruleRef: "COLREG, pravilo 9",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-033",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "B",
		type: "single",
		prompt: "Prečkati moraš pas sheme ločene plovbe. Kako to narediš?",
		options: [
			{
				id: "a",
				text: "Čim bližje pravemu kotu na smer prometa",
				correct: true,
			},
			{
				id: "b",
				text: "Pod ostrim kotom, da čim dlje pluješ v smeri prometa",
				correct: false,
			},
			{
				id: "c",
				text: "Pluješ ob ločevalnem območju, dokler ne najdeš vrzeli",
				correct: false,
			},
			{
				id: "d",
				text: "Prečkanje sheme je prepovedano",
				correct: false,
			},
		],
		explanation:
			"Plovni pas prečkaj v kurzu, ki je čim bližje pravemu kotu na smer prometa. Tako si na pasu najkrajši čas in te drugi jasno vidijo.",
		ruleRef: "COLREG, pravilo 10",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-034",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"Pri vhodu v pristanišče se srečata dva 8-metrska čolna. Eden izpluje in drugi vpluje. Kateri ima prednost?",
		options: [
			{
				id: "a",
				text: "Prednost ima plovilo, ki izpluje",
				correct: true,
			},
			{
				id: "b",
				text: "Prednost ima plovilo, ki vpluje",
				correct: false,
			},
			{
				id: "c",
				text: "Prednost ima manjše plovilo",
				correct: false,
			},
			{
				id: "d",
				text: "Oba se ustavita in počakata pristaniškega pilota",
				correct: false,
			},
		],
		explanation:
			"Pravilo določa Pravilnik o sigurnosti pomorske plovidbe (46. člen, 2. odstavek). Plovilo, ki vpluje, ne sme ovirati plovila, ki izpluje. Tega pravila v COLREG ni. Ko je eno plovilo daljše od 20 m, drugo pa dolgo do 20 m, velja 1. odstavek: manjše se umakne večjemu v pristanišču in do 1 NM od vhoda, ne glede na to, katero izpluje.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 46. člen, 1. in 2. odstavek (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-035",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "true-false",
		prompt: "V ozkem kanalu se lahko zasidraš, kadar je morje mirno.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"V ozkem kanalu se sidranju izogibaj, kadar razmere to dopuščajo, saj zasidrano plovilo zapira pot drugim.",
		ruleRef: "COLREG, pravilo 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-036",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"V megli na radarju vidiš plovilo desno spredaj, pred prečnico, in se približuje. Kateremu manevru se moraš izogniti?",
		options: [
			{
				id: "a",
				text: "Zavijanju levo",
				correct: true,
			},
			{
				id: "b",
				text: "Zavijanju desno",
				correct: false,
			},
			{
				id: "c",
				text: "Zmanjšanju hitrosti",
				correct: false,
			},
			{
				id: "d",
				text: "Dajanju signalov za meglo",
				correct: false,
			},
		],
		explanation:
			"Če plovilo zaznaš samo na radarju in je pred prečnico, ne zavijaj levo, razen če ga prehitevaš. Z zavojem levo bi mu lahko zaplul naravnost na pot.",
		ruleRef: "COLREG, pravilo 19",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-037",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"V megli nekje pred sabo slišiš signal za meglo, plovila pa ne vidiš. Kaj narediš?",
		options: [
			{
				id: "a",
				text: "Upočasniš na najmanjšo hitrost, pri kateri lahko še krmariš, in se po potrebi ustaviš",
				correct: true,
			},
			{
				id: "b",
				text: "Pospešiš, da čim prej prepluješ to območje",
				correct: false,
			},
			{
				id: "c",
				text: "Ostro zaviješ levo",
				correct: false,
			},
			{
				id: "d",
				text: "Nadaljuješ z enako hitrostjo in okrepiš svoj signal",
				correct: false,
			},
		],
		explanation:
			"Ne veš, kje je plovilo in kam pluje. Zato upočasniš na najmanjšo hitrost, pri kateri lahko še krmariš, se po potrebi povsem ustaviš in pluješ previdno, dokler nevarnost ne mine.",
		ruleRef: "COLREG, pravilo 19",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-038",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "true-false",
		prompt:
			"Ko se plovila v megli ne vidijo, nima nobeno prednosti. Vsako mora ukrepati, da se izogne trčenju.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation:
			"Pravila o prednosti (križanje, srečanje, prehitevanje, jadrnice) veljajo, kadar se plovila vidijo. V megli vsako plovilo samo presodi nevarnost in pravočasno ukrepa.",
		ruleRef: "COLREG, pravilo 19",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
