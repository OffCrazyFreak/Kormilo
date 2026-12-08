import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: the radio communication list. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-108",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako radiš s VHF uređajem?",
		reworded: true,
		answer:
			"Uključi uređaj tipkom Volume, nakon paljenja je na kanalu 16. Squelch okreni samo toliko da šum nestane, nikad do kraja jer gubiš slabe i daleke pozive.\nDok govoriš drži tipku PTT na mikrofonu, kad je pustiš slušaš. Prije poziva poslušaj je li kanal slobodan, govori polako, jasno i kratko.\nZa bliske razgovore koristi 1 W, a za pogibelj, žurnost i sigurnost punu snagu (25 W). U plovidbi drži VHF uključen i slušaj kanal 16 (156,8 MHz). U luci VHF smiješ koristiti samo za lučke operacije, manevar i za pogibelj, žurnost i sigurnost.",
		ref: "Radio 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-109",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako šalješ MAYDAY poruku?",
		reworded: true,
		answer:
			"MAYDAY šalješ samo kad su ljudi ili plovilo u neposrednoj životnoj opasnosti, na primjer kad čovjek padne u more i ne možeš ga odmah izvući. Kanal 16, snaga 25 W, odluku donosi voditelj.\nRedom: 1. MAYDAY triput. 2. Ovdje i triput ime brodice, pa pozivni znak. 3. MAYDAY i jednom ime i pozivni znak. 4. Pozicija. 5. Vrsta opasnosti. 6. Vrsta pomoći koju trebaš. 7. Broj osoba i ostale važne informacije. 8. Prijem (OVER).\nMožeš ga javiti i telefonom: MRCC Rijeka 195 ili 112. Ako imaš DSC, prvo pritisni crvenu tipku DISTRESS, pa odmah MAYDAY glasom na kanalu 16.\nMAYDAY RELAY šalješ kad primijetiš tuđu pogibelj, a plovilo u nevolji se samo ne može javiti. Ako čuješ MAYDAY koji nitko ne potvrdi u oko 5 minuta, prenesi ga porukom MAYDAY RELAY. Dok traje akcija, postaja koja je vodi traži tišinu s SEELONCE MAYDAY, a ukida je s SEELONCE FEENEE.",
		correction:
			"Čovjek u moru: ako ga izgubiš iz vida ili ga ne možeš izvući, odmah javi MAYDAY na kanalu 16 ili nazovi 195 (MRCC Rijeka).",
		ref: "Radio 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-110",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako šalješ PAN PAN poruku?",
		reworded: true,
		answer:
			"PAN PAN je žurnost: ozbiljan problem, ali bez neposredne opasnosti za život, na primjer kvar motora, gubitak vijka ili kormila, manji požar, teška ozljeda ili bolest.\nIde na kanalu 16 istim redom kao MAYDAY: PAN PAN triput, svim postajama triput, ovdje i triput ime brodice, pozivni znak, pozicija, problem i pomoć koju trebaš. Kad se netko javi, prelazi se na radni kanal.\nAko trebaš liječnički savjet, dodaj MEDICO i opiši osobu i stanje.",
		ref: "Radio 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-111",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako šalješ SECURITE poruku?",
		reworded: true,
		answer:
			"SECURITE je upozorenje o opasnosti za plovidbu, na primjer plutajući balvan ili ugašeno svjetlo.\nNajava ide na kanalu 16: SECURITE triput, svim postajama triput, ovdje i triput ime brodice, pa kažeš na kojem radnom kanalu daješ obavijest.\nSamu obavijest daješ na tom radnom kanalu: što je uočeno, gdje (pozicija) i kada, pa Gotovo.",
		ref: "Radio 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-112",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pozivaš drugi brod u rutinskoj komunikaciji?",
		reworded: true,
		answer:
			"Prvo poslušaj je li kanal slobodan. Ime pozvane postaje reci do tri puta, pa ovdje i svoje ime, pa Prijem.\nPoziv na kanalu 16 smije trajati najviše jednu minutu, razgovor ide na dogovorenom radnom kanalu. Dulje pozivanje je pomorski prekršaj: novčana kazna, a može ti se i oduzeti uvjerenje. Za marinu koristi kanal 17.\nPrijem (OVER) predaje riječ drugoj strani, a Gotovo (OUT) završava razgovor. Za bliske postaje koristi malu snagu (1 W).\nPrimjer: Luna, Luna, Luna, ovdje Galeb, Galeb. Prijem. Luna odgovara: Galeb, ovdje Luna. Prijeđi na kanal 72. Prijem.",
		ref: "Radio 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-113",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako sričeš slova i brojeve (spelovanje)?",
		reworded: true,
		answer:
			"Spelovanje je sricanje slova i brojeva po međunarodnoj tablici, kad je veza loša ili je riječ teška (ime brodice, otoka, pozivni znak).\nSlova: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.\nBrojke: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (pitanja često pišu samo prvi dio, na primjer nada, una, biso). Primjer: 9A2817 je Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.",
		ref: "Radio 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-114",
		area: "vhf-radio",
		level: "B",
		prompt: "Što je GMDSS i koja područja ima?",
		reworded: true,
		answer:
			"GMDSS je svjetski pomorski sustav za pogibelj i sigurnost, u punoj primjeni od 01.02.1999. Povezuje satelitske i zemaljske veze.\nPodručja: A1 je domet VHF obalne postaje s kojom je moguće stalno DSC uzbunjivanje, A2 domet MF obalne postaje, A3 je područje izvan A1 i A2 u dometu priznate satelitske službe koju brod ima (Inmarsat otprilike od 70° sjeverno do 70° južno), A4 je sve izvan A1, A2 i A3 (polarna područja iznad 70° N i S). Brod s priznatom satelitskom službom koja pokriva polarno područje (npr. Iridium) tamo je u A3. Hrvatsko more je područje A1.\nUz DSC na kanalu 70 tu su EPIRB i SART.",
		ref: "Radio 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-115",
		area: "vhf-radio",
		level: "B",
		prompt: "Što je EPIRB?",
		reworded: true,
		answer:
			"EPIRB je plutajuća radio-plutača koja preko satelita (406 MHz) javlja pogibelj i poziciju. Dio je GMDSS-a.",
		ref: "Radio 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-116",
		area: "vhf-radio",
		level: "B",
		prompt: "Što je SART?",
		reworded: true,
		answer:
			"SART je radarski odzivnik. Na radaru spasioca pokaže niz točaka koji vodi do tebe. Dio je GMDSS-a.",
		ref: "Radio 9",
		source: "qa-doc-question",
	},
];

export default studyCards;
