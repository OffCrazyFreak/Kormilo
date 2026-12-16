import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "vhf-radio-001",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt: "Ki adja ki a hajón használt rádióállomás engedélyét?",
		options: [
			{
				id: "a",
				text: "HAKOM",
				correct: true,
			},
			{
				id: "b",
				text: "Kikötőkapitányság",
				correct: false,
			},
			{
				id: "c",
				text: "Plovput",
				correct: false,
			},
			{
				id: "d",
				text: "Hrvatski hidrografski institut",
				correct: false,
			},
		],
		explanation:
			"Az engedélyt a HAKOM (Hrvatska regulatorna agencija za mrežne djelatnosti) adja ki. Szerepel benne a hívójel, a hajó és a tulajdonos adatai, valamint az engedélyezett csatornák.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-002",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt: "Hogyan néz ki egy horvát csónak hívójele?",
		options: [
			{
				id: "a",
				text: "9A és négy számjegy",
				correct: true,
			},
			{
				id: "b",
				text: "HR és a nyilvántartó kikötő neve",
				correct: false,
			},
			{
				id: "c",
				text: "Kilenc számjegy, amely 238-cal kezdődik",
				correct: false,
			},
			{
				id: "d",
				text: "A nyilvántartó kikötő két betűje és a NIB",
				correct: false,
			},
		],
		explanation:
			"A hívójel 9A-val, Horvátország jelével kezdődik. A 238-cal kezdődő kilencjegyű szám az MMSI. A kikötő betűi és a NIB a hajótestre írt azonosítót alkotják.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-003",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "multi",
		prompt:
			"A csónakon van VHF-rádió. Mely iratoknak kell a fedélzeten lenniük hajózás közben?",
		options: [
			{
				id: "a",
				text: "A csónak lajstromokmánya",
				correct: true,
			},
			{
				id: "b",
				text: "A csónakvezetői képesítést igazoló okmány",
				correct: true,
			},
			{
				id: "c",
				text: "A hajó rádióállomásának engedélye",
				correct: true,
			},
			{
				id: "d",
				text: "A VHF-készülék vásárlásáról kiállított számla",
				correct: false,
			},
		],
		explanation:
			"Hajózás közben legyen nálad a lajstromokmány, a képesítésedet igazoló okmány, és ha van VHF-rádiód, a rádióállomás engedélye. A számla nem hajózási okmány.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-004",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "true-false",
		prompt:
			"A rádiónapló hibás bejegyzését úgy kell áthúzni, hogy olvasható maradjon.",
		options: [
			{
				id: "t",
				text: "Igaz",
				correct: true,
			},
			{
				id: "f",
				text: "Hamis",
				correct: false,
			},
		],
		explanation:
			"A rádiónapló bizonyítékként szolgál a kapitányság és a bíróság előtt. Ne törölj belőle, és ne tépj ki lapot. Úgy húzd át a hibás bejegyzést, hogy látható maradjon.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-005",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Hogyan állítsd be helyesen a zajzárat (squelch)?",
		options: [
			{
				id: "a",
				text: "A legmagasabb értékre, hogy semmilyen zaj ne legyen",
				correct: false,
			},
			{
				id: "b",
				text: "Épp addig, amíg a zaj megszűnik",
				correct: true,
			},
			{
				id: "c",
				text: "Mindig nullára",
				correct: false,
			},
			{
				id: "d",
				text: "A zajzár a hangerőt szabályozza, így ízlés szerint",
				correct: false,
			},
		],
		explanation:
			"A legmagasabb állású zajzár a gyenge, távoli jeleket is elnyomja, ezek pedig akár vészhívások is lehetnek. Csak addig állítsd, amíg a zaj megszűnik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-006",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Mire való a Dual watch gomb?",
		options: [
			{
				id: "a",
				text: "Egyszerre figyelheted a 16-os és egy másik csatornát",
				correct: true,
			},
			{
				id: "b",
				text: "50 W-ra emeli az adóteljesítményt",
				correct: false,
			},
			{
				id: "c",
				text: "Rögzíti a beszélgetéseket a rádiónaplóhoz",
				correct: false,
			},
			{
				id: "d",
				text: "Két mikrofont kapcsol be",
				correct: false,
			},
		],
		explanation:
			"A Dual watch felváltva figyeli a 16-os csatornát és egy másik kiválasztott csatornát, például a kapitányságét. Így nem maradsz le a vészhívásokról.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-007",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt:
			"Mennyi a hajó VHF-rádiójának legnagyobb megengedett adóteljesítménye?",
		options: [
			{
				id: "a",
				text: "1 W",
				correct: false,
			},
			{
				id: "b",
				text: "5 W",
				correct: false,
			},
			{
				id: "c",
				text: "25 W",
				correct: true,
			},
			{
				id: "d",
				text: "100 W",
				correct: false,
			},
		],
		explanation:
			"A hajórádió adóteljesítménye legfeljebb 25 W, és 1 W-ra is át kell tudni kapcsolni. A kézi készülékek rendszerint 1 és 5 W közöttiek.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-008",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "true-false",
		prompt: "A VHF-rádió működését a 16-os csatornán is ellenőrizheted.",
		options: [
			{
				id: "t",
				text: "Igaz",
				correct: false,
			},
			{
				id: "f",
				text: "Hamis",
				correct: true,
			},
		],
		explanation:
			"A 16-os csatorna a vészhelyzetek, a biztonsági közlemények és a hívások számára van fenntartva. Próbahívást itt tilos leadni.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-009",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Hová érdemes felszerelni a VHF-antennát?",
		options: [
			{
				id: "a",
				text: "A csónakon a lehető legmagasabbra",
				correct: true,
			},
			{
				id: "b",
				text: "A kabinba, hogy védve legyen a sótól",
				correct: false,
			},
			{
				id: "c",
				text: "A motor mellé, az akkumulátor közelébe",
				correct: false,
			},
			{
				id: "d",
				text: "Az orrra, minél közelebb a vízhez",
				correct: false,
			},
		],
		explanation:
			"A VHF-hullámok közel egyenes vonalban terjednek, ezért a hatótávolság függ az antenna magasságától. A magasabb antenna nagyobb hatótávolságot ad.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-010",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Mire való a 16-os VHF-csatorna?",
		options: [
			{
				id: "a",
				text: "Vészhelyzetekre, biztonsági közleményekre és hívásokra",
				correct: true,
			},
			{
				id: "b",
				text: "A jachtkikötővel való beszélgetésre",
				correct: false,
			},
			{
				id: "c",
				text: "Digitális szelektív hívásra (DSC)",
				correct: false,
			},
			{
				id: "d",
				text: "Időjárás-előrejelzésre",
				correct: false,
			},
		],
		explanation:
			"A 16-os csatorna (156,8 MHz) a nemzetközi vészhelyzeti, biztonsági és hívócsatorna. A jachtkikötők a 17-es csatornát, a DSC a 70-est használja.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-011",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Melyik csatornán tartanak rádióügyeletet a kikötőkapitányságok?",
		options: [
			{
				id: "a",
				text: "10",
				correct: true,
			},
			{
				id: "b",
				text: "17",
				correct: false,
			},
			{
				id: "c",
				text: "70",
				correct: false,
			},
			{
				id: "d",
				text: "12",
				correct: false,
			},
		],
		explanation:
			"A kikötőkapitányságok folyamatosan figyelik a 10-es csatornát, a kirendeltségeik pedig munkaidőben. A 17-es a jachtkikötőké, a 12-es a révkalauzoké, a 70-es a DSC-é.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-012",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Meddig tarthat legfeljebb egy hívás a 16-os csatornán?",
		options: [
			{
				id: "a",
				text: "Egy percig",
				correct: true,
			},
			{
				id: "b",
				text: "Öt percig",
				correct: false,
			},
			{
				id: "c",
				text: "Amíg a másik fél válaszol",
				correct: false,
			},
			{
				id: "d",
				text: "Nincs időkorlát",
				correct: false,
			},
		],
		explanation:
			"A 16-os csatornán a hívás legfeljebb egy percig tarthat. A beszélgetést munkacsatornán folytasd. A szabály megsértése tengeri szabálysértés.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-013",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Mi az üzenetek helyes elsőbbségi sorrendje?",
		options: [
			{
				id: "a",
				text: "MAYDAY, PAN PAN, SECURITE",
				correct: true,
			},
			{
				id: "b",
				text: "PAN PAN, MAYDAY, SECURITE",
				correct: false,
			},
			{
				id: "c",
				text: "SECURITE, PAN PAN, MAYDAY",
				correct: false,
			},
			{
				id: "d",
				text: "MAYDAY, SECURITE, PAN PAN",
				correct: false,
			},
		],
		explanation:
			"A vészhelyzet (MAYDAY) élvez elsőbbséget, utána a sürgősség (PAN PAN), majd a biztonság (SECURITE) következik. A rutinbeszélgetések állnak a sor végén.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-014",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"Egy jachtkikötőbe tartasz. Melyik csatornát és milyen adóteljesítményt használsz?",
		options: [
			{
				id: "a",
				text: "17-es csatorna, kis teljesítmény (1 W)",
				correct: true,
			},
			{
				id: "b",
				text: "16-os csatorna, teljes adóteljesítmény (25 W)",
				correct: false,
			},
			{
				id: "c",
				text: "70-es csatorna, teljes adóteljesítmény",
				correct: false,
			},
			{
				id: "d",
				text: "10-es csatorna, kis teljesítmény",
				correct: false,
			},
		],
		explanation:
			"A jachtkikötők és kis kikötők a 17-es csatornán tartanak rádióügyeletet. Kis távolságra elég az 1 W, így nem zavarod a többi állomást.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-015",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Hogyan betűzöd HVAR szigetének nevét?",
		options: [
			{
				id: "a",
				text: "Hotel, Victor, Alfa, Romeo",
				correct: true,
			},
			{
				id: "b",
				text: "Hotel, Whiskey, Alfa, Romeo",
				correct: false,
			},
			{
				id: "c",
				text: "Hotel, Victor, Alfa, Radio",
				correct: false,
			},
			{
				id: "d",
				text: "Havana, Victor, Amerika, Roma",
				correct: false,
			},
		],
		explanation:
			"A H betű Hotel, a V Victor, az A Alfa, az R Romeo. A Whiskey a W betűt jelenti. A Radio szó és a városnevek nem szerepelnek a táblázatban.",
		ruleRef: "ITU Rádiószabályzat, 14. melléklet (betűzési táblázat)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-016",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "A betűzési táblázatban melyik szó jelöli a J betűt?",
		options: [
			{
				id: "a",
				text: "Juliett (ejtsd: dzsuliett)",
				correct: true,
			},
			{
				id: "b",
				text: "Yankee (ejtsd: jenki)",
				correct: false,
			},
			{
				id: "c",
				text: "Uniform (ejtsd: juniform)",
				correct: false,
			},
			{
				id: "d",
				text: "Jadran",
				correct: false,
			},
		],
		explanation:
			"A J betű Juliett (ejtsd: dzsuliett). A Yankee az Y, az Uniform az U betű, bár mindkettőt j hanggal ejted.",
		ruleRef: "ITU Rádiószabályzat, 14. melléklet (betűzési táblázat)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-017",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "A hívójel 9A5306. Melyik a helyes betűzés?",
		options: [
			{
				id: "a",
				text: "Nove, Alfa, Panta, Tera, Nada, Soksi",
				correct: true,
			},
			{
				id: "b",
				text: "Nove, Alfa, Panta, Tera, Okto, Soksi",
				correct: false,
			},
			{
				id: "c",
				text: "Nove, Alfa, Sete, Tera, Nada, Soksi",
				correct: false,
			},
			{
				id: "d",
				text: "Nove, Alfa, Panta, Biso, Nada, Sete",
				correct: false,
			},
		],
		explanation:
			"A 9 nove, az A Alfa, az 5 panta, a 3 tera, a 0 nada, a 6 soksi. Az okto 8-at, a sete 7-et, a biso 2-t jelöl.",
		ruleRef: "ITU Rádiószabályzat, 14. melléklet (betűzési táblázat)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-018",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "multi",
		prompt: "Mikor kell betűzni?",
		options: [
			{
				id: "a",
				text: "Ha rosszul hallani az adást",
				correct: true,
			},
			{
				id: "b",
				text: "Ha nehezen érthető nevet, rövidítést vagy hívójelet mondasz",
				correct: true,
			},
			{
				id: "c",
				text: "Kizárólag MAYDAY-hívásnál",
				correct: false,
			},
			{
				id: "d",
				text: "Soha, mert a számokat és betűket mindenki megérti",
				correct: false,
			},
		],
		explanation:
			"Betűzz, ha félreértés lehet, például rossz vételnél, ismeretlen neveknél, rövidítéseknél, számoknál és hívójeleknél.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-019",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Melyik helyzetben adsz le MAYDAY-hívást?",
		options: [
			{
				id: "a",
				text: "Terjed a tűz, és a csónak elhagyására készülsz",
				correct: true,
			},
			{
				id: "b",
				text: "A motor meghibásodott, de a csónak biztonságosan horgonyoz",
				correct: false,
			},
			{
				id: "c",
				text: "Úszó farönköt látsz a csatornában",
				correct: false,
			},
			{
				id: "d",
				text: "Kikötőhelyet keresel a jachtkikötőben",
				correct: false,
			},
		],
		explanation:
			"A MAYDAY a személyeket vagy a hajót fenyegető közvetlen, súlyos veszély jelzése. Ha motorhibával biztonságban vagy, a PAN PAN jelzést használd. A farönk miatt SECURITE jelzést adj. A kikötőhely kérése rutinbeszélgetés.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-020",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Milyen sorrendben kezdődik a MAYDAY-hívás?",
		options: [
			{
				id: "a",
				text: "Háromszor MAYDAY, itt, háromszor a csónak neve",
				correct: true,
			},
			{
				id: "b",
				text: "A csónak neve, a helyzete, egyszer MAYDAY",
				correct: false,
			},
			{
				id: "c",
				text: "Egyszer MAYDAY, majd rögtön a helyzet",
				correct: false,
			},
			{
				id: "d",
				text: "Minden állomásnak, majd háromszor PAN PAN",
				correct: false,
			},
		],
		explanation:
			"A hívás elején háromszor mondd, hogy MAYDAY, utána azt, hogy itt, majd háromszor a nevet és add meg a hívójelet. Ezután mondd el a helyzetedet, a veszély jellegét és azt, hogy milyen segítség kell.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-021",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "multi",
		prompt: "Mit kell tartalmaznia a vészüzenetnek?",
		options: [
			{
				id: "a",
				text: "A jármű nevét vagy hívójelét",
				correct: true,
			},
			{
				id: "b",
				text: "A helyzetét",
				correct: true,
			},
			{
				id: "c",
				text: "A veszély jellegét és a szükséges segítséget",
				correct: true,
			},
			{
				id: "d",
				text: "A csónakvezető képesítési okmányának számát",
				correct: false,
			},
		],
		explanation:
			"A mentőknek meg kell mondanod, ki vagy, hol vagy, mi történik és milyen segítség kell. A fedélzeten tartózkodók száma is hasznos. A képesítési okmány száma felesleges.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-022",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"Vörös ejtőernyős rakétát látsz, de senki nem jelentkezik a rádión. Milyen jelzést adsz le a 16-os csatornán?",
		options: [
			{
				id: "a",
				text: "MAYDAY RELAY a hozzávetőleges hely megadásával",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE",
				correct: false,
			},
			{
				id: "c",
				text: "Semmit, ez a parti állomás dolga",
				correct: false,
			},
			{
				id: "d",
				text: "SEELONCE FEENEE",
				correct: false,
			},
		],
		explanation:
			"A vörös rakéta vészjelzés. Ha az érintett jármű nem jelentkezik, küldj a nevében MAYDAY RELAY jelzést, és add meg a hozzávetőleges helyet és az időpontot.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-023",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Mit jelent a SEELONCE MAYDAY?",
		options: [
			{
				id: "a",
				text: "Rádiócsend van a 16-os csatornán, csak a veszélyhelyzettel kapcsolatos rádióforgalom megengedett",
				correct: true,
			},
			{
				id: "b",
				text: "A vészhelyzet véget ért",
				correct: false,
			},
			{
				id: "c",
				text: "A veszélyben lévő hajó már nem válaszol",
				correct: false,
			},
			{
				id: "d",
				text: "Mindenkinek át kell kapcsolnia a 70-es csatornára",
				correct: false,
			},
		],
		explanation:
			"A műveletet irányító állomás így kéri, hogy mások ne zavarják a 16-os csatornát. A rádiócsend végét a SEELONCE FEENEE jelzi.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-024",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Egy közeli jármű MAYDAY-hívást adott le. Mi a kötelességed?",
		options: [
			{
				id: "a",
				text: "Visszaigazolni a vételt, elindulni segíteni, közölni a várható érkezést és értesíteni a kapitányságot",
				correct: true,
			},
			{
				id: "b",
				text: "Csak beírni a hívást a rádiónaplóba",
				correct: false,
			},
			{
				id: "c",
				text: "Kikapcsolni a rádiót, hogy ne zavarj",
				correct: false,
			},
			{
				id: "d",
				text: "Csak akkor segíteni, ha név szerint hívnak",
				correct: false,
			},
		],
		explanation:
			"Ha veszel egy MAYDAY-hívást, a csónak vezetőjeként segíts, amennyiben ezzel nem veszélyezteted a saját járművedet és a rajta lévőket. Jelezd, hogy elindultál és mikorra érsz oda. Értesítsd a kapitányságot közvetlenül vagy a parti állomáson keresztül.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-025",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"A csónak elveszítette a kormányát, de stabil, és senki nem sérült meg. Melyik jelzést használod?",
		options: [
			{
				id: "a",
				text: "MAYDAY",
				correct: false,
			},
			{
				id: "b",
				text: "PAN PAN",
				correct: true,
			},
			{
				id: "c",
				text: "SECURITE",
				correct: false,
			},
			{
				id: "d",
				text: "Egyiket sem, a 17-es csatornán hívod a jachtkikötőt",
				correct: false,
			},
		],
		explanation:
			"A kormány elvesztése komoly gond, amelyhez segítség kell, de senki nincs közvetlen életveszélyben. Ez sürgősségi helyzet, ezért a PAN PAN jelzést használd.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-026",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt: "Hogyan kérsz orvosi tanácsot rádión?",
		options: [
			{
				id: "a",
				text: "PAN PAN, utána MEDICO, majd a személy és az állapota leírása",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE MEDICO",
				correct: false,
			},
			{
				id: "c",
				text: "MAYDAY RELAY",
				correct: false,
			},
			{
				id: "d",
				text: "Rutinhívás a 17-es csatornán",
				correct: false,
			},
		],
		explanation:
			"Az orvosi tanács kérése sürgősségi hívás. A PAN PAN után mondd, hogy MEDICO, majd röviden add meg az érintett nemét, életkorát és tüneteit.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-027",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"Elszabadult bóját látsz úszni a hajóúton. Melyik jelzést használod?",
		options: [
			{
				id: "a",
				text: "SECURITE",
				correct: true,
			},
			{
				id: "b",
				text: "PAN PAN",
				correct: false,
			},
			{
				id: "c",
				text: "MAYDAY",
				correct: false,
			},
		],
		explanation:
			"A sodródó tárgy veszélyezteti a többi hajót, de még senki sincs bajban. Ez hajózásbiztonsági figyelmeztetés, ezért a SECURITE jelzést használd.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-028",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "true-false",
		prompt:
			"A SECURITE közleményt a 16-os csatornán jelented be, a közleményt pedig a munkacsatornán adod le.",
		options: [
			{
				id: "t",
				text: "Igaz",
				correct: true,
			},
			{
				id: "f",
				text: "Hamis",
				correct: false,
			},
		],
		explanation:
			"A 16-os csatornán csak bejelented a figyelmeztetést és megadod a munkacsatornát, hogy a 16-os szabad maradjon. A részleteket, köztük a helyet és az időpontot, a munkacsatornán közlöd.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-029",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt: 'Mit jelent a mondat végén az "OVER" (vétel)?',
		options: [
			{
				id: "a",
				text: "Befejeztem az adást, most te beszélhetsz",
				correct: true,
			},
			{
				id: "b",
				text: "Vége a beszélgetésnek, kikapcsolom a rádiót",
				correct: false,
			},
			{
				id: "c",
				text: "Vettem a MAYDAY-hívást",
				correct: false,
			},
			{
				id: "d",
				text: "Válts másik csatornára",
				correct: false,
			},
		],
		explanation:
			"Szimplex csatornán egyszerre csak az egyik fél beszélhet. Az OVER (vétel) átadja a szót a másik félnek. Az OUT (vége) lezárja a beszélgetést.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-030",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt:
			"A 16-os csatornán hívsz egy másik csónakot, amely válaszol. Mi következik?",
		options: [
			{
				id: "a",
				text: "Megegyeztek a munkacsatornában, és ott folytatjátok a beszélgetést",
				correct: true,
			},
			{
				id: "b",
				text: "Addig beszélgettek a 16-os csatornán, amíg szükséges",
				correct: false,
			},
			{
				id: "c",
				text: "Átkapcsoltok a 70-es csatornára",
				correct: false,
			},
			{
				id: "d",
				text: "Megszakítjátok a rádiókapcsolatot, és SMS-t küldtök",
				correct: false,
			},
		],
		explanation:
			"A 16-os csatorna ebben az esetben a kapcsolat felvételére szolgál. Rögtön váltsatok munkacsatornára (például a hajók közötti 72-esre). A 70-es csatorna a DSC számára van fenntartva, beszélni nem lehet rajta.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-031",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "Melyik csatornán működik a DSC (digitális szelektív hívás)?",
		options: [
			{
				id: "a",
				text: "70",
				correct: true,
			},
			{
				id: "b",
				text: "16",
				correct: false,
			},
			{
				id: "c",
				text: "10",
				correct: false,
			},
			{
				id: "d",
				text: "17",
				correct: false,
			},
		],
		explanation:
			"A DSC a 70-es csatornán küld digitális hívásokat, ezért azon nincs beszédforgalom. A DSC-hívás utáni hangforgalom a 16-os csatornán vagy munkacsatornán zajlik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-032",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "Melyik GMDSS-körzetbe tartozik a horvát tenger?",
		options: [
			{
				id: "a",
				text: "A1, a VHF parti állomások hatótávolságán belül",
				correct: true,
			},
			{
				id: "b",
				text: "A2, az MF-állomások hatótávolságán belül",
				correct: false,
			},
			{
				id: "c",
				text: "A3, műholdas lefedettség",
				correct: false,
			},
			{
				id: "d",
				text: "A4, sarkvidéki körzetek",
				correct: false,
			},
		],
		explanation:
			"A horvát parti állomások DSC-képes VHF-rádióval lefedik a horvát tengert, amely így az A1 körzetbe tartozik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-033",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Süllyed a csónak, ezért megnyomod a DSC DISTRESS gombot. Mit teszel közvetlenül ezután?",
		options: [
			{
				id: "a",
				text: "A 16-os csatornán hangban leadod a MAYDAY-hívást",
				correct: true,
			},
			{
				id: "b",
				text: "Kikapcsolod a rádiót, hogy kíméld az akkumulátort",
				correct: false,
			},
			{
				id: "c",
				text: "Átkapcsolsz a 70-es csatornára és vársz",
				correct: false,
			},
			{
				id: "d",
				text: "Leadod a SECURITE jelzést",
				correct: false,
			},
		],
		explanation:
			"A DSC-hívás riasztja az állomásokat, és elküldi az MMSI-számodat és a helyzetedet. A részleteket hangban add meg, a 16-os csatornán leadott MAYDAY-hívással.",
		ruleRef:
			"ITU Rádiószabályzat (vészhelyzeti, sürgősségi és biztonsági eljárások)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-034",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "Hány számjegyből áll az MMSI, és mire való?",
		options: [
			{
				id: "a",
				text: "Kilenc számjegy, amely a DSC-állomást azonosítja. Az első három az országot jelöli.",
				correct: true,
			},
			{
				id: "b",
				text: "Hat számjegy, ez a csónak lajstromszáma",
				correct: false,
			},
			{
				id: "c",
				text: "Négy számjegy a 9A után, ez a hívójel",
				correct: false,
			},
			{
				id: "d",
				text: "Tizenkét számjegy, ez a készülék sorozatszáma",
				correct: false,
			},
		],
		explanation:
			"Az MMSI kilencjegyű szám, amely egyedileg azonosítja a rádióállomást a DSC-rendszerben. A horvát számok 238-cal kezdődnek.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 5. témakör",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
