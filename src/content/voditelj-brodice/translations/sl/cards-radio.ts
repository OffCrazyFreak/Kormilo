import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: the radio communication list. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-108",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako uporabljaš napravo VHF?",
		reworded: true,
		answer:
			"Napravo vklopi s tipko Volume, po vklopu je na kanalu 16. Squelch obrni samo toliko, da šum izgine, nikoli do konca, ker tako izgubiš šibke in oddaljene klice.\nMedtem ko govoriš, drži tipko PTT na mikrofonu, ko jo spustiš, poslušaš. Pred klicem poslušaj, ali je kanal prost, govori počasi, jasno in kratko.\nZa bližnje pogovore uporabi 1 W, za nevarnost, nujnost in varnost pa polno moč (25 W). Na poti naj bo VHF vklopljen in poslušaj kanal 16 (156,8 MHz). V pristanišču smeš VHF uporabljati samo za pristaniške operacije, manevre ter za nevarnost, nujnost in varnost.",
		ref: "Radio 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-109",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pošlješ sporočilo MAYDAY?",
		reworded: true,
		answer:
			"MAYDAY pošlješ samo, kadar so ljudje ali plovilo v neposredni smrtni nevarnosti, na primer ko človek pade v morje in ga ne moreš takoj potegniti ven. Kanal 16, moč 25 W, odločitev sprejme voditelj.\nPo vrsti: 1. MAYDAY trikrat. 2. THIS IS in trikrat ime čolna, nato klicni znak. 3. MAYDAY in enkrat ime ter klicni znak. 4. Položaj. 5. Vrsta nevarnosti. 6. Vrsta pomoči, ki jo potrebuješ. 7. Število oseb in druge pomembne informacije. 8. OVER.\nJavi ga lahko tudi po telefonu: MRCC Rijeka 195 ali 112. Če imaš DSC, najprej pritisni rdečo tipko DISTRESS, nato takoj MAYDAY z glasom na kanalu 16.\nMAYDAY RELAY pošlješ, ko opaziš tujo nevarnost, plovilo v stiski pa se samo ne more javiti. Če slišiš MAYDAY, ki ga v približno 5 minutah nihče ne potrdi, ga posreduj s sporočilom MAYDAY RELAY. Dokler akcija traja, postaja, ki jo vodi, zahteva tišino s SEELONCE MAYDAY in jo prekliče s SEELONCE FEENEE.",
		correction:
			"Človek v morju: če ga izgubiš izpred oči ali ga ne moreš potegniti ven, takoj sporoči MAYDAY na kanalu 16 ali pokliči 195 (MRCC Rijeka).",
		ref: "Radio 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-110",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pošlješ sporočilo PAN PAN?",
		reworded: true,
		answer:
			"PAN PAN je nujnost: resna težava, vendar brez neposredne nevarnosti za življenje, na primer okvara motorja, izguba vijaka ali krmila, manjši požar, huda poškodba ali bolezen.\nPošlje se na kanalu 16 v istem vrstnem redu kot MAYDAY: PAN PAN trikrat, ALL STATIONS trikrat, THIS IS in trikrat ime čolna, klicni znak, položaj, težava in pomoč, ki jo potrebuješ. Ko se kdo oglasi, preklopite na delovni kanal.\nČe potrebuješ zdravniški nasvet, dodaj MEDICO in opiši osebo in stanje.",
		ref: "Radio 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-111",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pošlješ sporočilo SECURITE?",
		reworded: true,
		answer:
			"SECURITE je opozorilo o nevarnosti za plovbo, na primer plavajoča hlodovina ali ugasnjena luč.\nNapoved gre na kanalu 16: SECURITE trikrat, ALL STATIONS trikrat, THIS IS in trikrat ime čolna, nato poveš, na katerem delovnem kanalu boš dal obvestilo.\nSamo obvestilo daš na tem delovnem kanalu: kaj je bilo opaženo, kje (položaj) in kdaj, nato OUT.",
		ref: "Radio 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-112",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pokličeš drugo plovilo pri rutinski komunikaciji?",
		reworded: true,
		answer:
			"Najprej poslušaj, ali je kanal prost. Ime klicane postaje povej do trikrat, nato THIS IS in svoje ime, nato OVER.\nKlic na kanalu 16 sme trajati največ eno minuto, pogovor poteka na dogovorjenem delovnem kanalu. Daljše klicanje je pomorski prekršek: denarna kazen, lahko pa se odvzame tudi potrdilo. Za marino uporabi kanal 17.\nOVER preda besedo drugi strani, OUT pa konča pogovor. Za bližnje postaje uporabi majhno moč (1 W).\nPrimer: Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER. Luna odgovori: Galeb, THIS IS Luna. Preklopi na kanal 72. OVER.",
		ref: "Radio 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-113",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako črkuješ črke in številke (spelovanje)?",
		reworded: true,
		answer:
			"Spelovanje je črkovanje črk in številk po mednarodni tabeli, kadar je zveza slaba ali je beseda težka (ime čolna, otoka, klicni znak).\nČrke: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.\nŠtevilke: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (vprašanja pogosto zapišejo samo prvi del, na primer nada, una, biso). Primer: 9A2817 je Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.",
		ref: "Radio 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-114",
		area: "vhf-radio",
		level: "B",
		prompt: "Kaj je GMDSS in katera območja ima?",
		reworded: true,
		answer:
			"GMDSS je svetovni pomorski sistem za nevarnost in varnost, v polni uporabi od 1. 2. 1999. Povezuje satelitske in zemeljske zveze.\nObmočja: A1 je domet VHF obalne postaje, s katero je mogoče stalno DSC alarmiranje, A2 domet MF obalne postaje, A3 je območje zunaj A1 in A2 v dometu priznane satelitske službe, ki jo ima ladja (Inmarsat približno od 70° severno do 70° južno), A4 je vse zunaj A1, A2 in A3 (polarna območja nad 70° N in S). Ladja s priznano satelitsko službo, ki pokriva polarno območje (npr. Iridium), je tam v A3. Hrvaško morje je območje A1.\nPoleg DSC na kanalu 70 sta tu še EPIRB in SART.",
		ref: "Radio 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-115",
		area: "vhf-radio",
		level: "B",
		prompt: "Kaj je EPIRB?",
		reworded: true,
		answer:
			"EPIRB je plavajoči radijski svetilnik, ki prek satelita (406 MHz) sporoča nevarnost in položaj. Je del GMDSS.",
		ref: "Radio 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-116",
		area: "vhf-radio",
		level: "B",
		prompt: "Kaj je SART?",
		reworded: true,
		answer:
			"SART je radarski odzivnik. Na radarju reševalca pokaže niz pik, ki vodi do tebe. Je del GMDSS.",
		ref: "Radio 9",
		source: "qa-doc-question",
	},
];

export default studyCards;
