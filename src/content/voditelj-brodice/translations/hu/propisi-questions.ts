import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "propisi-001",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Milyen testhossz felel meg a tengeri csónak (brodica) fogalmának?",
		options: [
			{
				id: "a",
				text: "2,5 m-nél hosszabb és legfeljebb 15 m",
				correct: true,
			},
			{
				id: "b",
				text: "5 m-nél hosszabb és legfeljebb 24 m",
				correct: false,
			},
			{
				id: "c",
				text: "Bármilyen hosszúság, ha van motorja",
				correct: false,
			},
			{
				id: "d",
				text: "Legfeljebb 12 m",
				correct: false,
			},
		],
		explanation:
			"Tengeri csónak az a legfeljebb 12 utas szállítására alkalmas tengeri jármű, amelynek hossza több mint 2,5 m és legfeljebb 15 m, vagy amelynek motorjai összesen 5 kW-nál erősebbek.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-002",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Mi a jacht?",
		options: [
			{
				id: "a",
				text: "Minden kabinos vízi jármű",
				correct: false,
			},
			{
				id: "b",
				text: "15 m-nél hosszabb sport- vagy szabadidős jármű, amely a legénységen felül legfeljebb 12 utast szállíthat",
				correct: true,
			},
			{
				id: "c",
				text: "10 m-nél hosszabb vitorlás",
				correct: false,
			},
			{
				id: "d",
				text: "Több mint 12 utas szállítására jogosult jármű",
				correct: false,
			},
		],
		explanation:
			"A jacht sport- vagy szabadidős célú, 15 m-nél hosszabb jármű, amely a legénységen felül legfeljebb 12 utast szállíthat, függetlenül attól, hogy bérbe adják-e.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-003",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Egy 12 m hosszú jármű 40 utas szállítására jogosult. Minek minősül a szabályzat szerint?",
		options: [
			{
				id: "a",
				text: "Csónaknak, mert 15 m-nél rövidebb",
				correct: false,
			},
			{
				id: "b",
				text: "Jachtnak",
				correct: false,
			},
			{
				id: "c",
				text: "Hajónak, mert több mint 12 utast szállíthat",
				correct: true,
			},
		],
		explanation:
			"A hajó 15 m-nél hosszabb vagy több mint 12 utas szállítására jogosult jármű. Elég az egyik feltétel, ezért rövidebb jármű is minősülhet hajónak.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-004",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Hány ember utazhat egyszerre egy legfeljebb 2,5 m hosszú vízi járművön?",
		options: [
			{
				id: "a",
				text: "Egy",
				correct: false,
			},
			{
				id: "b",
				text: "Kettő",
				correct: true,
			},
			{
				id: "c",
				text: "Három",
				correct: false,
			},
			{
				id: "d",
				text: "Ahányan elférnek",
				correct: false,
			},
		],
		explanation:
			"Egy 2,5 m hosszú vagy rövidebb vízi járművön egyszerre legfeljebb két ember utazhat.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 6. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-005",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt:
			"A 2,3 m hosszú, 6 kW-os motorral felszerelt gumicsónak tengeri csónaknak minősül.",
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
			"Bár 2,5 m-nél rövidebb, a motor összteljesítménye meghaladja az 5 kW-ot. Ez elég ahhoz, hogy tengeri csónaknak minősüljön.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. cikk",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-006",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Ki nem számít utasnak?",
		options: [
			{
				id: "a",
				text: "Egy évnél fiatalabb gyerek",
				correct: true,
			},
			{
				id: "b",
				text: "12 évnél fiatalabb gyerek",
				correct: false,
			},
			{
				id: "c",
				text: "A csónak tulajdonosa, amikor nem ő vezet",
				correct: false,
			},
			{
				id: "d",
				text: "Egy barát, aki nem fizet az útért",
				correct: false,
			},
		],
		explanation:
			"A járművön mindenki utasnak számít, kivéve az egy évnél fiatalabb gyerekeket és a hajón dolgozókat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-007",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt: "A 4 m hosszú kajak tengeri csónaknak minősül.",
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
			"A kenuk, kajakok, gondolák, vízibiciklik és deszkák a hosszuktól függetlenül ki vannak zárva a tengeri csónakok köréből.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-008",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Mekkora hossznál rövidebb a vízsugárhajtású személyi vízi jármű (vízi robogó)?",
		options: [
			{
				id: "a",
				text: "2,5 m",
				correct: false,
			},
			{
				id: "b",
				text: "4 m",
				correct: true,
			},
			{
				id: "c",
				text: "6 m",
				correct: false,
			},
			{
				id: "d",
				text: "7 m",
				correct: false,
			},
		],
		explanation:
			"A vízi robogó 4 m-nél rövidebb, motorral és vízsugárszivattyúval hajtott csónak, amelyen a vezető ül, áll vagy térdel.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-009",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Meddig terjed a III. hajózási körzet a legközelebbi parttól?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "III",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "6 NM",
				correct: false,
			},
			{
				id: "b",
				text: "12 NM",
				correct: true,
			},
			{
				id: "c",
				text: "20 NM",
				correct: false,
			},
			{
				id: "d",
				text: "A parti tenger határáig",
				correct: false,
			},
		],
		explanation:
			"A III. körzet a szárazföld vagy sziget legközelebbi partjától 12 NM-ig terjed. Részei a szűkebb IIIa (6 NM), IIIb (3 NM) és IIIc (1 NM) körzetek.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-010",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Meddig terjed a II. hajózási körzet?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "II",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Az egész Adriára",
				correct: false,
			},
			{
				id: "b",
				text: "A szárazföld vagy sziget legközelebbi partjától 20 NM-re",
				correct: true,
			},
			{
				id: "c",
				text: "A szárazföld partjától 12 NM-re",
				correct: false,
			},
			{
				id: "d",
				text: "Horvátország belső tengervizeire",
				correct: false,
			},
		],
		explanation:
			"A II. körzet jelenleg a legközelebbi parttól 20 NM-ig terjed.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-011",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "A parttól milyen távolságig terjed a IIIb körzet?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "IIIb",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "1 NM",
				correct: false,
			},
			{
				id: "b",
				text: "3 NM",
				correct: true,
			},
			{
				id: "c",
				text: "6 NM",
				correct: false,
			},
			{
				id: "d",
				text: "12 NM",
				correct: false,
			},
		],
		explanation:
			"A IIIa körzet a szárazföld vagy egy sziget partjától 6 NM-ig, a IIIb 3 NM-ig, a IIIc pedig 1 NM-ig terjed.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-012",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Mit foglal magában a IV. hajózási körzet?",
		options: [
			{
				id: "a",
				text: "A tengert a parttól 1 NM távolságig",
				correct: false,
			},
			{
				id: "b",
				text: "Kikötőket, öblöket, folyótorkolatokat és a folyók tenger felől hajózható részeit",
				correct: true,
			},
			{
				id: "c",
				text: "Csak jachtkikötőket",
				correct: false,
			},
			{
				id: "d",
				text: "Horvátország összes tavát és folyóját",
				correct: false,
			},
		],
		explanation:
			"A IV. körzet a kikötőket, öblöket, folyótorkolatokat és a folyók tenger felől hajózható szakaszait foglalja magában.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-013",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "single",
		prompt: "Milyen csónakot vezethetsz A kategóriás képesítéssel?",
		options: [
			{
				id: "a",
				text: "Legfeljebb 7 m hosszú, legfeljebb 15 kW-os motorral felszerelt magánhasználatú csónakot",
				correct: true,
			},
			{
				id: "b",
				text: "Legfeljebb 12 m hosszú, legfeljebb 30 kW-os motorral felszerelt csónakot",
				correct: false,
			},
			{
				id: "c",
				text: "Bármely csónakot, de csak a kikötőben",
				correct: false,
			},
			{
				id: "d",
				text: "Legfeljebb 18 m hosszú jachtot",
				correct: false,
			},
		],
		explanation:
			"Az A kategória legfeljebb 7 m hosszú magánhasználatú csónakokra érvényes, legfeljebb 15 kW hajtómotor-teljesítménnyel.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 és módosításai), 70. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-014",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "multi",
		prompt: "Melyik körzetekben hajózhatsz A kategóriás képesítéssel?",
		media: {
			visual: "navigation-areas-map",
			props: {
				certificate: "A",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "IIIa",
				correct: true,
			},
			{
				id: "b",
				text: "IIIc",
				correct: true,
			},
			{
				id: "c",
				text: "IV",
				correct: true,
			},
			{
				id: "d",
				text: "III. (12 NM-ig)",
				correct: false,
			},
		],
		explanation:
			"A kategóriával a IIIa, IIIb, IIIc és IV. körzetben hajózhatsz, tehát a parttól legfeljebb 6 NM-re. A III. körzet 12 NM-es határáig B kategória kell.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 és módosításai), 70. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-015",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "true-false",
		prompt:
			"Egy 16 éves, B kategóriás képesítéssel rendelkező személy vezethet 20 kW-os motorral felszerelt csónakot.",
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
			"B kategóriás képesítéssel csak 18 éves kortól vezethetsz 15 kW-nál erősebb motorral felszerelt csónakot. Addig 15 kW a felső határ.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 és módosításai), 70. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-016",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Hány évesnek kell lenned a B kategóriás csónakvezetői képesítéshez?",
		options: [
			{
				id: "a",
				text: "Legalább 15 évesnek",
				correct: false,
			},
			{
				id: "b",
				text: "Legalább 16 évesnek",
				correct: true,
			},
			{
				id: "c",
				text: "Legalább 18 évesnek",
				correct: false,
			},
			{
				id: "d",
				text: "Legalább 21 évesnek",
				correct: false,
			},
		],
		explanation:
			"A B kategóriához legalább 16, az A-hoz 15, a C-hez 18 évesnek kell lenned.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 és módosításai), 52. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-017",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Milyen hosszú magánhasználatú jachtot vezethetsz B kategóriás csónakvezetői képesítéssel?",
		options: [
			{
				id: "a",
				text: "15 m hosszúságig",
				correct: false,
			},
			{
				id: "b",
				text: "18 m hosszúságig",
				correct: true,
			},
			{
				id: "c",
				text: "24 m hosszúságig",
				correct: false,
			},
			{
				id: "d",
				text: "Nem vezethetsz jachtot",
				correct: false,
			},
		],
		explanation:
			"B kategóriás képesítéssel legfeljebb 18 m hosszú, magánhasználatú vagy legénység nélkül bérelt jachtot vezethetsz. A jachtok hosszúsági határa 18 m.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 és módosításai), 81. cikk az NN 13/20 48. cikkével összefüggésben",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-018",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Melyik körzetben hajózhatsz vízi robogóval (vízsugárhajtású személyi vízi járművel)?",
		options: [
			{
				id: "a",
				text: "Csak a IIIc körzetben",
				correct: true,
			},
			{
				id: "b",
				text: "A IIIa körzetig",
				correct: false,
			},
			{
				id: "c",
				text: "A teljes III. körzetben",
				correct: false,
			},
			{
				id: "d",
				text: "Csak kikötőkben",
				correct: false,
			},
		],
		explanation:
			"A vízi robogó csak a IIIc körzetben, a parttól 1 NM-en belül közlekedhet, Horvátország belső tengervizein és parti tengerén.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-019",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt: "Egy csónak D tervezési kategóriában épült. Hol hajózhat?",
		options: [
			{
				id: "a",
				text: "Csak a IV. körzetben",
				correct: true,
			},
			{
				id: "b",
				text: "A III. körzetig",
				correct: false,
			},
			{
				id: "c",
				text: "Mindenütt, ha a vezető képesítése B kategóriás",
				correct: false,
			},
		],
		explanation:
			"A tervezési kategória megmutatja, milyen tengeri viszonyokra építették a járművet. A D kategória csak a IV. körzetre alkalmas, a vezetői képesítéstől függetlenül.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. cikk",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-020",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "multi",
		prompt:
			"Mely okmányoknak kell a magánhasználatú csónakon lenniük hajózás közben?",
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
				text: "A csónak megvásárlásáról kiállított számla",
				correct: false,
			},
			{
				id: "d",
				text: "Építési bizonyítvány",
				correct: false,
			},
		],
		explanation:
			"A lajstromokmány és a vezető képesítési okmánya mindig legyen a fedélzeten. A számla és az építési bizonyítvány a lajstromozáshoz kell.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-021",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt: 'A csónakon az "ST 123456" jelzés látható. Milyen csónak ez?',
		options: [
			{
				id: "a",
				text: "Splitben lajstromozott magánhasználatú csónak",
				correct: true,
			},
			{
				id: "b",
				text: "Splitben lajstromozott üzleti célú csónak",
				correct: false,
			},
			{
				id: "c",
				text: "Közcélú csónak",
				correct: false,
			},
			{
				id: "d",
				text: "Ideiglenesen itt tartózkodó külföldi csónak",
				correct: false,
			},
		],
		explanation:
			'Magánhasználatú csónaknál a nyilvántartó kikötő betűi megelőzik a NIB-azonosítót. Üzleti célú csónakon a jelzés "123456 ST", közcélún "RH 123456 ST" lenne.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-022",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt: "Melyik csónakra kötelező felelősségbiztosítási kötvény?",
		options: [
			{
				id: "a",
				text: "Minden 5 m-nél hosszabb csónakra",
				correct: false,
			},
			{
				id: "b",
				text: "15 kW-nál nagyobb összteljesítményű motorral felszerelt csónakra",
				correct: true,
			},
			{
				id: "c",
				text: "Csak üzleti célú csónakra",
				correct: false,
			},
			{
				id: "d",
				text: "Csak a III. körzetben hajózó csónakra",
				correct: false,
			},
		],
		explanation:
			"A horvát vizeken minden belföldi és külföldi csónakra kell érvényes felelősségbiztosítás, ha a hajtómotor teljesítménye meghaladja a 15 kW-ot.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 8. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-023",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Melyik csónakot kell lajstromoznia a horvátországi lakóhellyel rendelkező tulajdonosnak?",
		options: [
			{
				id: "a",
				text: "Csak a 7 m-nél hosszabb csónakot",
				correct: false,
			},
			{
				id: "b",
				text: "A 2,5 m-nél hosszabb vagy 5 kW-nál erősebb motorú csónakot",
				correct: true,
			},
			{
				id: "c",
				text: "Csak a beépített motoros csónakot",
				correct: false,
			},
			{
				id: "d",
				text: "Csak azt a csónakot, amelyet bérbe ad",
				correct: false,
			},
		],
		explanation:
			"Horvátországi tulajdonosnál kötelező lajstromozni a csónakot, ha 2,5 m-nél hosszabb, vagy a motorok összteljesítménye meghaladja az 5 kW-ot.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-024",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Meddig kell bejelentened a tengeri rendkívüli eseményt a kikötőkapitányságnak?",
		options: [
			{
				id: "a",
				text: "Az eseménytől számított 12 órán belül",
				correct: true,
			},
			{
				id: "b",
				text: "Legkésőbb 3 napon belül",
				correct: false,
			},
			{
				id: "c",
				text: "A szezon végéig",
				correct: false,
			},
			{
				id: "d",
				text: "Csak akkor, ha valaki megsérült",
				correct: false,
			},
		],
		explanation:
			"A rendkívüli eseményt legkésőbb 12 órán belül jelentsd attól számítva, hogy megtörtént, vagy tudomást szereztél róla. A súlyosabb balesetet azonnal jelentsd.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 7. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-025",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"A csónak tengeri balesetet szenvedett. Mit kell tennie a tulajdonosnak, mielőtt újra hajózhat vele?",
		options: [
			{
				id: "a",
				text: "Rendkívüli szemlét kérni",
				correct: true,
			},
			{
				id: "b",
				text: "Megvárni a következő időszakos szemlét",
				correct: false,
			},
			{
				id: "c",
				text: "Csak értesíteni a biztosítót",
				correct: false,
			},
			{
				id: "d",
				text: "Semmit, ha a csónak még úszik",
				correct: false,
			},
		],
		explanation:
			"A baleset után újból meg kell állapítani a csónak hajózásra alkalmasságát. A tulajdonosnak a továbbhajózás előtt rendkívüli szemlét kell kérnie.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-026",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"Milyen gyakran kell időszakos szemlére vinni egy 20 évesnél fiatalabb üzleti célú csónakot?",
		options: [
			{
				id: "a",
				text: "Évente",
				correct: false,
			},
			{
				id: "b",
				text: "2 évente",
				correct: true,
			},
			{
				id: "c",
				text: "5 évente",
				correct: false,
			},
			{
				id: "d",
				text: "Csak tulajdonosváltáskor",
				correct: false,
			},
		],
		explanation:
			"A legfeljebb 20 éves üzleti és közcélú csónakokon 2 évente kell időszakos szemlét, 4 évente szárazföldi szemlét tartani.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-027",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"Ki vizsgálja meg a jachtokat, és ki állapítja meg a hajózásra alkalmasságukat?",
		options: [
			{
				id: "a",
				text: "Hrvatski registar brodova (HRB)",
				correct: true,
			},
			{
				id: "b",
				text: "Kikötői hatóság",
				correct: false,
			},
			{
				id: "c",
				text: "Hrvatski hidrografski institut",
				correct: false,
			},
			{
				id: "d",
				text: "Plovput",
				correct: false,
			},
		],
		explanation:
			"A csónakokat a kikötőkapitányság vagy kirendeltsége vizsgálja. A jachtokat a Hrvatski registar brodova vizsgálja, amely kiadja a jacht alkalmassági bizonyítványát.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-028",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Egy 8 m hosszú motorcsónak rendes menetben legfeljebb mennyire közelítheti meg a partot?",
		options: [
			{
				id: "a",
				text: "20 m",
				correct: false,
			},
			{
				id: "b",
				text: "50 m",
				correct: true,
			},
			{
				id: "c",
				text: "150 m",
				correct: false,
			},
			{
				id: "d",
				text: "200 m",
				correct: false,
			},
		],
		explanation:
			"Szokásos hajózáskor 15 m-nél rövidebb járművel legalább 50 m, 15 m-től 30 m alatti járművel 150 m, 30 m-es vagy hosszabb járművel 300 m távolságot tarts a parttól. Közelebb mehetsz a parthoz a kikötőbe be- vagy onnan kihajózáskor, horgonyzáskor, a partnál kikötéskor vagy ha ezt a hajóút vonala megköveteli. Lassíts annyira, hogy könnyen és gyorsan tudj fordulni és megállni.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 49. cikk, 1. és 2. bekezdés (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-029",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Hol haladhat siklásban egy sikló motorcsónak vagy vízi robogó?",
		options: [
			{
				id: "a",
				text: "A parttól 50 m-nél távolabb",
				correct: false,
			},
			{
				id: "b",
				text: "A parttól 150 m-nél távolabb",
				correct: false,
			},
			{
				id: "c",
				text: "A parttól 300 m-nél távolabb, ahol a siklás nem tilos",
				correct: true,
			},
			{
				id: "d",
				text: "A kikötőn kívül bárhol",
				correct: false,
			},
		],
		explanation:
			"Siklásban csak a parttól 300 m-nél távolabb haladhatsz, olyan helyen, ahol a kapitányság nem tiltotta meg.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 50. cikk, 2. bekezdés (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-030",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Mekkora a legnagyobb megengedett sebesség a parttól számított 300 m-es sávban, ha más előírás nincs?",
		options: [
			{
				id: "a",
				text: "3 csomó",
				correct: false,
			},
			{
				id: "b",
				text: "5 csomó",
				correct: false,
			},
			{
				id: "c",
				text: "8 csomó",
				correct: true,
			},
			{
				id: "d",
				text: "10 csomó",
				correct: false,
			},
		],
		explanation:
			"A parttól számított 300 m-es sávban legfeljebb 8 csomóval, fokozott figyelemmel hajózhatsz (NN 52/25, 50. cikk, 1. bekezdés).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 50. cikk, 1. bekezdés (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-031",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "single",
		prompt:
			"Ki ellenőrzi a csónakot, a felszerelését, az okmányait és a legénységét?",
		options: [
			{
				id: "a",
				text: "A kikötőkapitányság és kirendeltségei",
				correct: true,
			},
			{
				id: "b",
				text: "A turisztikai egyesület",
				correct: false,
			},
			{
				id: "c",
				text: "A jachtkikötő, ahol a csónak ki van kötve",
				correct: false,
			},
			{
				id: "d",
				text: "Hrvatski hidrografski institut",
				correct: false,
			},
		],
		explanation:
			"A csónakokat a kikötőkapitányságok és kirendeltségeik erre felhatalmazott tisztviselői és ellenőrei ellenőrzik.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-032",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Milyen bóját húz a búvár a vízfelszínen?",
		options: [
			{
				id: "a",
				text: "Kéket, legalább 20 cm átmérőjűt",
				correct: false,
			},
			{
				id: "b",
				text: "Sárgát vagy narancssárgát, legalább 30 cm átmérőjűt",
				correct: true,
			},
			{
				id: "c",
				text: "Fehéret piros sávval, tetszőleges méretűt",
				correct: false,
			},
			{
				id: "d",
				text: "Zöldet, legalább 50 cm átmérőjűt",
				correct: false,
			},
		],
		explanation:
			"Aki víz alatti halászattal vagy más víz alatti tevékenységgel foglalkozik, legalább 30 cm átmérőjű sárga vagy narancssárga bóját vontat maga mögött a felszínen (NN 72/21, 51. cikk). Ha ilyet látsz, lassíts, és kerüld meg nagy ívben.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-033",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "true-false",
		prompt:
			"A bevált gyakorlat szerint az utasok tankolás előtt kiszállnak, és csak a tankolás után szállnak vissza.",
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
			"A benzingőz könnyen meggyullad, ezért tankoláskor biztonságosabb, ha csak a legénység marad a fedélzeten. A hatályos Pravilnik o redu u lukama (NN 72/21, 38. cikk) ezt külön nem írja elő. A tankoláshoz a veszélyes anyagokra vonatkozó szabályokra utal.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-034",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "single",
		prompt:
			"Egy 9 m hosszú csónak a kikötőbejárattól 0,5 NM-re találkozik egy nagy komppal. Mi a szabály?",
		options: [
			{
				id: "a",
				text: "A csónaknak ki kell térnie a komp útjából",
				correct: true,
			},
			{
				id: "b",
				text: "Annak van elsőbbsége, aki jobbról jön",
				correct: false,
			},
			{
				id: "c",
				text: "A kompnak kell kitérnie, mert gyorsabb",
				correct: false,
			},
			{
				id: "d",
				text: "Annak van elsőbbsége, aki először jelez a kürttel",
				correct: false,
			},
		],
		explanation:
			"A legfeljebb 20 m hosszú hajóknak a kikötőkben és a kikötőbejárattól számított 1 NM sugarú félkörben ki kell térniük a nagyobb hajók elől (NN 52/25, 46. cikk, 1. bekezdés).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 46. cikk, 1. bekezdés (NN 52/25)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-035",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "multi",
		prompt: "Mi tilos a kikötőben?",
		options: [
			{
				id: "a",
				text: "Hajózási jelzéshez kötni a csónakot",
				correct: true,
			},
			{
				id: "b",
				text: "Fürdeni vagy búvárkodni",
				correct: true,
			},
			{
				id: "c",
				text: "Csökkentett sebességgel haladni a kikötőhely felé",
				correct: false,
			},
			{
				id: "d",
				text: "Forgatni a hajócsavart, amikor nem manőverezel",
				correct: true,
			},
		],
		explanation:
			"A kikötőben tilos hajózásbiztonsági létesítményhez kikötni (45. cikk, 1. bekezdés, 3. pont) és a szükséges manőveren kívül forgatni a hajócsavart (11. pont). Fürdeni, úszni és búvárkodni kivétel nélkül tilos (49. cikk). A kikötőhely felé lassan kell haladni.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 45. és 49. cikk (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-036",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Természetes fürdőhely partjától milyen távol horgonyozhatsz legközelebb?",
		options: [
			{
				id: "a",
				text: "50 m",
				correct: false,
			},
			{
				id: "b",
				text: "100 m",
				correct: false,
			},
			{
				id: "c",
				text: "150 m",
				correct: true,
			},
			{
				id: "d",
				text: "300 m",
				correct: false,
			},
		],
		explanation:
			"A 150 m-nél közelebbi horgonyzást a természetes fürdőhely partjától az NN 52/25 53. cikkének 9. bekezdése tiltja.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 53. cikk, 9. bekezdés (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-037",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "true-false",
		prompt: "A B kategóriához már kötelező a vizsga előtti gyakorlati képzés.",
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
			"A reformban egyelőre bejelentették a B kategóriás gyakorlati képzést. A szabályzat még nem jelent meg, így az A és B kategóriához a megfelelő életkor és a sikeres vizsga szükséges.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-038",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "true-false",
		prompt:
			"Az A vagy B kategóriás csónakvezetői vizsgához előbb tanfolyamot kell végezned.",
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
			"Az A és B kategória feltétele a megfelelő életkor és a sikeres vizsga. A tanfolyam segíthet a felkészülésben, de választható.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-039",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "single",
		prompt: "Hogyan zajlik a csónakvezetői vizsga?",
		options: [
			{
				id: "a",
				text: "Szóbeli vizsga háromtagú vizsgabizottság előtt",
				correct: true,
			},
			{
				id: "b",
				text: "Számítógépes teszt 20 kérdéssel",
				correct: false,
			},
			{
				id: "c",
				text: "Csónakvezetés vizsgáztató mellett",
				correct: false,
			},
			{
				id: "d",
				text: "Postán beküldött írásbeli teszt",
				correct: false,
			},
		],
		explanation:
			"A vizsga szóbeli, tantárgyakra osztva, háromtagú bizottság előtt. A számítógépes vizsgát és a gyakorlati vezetést egyelőre bejelentették.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-040",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Mi a parttól mért általános úszási határ természetes fürdőhelyen?",
		options: [
			{
				id: "a",
				text: "Legfeljebb 50 m-re",
				correct: false,
			},
			{
				id: "b",
				text: "Legfeljebb 100 m-re",
				correct: true,
			},
			{
				id: "c",
				text: "Legfeljebb 150 m-re",
				correct: false,
			},
			{
				id: "d",
				text: "Legfeljebb 300 m-re",
				correct: false,
			},
		],
		explanation:
			"Kiépített fürdőhelyen a bójákkal és kötéllel elhatárolt területen belül ússz. Természetes fürdőhelyen az általános határ a parttól mért 100 m. Távolabb is úszhatsz, ha a fürdőhely adottságai, például sekély részek vagy zátonyok, lehetetlenné teszik a hajózást. A kikötőkapitányság szervezett sporttevékenységet is engedélyezhet ezen a határon túl. Ha vízi járműről mész a vízbe, közvetlenül mellette fürödhetsz, ha a jármű biztonságosan le van horgonyozva, a hajócsavar üzemen kívül van, és a fürdés nem veszélyezteti sem a hajózást, sem a fürdőzőket (NN 72/21, 53. cikk).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 53. cikk (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-041",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Hol úszhatnak a fürdőzők egy kiépített fürdőhelyen?",
		options: [
			{
				id: "a",
				text: "Csak a fürdőhely elkerített vízterületén belül",
				correct: true,
			},
			{
				id: "b",
				text: "A parttól 100 m-re, a kijelölt határon kívül is",
				correct: false,
			},
			{
				id: "c",
				text: "A kijelölt határtól 50 m-re",
				correct: false,
			},
			{
				id: "d",
				text: "Bárhol, ahol nincsenek csónakok",
				correct: false,
			},
		],
		explanation:
			"Kiépített fürdőhelyen csak az elkerített vízterületen belül szabad úszni (NN 72/21, 53. cikk, 1. bekezdés). A határt bóják és kötél jelölik.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 53. cikk (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-042",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Aki jól úszik, a kiépített fürdőhely kijelölt határán túl is úszhat.",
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
			"A tilalom úszástudástól függetlenül mindenkire érvényes. A kiépített fürdőhely elkerített vízterületén kívül tilos úszni (NN 72/21, 53. cikk, 1. bekezdés).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 53. cikk (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-043",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"A motorcsónak lassan áthaladhat egy kiépített fürdőhelyen, ha figyel a fürdőzőkre.",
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
			"A kiépített fürdőhelyen tilos a vízi járművek közlekedése (NN 72/21, 50. cikk, 2. bekezdés). Csak a vízibicikli és az evezős deszka megengedett (NN 52/25, 49. cikk, 5. bekezdés).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 50. cikk, 2. bekezdés (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-044",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Mennyi lehet legfeljebb a csónakvezető véralkoholszintje hajózás közben?",
		options: [
			{
				id: "a",
				text: "Semennyi, 0,0 g/kg",
				correct: false,
			},
			{
				id: "b",
				text: "Legfeljebb 0,5 g/kg",
				correct: true,
			},
			{
				id: "c",
				text: "Legfeljebb 0,8 g/kg",
				correct: false,
			},
			{
				id: "d",
				text: "Legfeljebb 1,0 g/kg",
				correct: false,
			},
		],
		explanation:
			"A parancsnok, a legénység tagjai és a csónakvezető véralkoholszintje legfeljebb 0,5 g/kg lehet (Pomorski zakonik, 134. cikk, 2. bekezdés). A kábítószer és más tudatállapot-módosító szer használata teljesen tilos.",
		ruleRef: "Pomorski zakonik, 134. cikk, 2. bekezdés",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
