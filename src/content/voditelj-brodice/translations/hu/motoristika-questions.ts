import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "motoristika-001",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Milyen sorrendben követik egymást a négyütemű motor ütemei?",
		options: [
			{
				id: "a",
				text: "Szívás, sűrítés, munkaütem, kipufogás",
				correct: true,
			},
			{
				id: "b",
				text: "Sűrítés, szívás, kipufogás, munkaütem",
				correct: false,
			},
			{
				id: "c",
				text: "Szívás, munkaütem, sűrítés, kipufogás",
				correct: false,
			},
			{
				id: "d",
				text: "Kipufogás, szívás, munkaütem, sűrítés",
				correct: false,
			},
		],
		explanation:
			"A motor először beszívja a keveréket vagy a levegőt, majd összesűríti. Égés után a gázok lenyomják a dugattyút (munkaütem), végül a kipufogón át távoznak.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-002",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Hogyan gyullad meg az üzemanyag a dízelmotorban?",
		options: [
			{
				id: "a",
				text: "A gyújtógyertya szikrájától",
				correct: false,
			},
			{
				id: "b",
				text: "Magától meggyullad a forró, összesűrített levegőben",
				correct: true,
			},
			{
				id: "c",
				text: "A folyamatosan égő melegítő lángjától",
				correct: false,
			},
			{
				id: "d",
				text: "A karburátor meggyújtja, mielőtt a hengerbe jut",
				correct: false,
			},
		],
		explanation:
			"A dízelmotor tiszta levegőt sűrít össze, amely ettől erősen felmelegszik. A befecskendező ebbe a forró levegőbe juttatja az üzemanyagot, amely magától meggyullad. Ezért a dízelmotorhoz nem kell gyújtógyertya.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-003",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "true-false",
		prompt:
			"A dízelmotorban van gyújtógyertya és karburátor, akárcsak a benzinmotorban.",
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
			"A dízelmotorban nincs karburátor és gyújtógyertya. Nagynyomású üzemanyag-szivattyú és befecskendező van benne.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-004",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Miben különbözik a kétütemű motor a négyüteműtől?",
		options: [
			{
				id: "a",
				text: "Négy henger helyett kettő van benne",
				correct: false,
			},
			{
				id: "b",
				text: "A ciklust egy fordulat alatt végzi el, és szelepek helyett csatornái vannak",
				correct: true,
			},
			{
				id: "c",
				text: "Csak dízelüzemanyaggal működik",
				correct: false,
			},
			{
				id: "d",
				text: "Kétszer annyi szelepe van",
				correct: false,
			},
		],
		explanation:
			"Az ütemek száma független a hengerek számától. A kétütemű motor két ütem alatt végzi el a ciklust. A keverék a henger csatornáin át jut be és távozik. Ezeket a dugattyú nyitja meg.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-005",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"Az animáción a dugattyú felfelé halad, és égés előtt mindkét szelep zárva van. Melyik ütem ez?",
		media: {
			visual: "four-stroke-engine",
			props: {
				mode: "four-stroke",
				stroke: "compression",
				paused: true,
			},
		},
		options: [
			{
				id: "a",
				text: "Szívás",
				correct: false,
			},
			{
				id: "b",
				text: "Sűrítés",
				correct: true,
			},
			{
				id: "c",
				text: "Munkaütem",
				correct: false,
			},
			{
				id: "d",
				text: "Kipufogás",
				correct: false,
			},
		],
		explanation:
			"Sűrítéskor mindkét szelep zárva van, és a felfelé haladó dugattyú összenyomja a keveréket vagy a levegőt. Kipufogáskor is felfelé halad, de a kipufogószelep nyitva van.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-006",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "A négyütemű motor melyik üteme termel munkát?",
		options: [
			{
				id: "a",
				text: "Szívás",
				correct: false,
			},
			{
				id: "b",
				text: "Sűrítés",
				correct: false,
			},
			{
				id: "c",
				text: "Munkaütem",
				correct: true,
			},
			{
				id: "d",
				text: "Kipufogás",
				correct: false,
			},
		],
		explanation:
			"A munkaütemben az égéstermékek lefelé nyomják a dugattyút, és ezzel megforgatják a tengelyt. A többi három ütem felhasználja ennek az energiának egy részét.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-007",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "multi",
		prompt: "Mely alkatrészek tartoznak a dízelmotorhoz?",
		options: [
			{
				id: "a",
				text: "Nagynyomású üzemanyag-szivattyú",
				correct: true,
			},
			{
				id: "b",
				text: "Befecskendező",
				correct: true,
			},
			{
				id: "c",
				text: "Gyújtógyertya",
				correct: false,
			},
			{
				id: "d",
				text: "Karburátor",
				correct: false,
			},
		],
		explanation:
			"A nagynyomású szivattyú a befecskendezőn át juttatja be a dízelüzemanyagot. A gyújtógyertya és a karburátor a benzinmotor alkatrésze.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-008",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Hogyan kap kenést a hagyományos kétütemű benzines külmotor?",
		options: [
			{
				id: "a",
				text: "A forgattyúházból szivattyúzott olajjal",
				correct: false,
			},
			{
				id: "b",
				text: "A gyártó által előírt arányban az üzemanyaghoz kevert olajjal",
				correct: true,
			},
			{
				id: "c",
				text: "A motoron átáramló tengervízzel",
				correct: false,
			},
			{
				id: "d",
				text: "Évente egyszer felvitt zsírral",
				correct: false,
			},
		],
		explanation:
			"A kétütemű benzinmotor benzin és olaj keverékével működik. A motoron átáramló keverék olaja adja a kenést. A szivattyús olajteknő a négyütemű motorhoz tartozik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-009",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Mivel ellenőrzöd a négyütemű motor olajszintjét?",
		options: [
			{
				id: "a",
				text: "Nívópálcával",
				correct: true,
			},
			{
				id: "b",
				text: "Árammérővel",
				correct: false,
			},
			{
				id: "c",
				text: "Üzemanyagszint-jelzővel",
				correct: false,
			},
		],
		explanation:
			"Az olaj az olajteknőben van. A szintet a minimum- és maximumjellel ellátott nívópálca mutatja.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-010",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Mi a közvetett vízhűtés?",
		options: [
			{
				id: "a",
				text: "A tengervíz átfolyik a motoron, majd távozik",
				correct: false,
			},
			{
				id: "b",
				text: "A motorban édesvíz kering, amelyet a hőcserélőben tengervíz hűt",
				correct: true,
			},
			{
				id: "c",
				text: "A motort ventilátor és hűtőbordák hűtik",
				correct: false,
			},
			{
				id: "d",
				text: "A motort az olajteknőben lévő olaj hűti",
				correct: false,
			},
		],
		explanation:
			"Közvetett hűtésnél a motorban zárt édesvízkör működik. A tengervíz a hőcserélőben hűti ezt a kört, így nem jut só a motorba.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-011",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Mit teszel a beépített motor tengervizes hűtésének szelepével?",
		options: [
			{
				id: "a",
				text: "Indítás előtt kinyitod, leállítás után érdemes elzárni",
				correct: true,
			},
			{
				id: "b",
				text: "Mindig zárva tartod, a motor magától megnyitja a víz útját",
				correct: false,
			},
			{
				id: "c",
				text: "Csak akkor nyitod ki, ha a motor már felmelegedett",
				correct: false,
			},
			{
				id: "d",
				text: "Csak szervizeléskor nyitod ki",
				correct: false,
			},
		],
		explanation:
			"Nyitott szelep nélkül a motor nem kap hűtést és túlmelegszik. Ha leállítás után elzárod, csökkented annak kockázatát, hogy egy tömlő vagy tömítés hibája miatt tengervíz jusson a csónakba.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-012",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "true-false",
		prompt:
			"Ha a külmotorból nem jön ki az ellenőrző vízsugár, valószínűleg nem működik a hűtés.",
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
			"Az ellenőrző vízsugár mutatja, hogy a szivattyú átjuttatja a vizet a motoron. Ha nincs sugár, vegyél vissza a gázból, és ellenőrizd a vízbeömlőt, mielőtt a motor túlmelegszik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-013",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "multi",
		prompt: "Mit ellenőrzöl a motor indítása előtt?",
		options: [
			{
				id: "a",
				text: "Az üzemanyag mennyiségét és a motor üzemanyag-ellátását",
				correct: true,
			},
			{
				id: "b",
				text: "Az olajszintet és a hűtőrendszert",
				correct: true,
			},
			{
				id: "c",
				text: "Szabadon mozoghat-e a hajócsavar",
				correct: true,
			},
			{
				id: "d",
				text: "Előremenetben van-e a sebességváltó",
				correct: false,
			},
		],
		explanation:
			"Indítás előtt ellenőrizd az üzemanyagot, az olajat, a hűtést, az akkumulátort és azt, hogy nincs-e akadály a hajócsavarnál. A váltó üres állásban legyen.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-014",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Zárt térbe épített benzinmotorod van. Mit kell tenned indítás előtt?",
		options: [
			{
				id: "a",
				text: "Ventilátorral kiszellőztetni a motorteret",
				correct: true,
			},
			{
				id: "b",
				text: "Elzárni a tengervízszelepet",
				correct: false,
			},
			{
				id: "c",
				text: "Egy kevés üzemanyagot önteni a szívónyílásba",
				correct: false,
			},
			{
				id: "d",
				text: "Semmi különöset, elég elfordítani a kulcsot",
				correct: false,
			},
		],
		explanation:
			"A benzingőz nehezebb a levegőnél, ezért lent gyűlik össze. Egy indításkor keletkező szikra meggyújthatja. Először ventilátorral szellőztesd ki a motorteret.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-015",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Mit mutat a motorműszerfal nyomásmérője?",
		options: [
			{
				id: "a",
				text: "A hűtővíz hőmérsékletét",
				correct: false,
			},
			{
				id: "b",
				text: "Az olajnyomást",
				correct: true,
			},
			{
				id: "c",
				text: "Az akkumulátor feszültségét",
				correct: false,
			},
			{
				id: "d",
				text: "A fordulatszámot",
				correct: false,
			},
		],
		explanation:
			"A nyomásmérő a kenőolaj nyomását mutatja. A hőmérsékletet a hőmérő, a feszültséget a voltmérő, a fordulatszámot a fordulatszámmérő jelzi.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-016",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Épp most indítottad be a hideg motort. Hogyan haladsz, amíg bemelegszik?",
		options: [
			{
				id: "a",
				text: "Teljes gázzal, hogy hamarabb bemelegedjen",
				correct: false,
			},
			{
				id: "b",
				text: "Kíméletesen, nagy fordulatszám és teljes terhelés nélkül",
				correct: true,
			},
			{
				id: "c",
				text: "Fél órán át egyáltalán nem indulhatsz el",
				correct: false,
			},
		],
		explanation:
			"Hidegen a motor kenése még nem megfelelő, és az alkatrészek nem érték el az üzemi hőmérsékletet. Kíméletesen haladva szükségtelen kopás nélkül melegszik be.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-017",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Mire való a külmotor biztonsági zsinórja (vészleállító kapcsoló)?",
		options: [
			{
				id: "a",
				text: "Leállítja a motort, ha a vezető leesik vagy elmozdul a kormányállásból",
				correct: true,
			},
			{
				id: "b",
				text: "Sekély vízben megemelt helyzetben tartja a motort",
				correct: false,
			},
			{
				id: "c",
				text: "Tankoláskor földeli a motort",
				correct: false,
			},
			{
				id: "d",
				text: "Tartalék indítózsinórként használható",
				correct: false,
			},
		],
		explanation:
			"Rögzítsd a zsinórt a vezetőhöz. Ha a vezető a vízbe esik vagy eltávolodik a kormányállásból, a zsinór kihúzza a kapcsolót, a motor leáll, így a csónak nem száguld tovább vezető nélkül.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-018",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "multi",
		prompt: "Melyik jel utal motorhibára?",
		options: [
			{
				id: "a",
				text: "Az olajnyomás hirtelen esése",
				correct: true,
			},
			{
				id: "b",
				text: "A hőmérséklet folyamatos emelkedése",
				correct: true,
			},
			{
				id: "c",
				text: "A voltmérőn látható feszültségesés",
				correct: true,
			},
			{
				id: "d",
				text: "Egyenletes motorhang és állandó ellenőrző vízsugár",
				correct: false,
			},
		],
		explanation:
			"Ha az olajnyomás, a feszültség vagy a fordulatszám esik, vagy a hőmérséklet emelkedik, valami nincs rendben. Az egyenletes hang és az állandó vízsugár a rendes működés jele.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-019",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Emelkedik a motor hőmérséklete. Mi a helyes első lépés?",
		options: [
			{
				id: "a",
				text: "Gázt adni, hogy a szél jobban hűtse a motort",
				correct: false,
			},
			{
				id: "b",
				text: "Visszavenni a gázból, figyelni a hőmérsékletet, majd ellenőrizni a tengervíz-beömlőt",
				correct: true,
			},
			{
				id: "c",
				text: "Hideg tengervízzel leönteni a motort",
				correct: false,
			},
			{
				id: "d",
				text: "Megvárni, amíg megszólal a riasztás",
				correct: false,
			},
		],
		explanation:
			"Kisebb terhelésnél kevesebb hő keletkezik. A túlmelegedés gyakori oka a kopott járókerék, a zacskóval vagy algával eltömődött tengervíz-beömlő, illetve az elzárt szelep.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-020",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Az olajnyomás hirtelen szinte nullára esik. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Azonnal leállítod a motort",
				correct: true,
			},
			{
				id: "b",
				text: "Továbbmész a kikötőig, és ott ellenőrzöd",
				correct: false,
			},
			{
				id: "c",
				text: "Gázt adsz, hogy az olajszivattyú erősebben dolgozzon",
				correct: false,
			},
		],
		explanation:
			"Olajnyomás nélkül az alkatrészek kenés nélkül működnek, és hamar károsodnak. Állítsd le a motort, ellenőrizd az olajszintet, és keress szivárgást.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-021",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Egy régebbi kétütemű benzinmotor nehezen indul, és kihagy. Mit ellenőrzöl először?",
		options: [
			{
				id: "a",
				text: "A gyújtógyertyát, mert kétütemű motornál könnyen olajos és kormos lesz",
				correct: true,
			},
			{
				id: "b",
				text: "Befecskendező",
				correct: false,
			},
			{
				id: "c",
				text: "Az akkumulátor elektrolitszintjét",
				correct: false,
			},
			{
				id: "d",
				text: "A ballaszttartály szűrőjét",
				correct: false,
			},
		],
		explanation:
			"A kétütemű motor keverékében lévő olaj elolajosíthatja a gyújtógyertyát, így a gyertya nem ad megfelelő szikrát. Ilyen tüneteknél először a gyertyát ellenőrizd.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-022",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"A part közelében leállt a motorod, nem indul újra, és a szél a sziklák felé sodor. A vízmélység 6 m. Mi az első teendőd?",
		options: [
			{
				id: "a",
				text: "Horgonyt vetni, hogy ne sodródj a partra, majd megkeresni a hibát vagy segítséget kérni",
				correct: true,
			},
			{
				id: "b",
				text: "Szétszedni a motort, amíg meg nem találod a hibát",
				correct: false,
			},
			{
				id: "c",
				text: "A tengerbe ugrani és tolni a csónakot",
				correct: false,
			},
			{
				id: "d",
				text: "Megvárni, amíg magától eláll a szél",
				correct: false,
			},
		],
		explanation:
			"A legnagyobb veszély a megfeneklés, ezért először horgonnyal állítsd meg a csónakot. Ezután keresd meg nyugodtan a hibát, és szükség esetén kérj segítséget VHF-rádión (PAN PAN).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-023",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Üzemanyag ég a motortérben. Mit tilos tenned?",
		options: [
			{
				id: "a",
				text: "Elzárni az üzemanyag-ellátást",
				correct: false,
			},
			{
				id: "b",
				text: "Vízzel oltani a tüzet",
				correct: true,
			},
			{
				id: "c",
				text: "CO₂-vel vagy porral oltó készüléket használni",
				correct: false,
			},
			{
				id: "d",
				text: "Leállítani a motort",
				correct: false,
			},
		],
		explanation:
			"Az üzemanyag a vízen úszik. A víz szétteríti az üzemanyagot, és a tűz továbbterjed. Állítsd le a motort, zárd el az üzemanyag-ellátást és a nyílásokat, majd olts CO₂-vel vagy porral oltó készülékkel.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-024",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt: "Milyen áramot ad az akkumulátor?",
		options: [
			{
				id: "a",
				text: "Csak egyenáramot",
				correct: true,
			},
			{
				id: "b",
				text: "Csak váltakozó áramot",
				correct: false,
			},
			{
				id: "c",
				text: "Egyenáramot vagy váltakozó áramot, a kapcsoló állásától függően",
				correct: false,
			},
		],
		explanation:
			"Az akkumulátor csak egyenáramot ad. Ezért a VHF-rádió és a csónak többi berendezése egyenáramról működik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-025",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Két 12 V-os akkumulátort sorba kötsz (az egyik pozitív pólusát a másik negatív pólusához). Mennyi a feszültség?",
		options: [
			{
				id: "a",
				text: "12 V",
				correct: false,
			},
			{
				id: "b",
				text: "24 V",
				correct: true,
			},
			{
				id: "c",
				text: "6 V",
				correct: false,
			},
			{
				id: "d",
				text: "48 V",
				correct: false,
			},
		],
		explanation:
			"Soros kapcsolásnál a feszültségek összeadódnak: 12 V + 12 V = 24 V. Párhuzamos kapcsolásnál a feszültség 12 V marad, és a kapacitások adódnak össze.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-026",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Lecsökkent az ólomakkumulátor elektrolitszintje. Mivel töltöd fel?",
		options: [
			{
				id: "a",
				text: "Desztillált vízzel",
				correct: true,
			},
			{
				id: "b",
				text: "Tengervízzel",
				correct: false,
			},
			{
				id: "c",
				text: "Csapvízzel",
				correct: false,
			},
			{
				id: "d",
				text: "Új kénsavval",
				correct: false,
			},
		],
		explanation:
			"Az elektrolitból a víz párolog el, a sav megmarad. Ezért desztillált vizet tölts bele, amíg a szint körülbelül 1 cm-rel a lemezek fölé ér.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-027",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "true-false",
		prompt:
			"Az ólomakkumulátor töltés közben robbanásveszélyes gázt bocsáthat ki, ezért jól szellőző helyen kell tartani.",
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
			"Töltés közben hidrogén keletkezik, amely a levegővel robbanóképes elegyet alkot. A szellőztetés és a szikrák elkerülése megelőzi a robbanást.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-028",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Mit tesznek az utasok tankolás közben?",
		options: [
			{
				id: "a",
				text: "Kiszállnak, és csak a legénység marad a csónakon",
				correct: true,
			},
			{
				id: "b",
				text: "A csónakon maradnak, de nem dohányozhatnak",
				correct: false,
			},
			{
				id: "c",
				text: "A kabinban maradnak, zárt ajtók mögött",
				correct: false,
			},
		],
		explanation:
			"Tűz vagy robbanás esetén minél kevesebben legyenek a fedélzeten. Az utasok csak tankolás és a motortér kiszellőztetése után térjenek vissza.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-029",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "multi",
		prompt: "Mit kell tenned tankolás előtt?",
		options: [
			{
				id: "a",
				text: "Leállítani a motort",
				correct: true,
			},
			{
				id: "b",
				text: "Előkészíteni a tűzoltó készüléket",
				correct: true,
			},
			{
				id: "c",
				text: "Bezárni a fedélzeti nyílásokat",
				correct: true,
			},
			{
				id: "d",
				text: "Bekapcsolni a motortér ventilátorát, és alapjáraton hagyni a motort",
				correct: false,
			},
		],
		explanation:
			"A motort állítsd le, a tűzoltó készüléket készítsd elő, és zárd le a nyílásokat, hogy a gőzök ne jussanak be. A motort csak tankolás és szellőztetés után indítsd el.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-030",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Egy kevés üzemanyag ömlött a fedélzetre. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Vízzel a tengerbe mosom",
				correct: false,
			},
			{
				id: "b",
				text: "Száraz ronggyal vagy nedvszívó anyaggal felitatom, és a kijelölt helyen leadom",
				correct: true,
			},
			{
				id: "c",
				text: "Hagyom elpárologni",
				correct: false,
			},
			{
				id: "d",
				text: "Tisztítószert szórok rá és leöblítem",
				correct: false,
			},
		],
		explanation:
			"Öblítéssel az üzemanyag a tengerbe kerülne. Itasd fel, és add le hulladékként. A gőzt szellőztetéssel távolítsd el.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-031",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Befejezted a tankolást. Milyen sorrendben folytatod?",
		options: [
			{
				id: "a",
				text: "Kiszellőzteted a motorteret, elindítod a motort, majd beszállnak az utasok",
				correct: true,
			},
			{
				id: "b",
				text: "Beszállnak az utasok, elindítod a motort, majd menet közben szellőztetsz",
				correct: false,
			},
			{
				id: "c",
				text: "Elindítod a motort, beszállnak az utasok, szellőztetés nem szükséges",
				correct: false,
			},
		],
		explanation:
			"A gőzöket az indításkor keletkező első szikra előtt el kell távolítani. Az utasok utoljára szállnak be, amikor már biztos, hogy a motor rendben működik.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-032",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Mit teszel a motorból leengedett fáradt olajjal?",
		options: [
			{
				id: "a",
				text: "Edénybe gyűjtöd, és leadod a parton",
				correct: true,
			},
			{
				id: "b",
				text: "A parttól távol a tengerbe öntöd",
				correct: false,
			},
			{
				id: "c",
				text: "Az üzemanyaghoz kevered és elégeted",
				correct: false,
			},
			{
				id: "d",
				text: "A fenékvízbe öntöd",
				correct: false,
			},
		],
		explanation:
			"A csónakon kell lennie fáradtolaj-tároló edénynek. Olaj és más kőolajszármazék a parttól való távolságtól függetlenül nem kerülhet a tengerbe.",
		ruleRef:
			"MARPOL I. melléklet és Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-033",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Olaj szivárgott a csónakodból a tengerbe. Mi a helyes teendő?",
		options: [
			{
				id: "a",
				text: "Elhajózni, mielőtt valaki észreveszi",
				correct: false,
			},
			{
				id: "b",
				text: "Megszüntetni a szivárgást, körülhatárolni és felitatni a foltot, majd értesíteni a kikötőkapitányságot",
				correct: true,
			},
			{
				id: "c",
				text: "Tisztítószert szórni a foltra, hogy elsüllyedjen",
				correct: false,
			},
			{
				id: "d",
				text: "Motorral áthajtani a folton, hogy szétoszoljon",
				correct: false,
			},
		],
		explanation:
			"A csónakvezetőnek azonnal meg kell akadályoznia a szennyezés terjedését, és jelentenie kell az esetet a kapitányságnak, amely megszervezi az eltávolítást. A tisztítószer szétoszlatja az olajat a tengerben, de nem távolítja el.",
		ruleRef: "Pravilnik o brodicama i jahtama, 7. melléklet, 2. témakör",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-034",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "true-false",
		prompt:
			"Ha elég messze vagy a parttól, az olajos fenékvizet kiszivattyúzhatod a tengerbe.",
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
			"Az olaj a parttól való távolságtól függetlenül nem kerülhet a tengerbe. A fenékvízből itasd fel az olajat, és add le a kikötőben.",
		ruleRef: "MARPOL I. melléklet",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-035",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Hová kerül a tartályos csónak szennyvize (feketevize)?",
		options: [
			{
				id: "a",
				text: "A tartályban gyűlik, és a kikötő vagy jachtkikötő ürítőállomásán kell leadni",
				correct: true,
			},
			{
				id: "b",
				text: "Amint félig megtelik a tartály, a tengerbe engeded",
				correct: false,
			},
			{
				id: "c",
				text: "Az üzemanyaghoz keveredik, és elég a motorban",
				correct: false,
			},
		],
		explanation:
			"A tartályban gyűjtsd a szennyvizet, amíg le nem adod a parton. A háztartási szennyvizet tilos a tengerbe engedni.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4.1.16",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
