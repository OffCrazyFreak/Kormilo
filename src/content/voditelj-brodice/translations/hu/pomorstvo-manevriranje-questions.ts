import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "pomorstvo-manevriranje-001",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Miről ismered fel a legkönnyebben a pasara csónakot?",
		options: [
			{
				id: "a",
				text: "Egyenesen levágott, fartükrös tatjáról",
				correct: true,
			},
			{
				id: "b",
				text: "Lapos fenekéről és egyenes tatjáról",
				correct: false,
			},
			{
				id: "c",
				text: "Két hajótestéről",
				correct: false,
			},
			{
				id: "d",
				text: "Az orrhoz hasonló, hegyes tatjáról",
				correct: false,
			},
		],
		explanation:
			"A pasarának hegyes orra és egyenesen levágott, fartükrös tatja van. A gajeta és a leut tatja hegyes, a batana feneke lapos.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-002",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Melyik hagyományos csónaknak van lapos feneke és egyenes tatja?",
		options: [
			{
				id: "a",
				text: "Gajeta",
				correct: false,
			},
			{
				id: "b",
				text: "Batana",
				correct: true,
			},
			{
				id: "c",
				text: "Leut",
				correct: false,
			},
			{
				id: "d",
				text: "Guc",
				correct: false,
			},
		],
		explanation:
			"A batana lapos fenekű, egyenes tatú kis halászcsónak. A gajeta, a guc és a leut orra és tatja hegyes.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-003",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Miben különbözik a guc a gajetától?",
		options: [
			{
				id: "a",
				text: "Keskenyebb",
				correct: true,
			},
			{
				id: "b",
				text: "Fartükre van",
				correct: false,
			},
			{
				id: "c",
				text: "Lapos fenekű",
				correct: false,
			},
			{
				id: "d",
				text: "Mindig üvegszálas műanyagból készül",
				correct: false,
			},
		],
		explanation:
			"A guc alakja nagyon hasonlít a gajetáéhoz, hegyes az orra és a tatja, de keskenyebb.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-004",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Milyen anyagból készül ma leggyakrabban a csónak?",
		options: [
			{
				id: "a",
				text: "Üvegszálas műanyagból és fából",
				correct: true,
			},
			{
				id: "b",
				text: "Acélból és betonból",
				correct: false,
			},
			{
				id: "c",
				text: "Csak alumíniumból",
				correct: false,
			},
			{
				id: "d",
				text: "Csak gumiból",
				correct: false,
			},
		],
		explanation:
			"A leggyakoribb az üvegszálas műanyag és a fa. Kisebb csónak készül gumiból, továbbá alumíniumból, acélból és rétegelt lemezből is.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-005",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Mi a csónak merülése?",
		options: [
			{
				id: "a",
				text: "A gerinc és a vízvonal függőleges távolsága",
				correct: true,
			},
			{
				id: "b",
				text: "A fedélzet és a vízvonal távolsága",
				correct: false,
			},
			{
				id: "c",
				text: "A csónak legnagyobb szélessége",
				correct: false,
			},
			{
				id: "d",
				text: "A csónak súlya a rakománnyal együtt",
				correct: false,
			},
		],
		explanation:
			"A merülés azt mutatja, milyen mélyre merül a csónak. A gerinctől a vízvonalig mérjük. Ettől függ, milyen sekély vízben haladhatsz.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-006",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Hogyan mérjük a csónak testhosszát?",
		options: [
			{
				id: "a",
				text: "A hajótest legelső pontjától a leghátsóig, a kormánylapát és az orrsudár nélkül",
				correct: true,
			},
			{
				id: "b",
				text: "A vízvonal mentén",
				correct: false,
			},
			{
				id: "c",
				text: "A gerinctől a fedélzetig",
				correct: false,
			},
		],
		explanation:
			"A testhossz a hajótest legelső és leghátsó pontja közti távolság. A kormánylapát, az orrsudár és a tatplatform nem számít bele (Pravilnik, NN 13/20).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-007",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Hogyan oszd el helyesen a rakományt a csónakon?",
		options: [
			{
				id: "a",
				text: "A nehezebb tárgyakat alul, egyenletesen elosztva és rögzítve helyezd el",
				correct: true,
			},
			{
				id: "b",
				text: "A nehezebb tárgyakat felül, hogy könnyebb legyen elérni őket",
				correct: false,
			},
			{
				id: "c",
				text: "Mindent az orrba, hogy a csónak hamarabb siklásba jöjjön",
				correct: false,
			},
			{
				id: "d",
				text: "Mindent az egyik oldalra, hogy a legénység a másikon üljön",
				correct: false,
			},
		],
		explanation:
			"A súlypont legyen alacsonyan és középen. A nehéz rakományt alul, hosszában és keresztben egyenletesen oszd el, és rögzítsd, hogy ne csússzon el.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-008",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt:
			"Mi veszélyezteti leggyakrabban egy kis sport- vagy szabadidős csónak stabilitását?",
		options: [
			{
				id: "a",
				text: "Ha az emberek egyenetlenül helyezkednek el a csónakon",
				correct: true,
			},
			{
				id: "b",
				text: "Ha túl sok üzemanyag van a tartályban",
				correct: false,
			},
			{
				id: "c",
				text: "Ha a csónak lassan halad",
				correct: false,
			},
			{
				id: "d",
				text: "A hajótest színe",
				correct: false,
			},
		],
		explanation:
			"Kis csónakon az emberek adják a legnagyobb és legmozgékonyabb terhet. Ha mindenki az egyik oldalra megy vagy feláll, a csónak könnyen megdőlhet vagy felborulhat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-009",
		area: "pomorstvo-manevriranje",
		lesson: "konopi",
		level: "common",
		type: "true-false",
		prompt: "Cseréld ki a kötelet, ha elszakadt szálakat látsz rajta.",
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
			"Az elszakadt szálak gyengítik a kötelet, amely épp akkor szakadhat el, amikor a legnagyobb szükség van rá. Cseréld ki.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-010",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Melyik csomó ad a kötél végén olyan hurkot, amely terhelés alatt sem szorul össze?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "pasnjak",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Bulin",
				correct: true,
			},
			{
				id: "b",
				text: "Lapcsomó",
				correct: false,
			},
			{
				id: "c",
				text: "Nyolcas csomó",
				correct: false,
			},
			{
				id: "d",
				text: "Szorítónyolcas",
				correct: false,
			},
		],
		explanation:
			"A bulin tartós hurkot ad, amely nem csúszik és nem szorul össze, mégis könnyen kioldható. Kötélbakhoz rögzítésre és vízbe esett ember kiemelésére használható.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-011",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Melyik csomóval kötsz össze két egyforma vastag kötelet?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "muski",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Lapcsomóval",
				correct: true,
			},
			{
				id: "b",
				text: "Szorítónyolcassal",
				correct: false,
			},
			{
				id: "c",
				text: "Horgonycsomóval",
				correct: false,
			},
			{
				id: "d",
				text: "Nyolcas csomóval",
				correct: false,
			},
		],
		explanation:
			"A lapcsomó két egyforma vastag kötelet köt össze. Különböző vastagságú kötelekhez jobb a takácscsomó.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-012",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Egy vékony kötelet kell egy sokkal vastagabbhoz kötnöd. Melyik csomót választod?",
		options: [
			{
				id: "a",
				text: "Takácscsomó",
				correct: true,
			},
			{
				id: "b",
				text: "Lapcsomó",
				correct: false,
			},
			{
				id: "c",
				text: "Szorítónyolcas",
				correct: false,
			},
			{
				id: "d",
				text: "Nyolcas csomó",
				correct: false,
			},
		],
		explanation:
			"A takácscsomó eltérő vastagságú köteleknél is tart. A lapcsomó ilyen esetben könnyen meglazul.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-013",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Melyik csomóval akasztod gyorsan a korlátra a puffert?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "vrzni",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Szorítónyolcassal",
				correct: true,
			},
			{
				id: "b",
				text: "Takácscsomóval",
				correct: false,
			},
			{
				id: "c",
				text: "Lapcsomóval",
				correct: false,
			},
			{
				id: "d",
				text: "Horgonycsomóval",
				correct: false,
			},
		],
		explanation:
			"A szorítónyolcast gyorsan megkötheted oszlop, korlát vagy kötélbak körül, és könnyen igazíthatsz rajta, ezért jól használható a pufferhez.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-014",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Mire való a nyolcas csomó?",
		options: [
			{
				id: "a",
				text: "Megvastagítja a kötél végét, hogy ne csússzon át egy nyíláson vagy csigán",
				correct: true,
			},
			{
				id: "b",
				text: "Összeköt két kötelet",
				correct: false,
			},
			{
				id: "c",
				text: "A horgonyhoz rögzíti a kötelet",
				correct: false,
			},
			{
				id: "d",
				text: "Vágás nélkül rövidíti a kötelet",
				correct: false,
			},
		],
		explanation:
			"A nyolcas csomót a kötél legvégére kötöd. Megakadályozza, hogy a kötél vége átbújjon nyíláson, csigán vagy szemen.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-015",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Egyetlen jobbmenetű hajócsavarral hajtasz hátramenetben. Merre tér ki a tat?",
		options: [
			{
				id: "a",
				text: "Balra",
				correct: true,
			},
			{
				id: "b",
				text: "Jobbra",
				correct: false,
			},
			{
				id: "c",
				text: "Egyik irányba sem, egyenesen hátrafelé halad",
				correct: false,
			},
		],
		explanation:
			"A jobbmenetű hajócsavar hátramenetben balra viszi a tatot. A balmenetű jobbra viszi.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-016",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt: "Melyik oldallal könnyebb kikötni jobbmenetű hajócsavarral?",
		options: [
			{
				id: "a",
				text: "Bal oldallal",
				correct: true,
			},
			{
				id: "b",
				text: "Jobb oldallal",
				correct: false,
			},
			{
				id: "c",
				text: "Mindegy",
				correct: false,
			},
		],
		explanation:
			"A kikötés végén röviden hátramenetbe kapcsolsz. A jobbmenetű hajócsavar ilyenkor balra, a part felé húzza a tatot, ezért könnyebb bal oldallal kikötni.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-017",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "multi",
		prompt: "Melyek a csónakra ható külső erők?",
		options: [
			{
				id: "a",
				text: "Szél",
				correct: true,
			},
			{
				id: "b",
				text: "Tengeri áramlás",
				correct: true,
			},
			{
				id: "c",
				text: "Hajócsavar",
				correct: false,
			},
			{
				id: "d",
				text: "Hullámok",
				correct: true,
			},
		],
		explanation:
			"A külső erők a szél, az áramlás, a hullámok és a sekély víz hatása. A hajócsavart, a kormányt, a horgonyt és a köteleket a vezető kezeli. Ezek a belső erők eszközei.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-018",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt:
			"Melyik kötelekkel szokás a csónakot a parttal párhuzamosan kikötni?",
		options: [
			{
				id: "a",
				text: "Orrkötéllel, tatkötéllel és rugókötéllel",
				correct: true,
			},
			{
				id: "b",
				text: "Egyetlen orrkötéllel",
				correct: false,
			},
			{
				id: "c",
				text: "Horgonykötéllel és vontatókötéllel",
				correct: false,
			},
			{
				id: "d",
				text: "Két tatkötéllel",
				correct: false,
			},
		],
		explanation:
			"Az orrkötél és a tatkötél a part mellett tartja a csónakot. A rugókötél megakadályozza, hogy előre vagy hátra csússzon.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-019",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Mi a tat felőli kikötés (četverovez)?",
		options: [
			{
				id: "a",
				text: "A tatot a parthoz kötöd, az orrot horgony vagy bója tartja",
				correct: true,
			},
			{
				id: "b",
				text: "Oldalirányú kikötés négy kötéllel",
				correct: false,
			},
			{
				id: "c",
				text: "Négy csónak egymás mellé kötése",
				correct: false,
			},
			{
				id: "d",
				text: "Horgonyzás négy horgonnyal",
				correct: false,
			},
		],
		explanation:
			"Tat felőli kikötéskor a tatot a parthoz kötöd, az orrot horgony vagy kikötőbója (mooring) tartja. Így több hajó fér el ugyanazon a partszakaszon.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-020",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Hogyan közelítsd meg a partot szeles időben?",
		options: [
			{
				id: "a",
				text: "Lassan, lehetőleg orral a szél felé",
				correct: true,
			},
			{
				id: "b",
				text: "Gyorsan, hogy a szél ne tudja elsodorni a csónakot",
				correct: false,
			},
			{
				id: "c",
				text: "Hátszélben, teljes gázzal",
				correct: false,
			},
			{
				id: "d",
				text: "Oldallal a szél felé",
				correct: false,
			},
		],
		explanation:
			"Orral a szélbe fordulva a csónak nyugodtabban áll, és jobban irányítható. Lassú megközelítéskor van időd javítani, ha hibázol.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-021",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Milyen tengerfenék a legjobb horgonyzáshoz?",
		options: [
			{
				id: "a",
				text: "Iszapos és homokos",
				correct: true,
			},
			{
				id: "b",
				text: "Köves",
				correct: false,
			},
			{
				id: "c",
				text: "Kavicsos",
				correct: false,
			},
			{
				id: "d",
				text: "Sziklás",
				correct: false,
			},
		],
		explanation:
			"A puha, iszapos vagy homokos fenékbe a horgony jól beássa magát, és megtartja a csónakot. A köves fenék a legrosszabb. A kavicsos csak nyugodt időben tart.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-022",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"Nyugodt körülmények között horgonyzol 5 m mély vízben. A lánc az orrnál 1 m-rel a vízszint felett fut ki. Körülbelül mennyi láncot engedsz ki?",
		options: [
			{
				id: "a",
				text: "6 m",
				correct: false,
			},
			{
				id: "b",
				text: "18 és 24 m között",
				correct: true,
			},
			{
				id: "c",
				text: "Körülbelül 60 m",
				correct: false,
			},
			{
				id: "d",
				text: "Pontosan 10 m",
				correct: false,
			},
		],
		explanation:
			"Add össze az 5 m vízmélységet és az 1 m orrmagasságot. Nyugodt körülmények között a 6 m 3-4-szerese 18 és 24 m közé esik. Szélben hosszabb lánccal számolj.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-023",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Hogyan közelítsd meg a horgonyzóhelyet?",
		options: [
			{
				id: "a",
				text: "Lassan, orral a szél vagy az áramlás felé, majd a horgony leengedése után haladj hátramenetben",
				correct: true,
			},
			{
				id: "b",
				text: "Teljes sebességgel, és menet közben dobd ki a horgonyt",
				correct: false,
			},
			{
				id: "c",
				text: "Hátszélben, hogy a szél odasodorjon",
				correct: false,
			},
		],
		explanation:
			"A széllel vagy az áramlással szemben közelíts, állítsd meg a csónakot, és engedd le a horgonyt. Ezután a szél vagy a lassú hátramenet eltávolít a horgonytól, amely beássa magát.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-024",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"Mekkora annak a körnek a sugara, amelyben a lehorgonyzott csónak elfordulhat?",
		options: [
			{
				id: "a",
				text: "A horgony és a tat távolsága",
				correct: true,
			},
			{
				id: "b",
				text: "A vízmélység",
				correct: false,
			},
			{
				id: "c",
				text: "A csónak hossza",
				correct: false,
			},
			{
				id: "d",
				text: "A lánc hosszának fele",
				correct: false,
			},
		],
		explanation:
			"A csónak teljes kört fordulhat a horgony körül. A kör sugara a horgonytól a tatig ér. A körön belül nem lehet más jármű vagy sekély rész.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-025",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Nyugodt tengeren horgonyozhatsz tenger alatti kábel fölött.",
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
			"Tenger alatti kábelek és csővezetékek fölött mindig tilos a horgonyzás, mert a horgony károsíthatja őket.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-026",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Erős szélben több láncot engedj ki, mint szép időben.",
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
			"A hosszabb lánc vízszintesebben húzza a horgonyt a fenéken, így az jobban tart. Nyugodt körülmények között a fenék és az orr közötti függőleges távolság 3-4-szerese a kiindulópont.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-027",
		area: "pomorstvo-manevriranje",
		lesson: "plovidba-po-nevremenu",
		level: "B",
		type: "single",
		prompt: "Hogyan vezesd a kis csónakot nagy hullámokban?",
		options: [
			{
				id: "a",
				text: "Csökkentett sebességgel, az orrot kis szögben fordítva a hullámok felé",
				correct: true,
			},
			{
				id: "b",
				text: "Úgy, hogy a hullám közvetlenül oldalról érje",
				correct: false,
			},
			{
				id: "c",
				text: "Teljes sebességgel, hogy minél hamarabb átjuss",
				correct: false,
			},
			{
				id: "d",
				text: "Leállított motorral várakozva",
				correct: false,
			},
		],
		explanation:
			"A csónak az orrát kis szögben érő hullámokat viseli a legjobban. Az oldalról érkező hullám a legveszélyesebb, mert kibillentheti vagy felboríthatja a csónakot.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-028",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt: "Valaki a jobb oldalról a vízbe esett. Mit teszel azonnal?",
		options: [
			{
				id: "a",
				text: "A kormányt egészen jobbra, az esés oldala felé fordítod",
				correct: true,
			},
			{
				id: "b",
				text: "A kormányt balra, a vízbe esett embertől elfordítod",
				correct: false,
			},
			{
				id: "c",
				text: "Azonnal hátramenetbe kapcsolsz a vízbe esett ember felé",
				correct: false,
			},
			{
				id: "d",
				text: "Gázt adsz, és egyenesen továbbhajózol",
				correct: false,
			},
		],
		explanation:
			"Ha az esés oldala felé fordítod a kormányt, a tat és a hajócsavar eltávolodik az embertől. Csak ezután lassíts, és körívben fordulj vissza.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-029",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "multi",
		prompt: "Mit teszel az első pillanatokban, ha valaki a vízbe esik?",
		options: [
			{
				id: "a",
				text: "Mentőgyűrűt vagy más úszó tárgyat dobsz neki",
				correct: true,
			},
			{
				id: "b",
				text: "Valaki folyamatosan figyeli, és kézzel mutatja, merre van",
				correct: true,
			},
			{
				id: "c",
				text: "Mindenki utána ugrik a vízbe",
				correct: false,
			},
			{
				id: "d",
				text: "Lassítasz, és körívben visszafordulsz",
				correct: true,
			},
		],
		explanation:
			"A gyűrű segít a felszínen maradni, a kijelölt megfigyelő szemmel tartja az embert, a körívvel pedig visszatérsz az esés helyéhez. Ha utána ugrasz, már ketten lesznek a vízben.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-030",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt: "Odaértél a vízbe esett emberhez. Mit teszel, mielőtt kiemelnéd?",
		options: [
			{
				id: "a",
				text: "Leállítod a motort, vagy üresbe kapcsolsz",
				correct: true,
			},
			{
				id: "b",
				text: "Gázt adsz, hogy nyugodtan álljon a csónak",
				correct: false,
			},
			{
				id: "c",
				text: "A tatot a vízben lévő ember felé fordítod",
				correct: false,
			},
		],
		explanation:
			"A forgó hajócsavar súlyosan megsebesítheti a vízben lévő embert. Kiemeléskor állítsd le a motort, vagy kapcsolj üresbe.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-031",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Hogy hívják azt a manővert, amellyel a nagy hajók visszafordulnak a vízbe esett emberért?",
		options: [
			{
				id: "a",
				text: "Williamson-forduló",
				correct: true,
			},
			{
				id: "b",
				text: "Egyszerű forduló",
				correct: false,
			},
			{
				id: "c",
				text: "Tat felőli kikötés",
				correct: false,
			},
			{
				id: "d",
				text: "Rugókötél",
				correct: false,
			},
		],
		explanation:
			"A csónak egyszerűen körívben fordul vissza. A nagy hajóknak több hely kell, ezért Williamson-fordulót végeznek.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-032",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "true-false",
		prompt:
			"A csónak kormánya hátramenetben ugyanolyan jól működik, mint előremenetben.",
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
			"Előremenetben a hajócsavar vízsugara a kormánylapátra áramlik, és erősíti a hatását. Hátramenetben ez a vízsugár nem éri a kormánylapátot, ezért a kormány alig hat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-033",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt: "Kétmotoros csónakod van. Hogyan fordulsz vele helyben jobbra?",
		options: [
			{
				id: "a",
				text: "A bal oldali motor előre, a jobb oldali hátra hajt",
				correct: true,
			},
			{
				id: "b",
				text: "A jobb oldali motor előre, a bal oldali hátra hajt",
				correct: false,
			},
			{
				id: "c",
				text: "Mindkét motor hátra hajt",
				correct: false,
			},
			{
				id: "d",
				text: "Mindkét motor előre hajt, a kormányt jobbra fordítod",
				correct: false,
			},
		],
		explanation:
			"A bal oldali hajócsavar előrenyomja a bal oldalt, a jobb oldali hátrahúzza a jobb oldalt, így a csónak szinte helyben jobbra fordul.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-034",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Mi igaz a bulinra?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "pasnjak",
			},
		},
		options: [
			{
				id: "a",
				text: "A hurok nem szorul össze, és könnyen kioldható",
				correct: true,
			},
			{
				id: "b",
				text: "Két egyforma vastag kötelet köt össze, és terhelés alatt megszorul",
				correct: false,
			},
			{
				id: "c",
				text: "Csak arra szolgál, hogy a kötél ne fusson át a csigán",
				correct: false,
			},
			{
				id: "d",
				text: "Terhelés alatt annyira megszorul, hogy nem lehet kioldani",
				correct: false,
			},
		],
		explanation:
			"A bulin jól tartó hurok, amely nem csúszik meg és nem szorul össze. Tehermentesítés után könnyű kibontani. A vizsgán gyakran ezt kérik, ezért gyakorold, amíg rá sem kell nézned kötés közben.",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
