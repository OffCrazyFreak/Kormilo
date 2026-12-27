import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "tipovi-brodica",
		area: "pomorstvo-manevriranje",
		order: 1,
		title: "Csónaktípusok és építés",
		summary:
			"Pasara, gajeta, leut és társaik. Miről ismered fel őket, és milyen anyagból készülnek?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A csónakokat többféleképpen csoportosíthatod:\n\n- **Rendeltetés szerint**: magánhasználatú, üzleti célú, közcélú.\n- **Hajtás szerint**: evezős, vitorlás, motoros.\n- **Testforma szerint**: vízkiszorításos (a vízen áthalad), sikló (kiemelkedik, és a vízfelszínen siklik), katamarán.\n- **Típus szerint**, ide tartoznak a hagyományos horvát csónakok.",
			},
			{
				type: "table",
				level: "B",
				caption: "Hagyományos csónaktípusok",
				columns: ["Típus", "Miről ismered fel?"],
				rows: [
					[
						"Pasara",
						"egyenesen levágott, fartükrös tat és hegyes orr. Gyakori kirándulócsónak.",
					],
					["Gajeta", "hegyes orrú és tatú, széles, stabil halászcsónak"],
					["Guc", "a gajetához hasonló, de keskenyebb"],
					["Leut", "hegyes orr és tat, az orron kiálló nyúlvány (rilo)"],
					["Batana", "lapos fenekű, egyenes tatú kis halászcsónak"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-types",
				caption:
					"Csónaktípusok: érints meg egy típust, és hasonlítsd össze a hajótestet oldal- és felülnézetben.",
				props: {
					type: "gajeta",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ide tartoznak még a **sikló motorcsónakok**, a **vízi robogók** és a **vitorlások**.\n\n**Anyagok:** a leggyakoribb az **üvegszálas műanyag** és a **fa**. A kisebb csónakok készülhetnek **gumiból** (a gumicsónaknak sokszor merev a feneke, az oldalán pedig légkamrák vannak), továbbá alumíniumból, acélból és vízálló rétegelt lemezből.\n\nA facsónakok deszkáit egymás mellé vagy átfedéssel illesztik, a gumicsónakokat ragasztással készítik.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"A pasara tatja egyenesen levágott, fartükrös.",
					"A gajeta és a leut orra és tatja hegyes.",
					"A batana feneke lapos.",
					"A leggyakoribb anyag az üvegszálas műanyag és a fa.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-001",
			},
		],
		cheatSheet: [
			"Pasara: fartükör a tatnál.",
			"Gajeta: hegyes orr és tat, széles test.",
			"Guc: keskenyebb gajeta. Leut: kiálló nyúlvány az orron.",
			"Batana: lapos fenék, egyenes tat.",
			"Anyagok: üvegszálas műanyag, fa, gumi, alumínium.",
		],
		source: "original",
	},
	{
		slug: "dimenzije-i-stabilnost",
		area: "pomorstvo-manevriranje",
		order: 2,
		title: "Méretek és stabilitás",
		summary:
			"Hossz, szélesség, magasság és merülés. Miért fontos a helyes rakodás?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Fő méretek",
				columns: ["Méret", "Mit mér?"],
				rows: [
					[
						"Testhossz",
						"a hajótest legelső pontjától a leghátsóig, kormánylapát, orrsudár és tatplatformok nélkül",
					],
					["Szélesség", "a legnagyobb távolság a két oldal között"],
					["Magasság", "a gerinctől a fedélzetig vagy az oldal felső pereméig"],
					[
						"Merülés",
						"a gerinctől a vízvonalig, vagyis milyen mélyre merül a csónak",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-dimensions",
				caption: "A csónak hossza, szélessége, magassága és merülése",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **stabilitás** a csónak képessége arra, hogy magától visszatérjen függőleges helyzetbe, miután hullám, szél vagy hirtelen fordulás megdöntötte.\n\nKis csónaknál a stabilitást leginkább az veszélyezteti, ha **az emberek az egyik oldalra húzódnak**, vagy egyszerre felállnak. Az elcsúszó rakomány ugyanígy veszélyes.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Rakodás:\n\n- Egyenletesen oszd el a rakományt hosszában és keresztben.\n- A **nehezebb tárgyakat alulra**, a könnyebbeket föléjük tedd.\n- Rögzítsd a rakományt, hogy ne mozdulhasson el.\n- A lajstromokmányban megadottnál több embert vagy rakományt ne vigyél.\n\nAz üzleti célú csónakok mindkét oldalára **terhelési vízvonalat** festenek. Ha a jel víz alá kerül, a csónak túl van terhelve.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Veszélyes, kényelmetlen és több üzemanyagot fogyaszt, ha a csónak az egyik oldalára dől, vagy az orra túl mélyen van, esetleg túl magasra emelkedik. Indulás előtt úgy ültesd le az embereket, hogy a csónak egyenesen álljon.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"A merülés a gerinc és a vízvonal közötti távolság.",
					"A nehéz tárgyakat alul, középen helyezd el.",
					"Kis csónaknál az a legveszélyesebb, ha mindenki az egyik oldalon van.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-005",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-007",
			},
		],
		cheatSheet: [
			"Méretek: hossz, szélesség, magasság, merülés.",
			"Stabilitás: a csónak magától visszaáll egyenes helyzetbe.",
			"A rakomány kerüljön alulra, egyenletesen elosztva és rögzítve.",
			"Az üzleti célú csónak mindkét oldalán terhelési vízvonal van.",
		],
		source: "original",
	},
	{
		slug: "konopi",
		area: "pomorstvo-manevriranje",
		order: 3,
		title: "Kötelek és gondozásuk",
		summary:
			"Miből készülnek a kötelek, hogyan tárold őket, és mikor kell cserélned?",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A csónakon kötél kell a kikötéshez, a horgonyzáshoz, a vontatáshoz és a mentéshez. Ma szinte minden kötél **műszálból** készül. Erősek, nem rothadnak, és kevés vizet szívnak fel. Sok kötél úszik is, így nem kerül a hajócsavarba.\n\n**Acélsodronyt** halász- és teherhajókon, valamint vitorlásokon láthatsz. A növényi rostból készült kötél ritka, mert rothad.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A kötél gondozása:\n\n- Tartsd távol a **naptól**, mert az UV-sugárzás gyengíti a szálakat.\n- Tárolás előtt öblítsd le és szárítsd meg.\n- Ne húzd át éles peremen.\n- Tekerd fel, hogy ne gubancolódjon össze.\n\nHa **szakadt szálakat**, kopott részt vagy kemény, repedezett szakaszt látsz, cseréld ki a kötelet.",
			},
			{
				type: "remember",
				level: "common",
				title: "Jegyezd meg",
				items: [
					"Ma a kötelek általában műszálból készülnek.",
					"A napfény és a súrlódás károsítja leginkább a kötelet.",
					"Ha szakadt szálakat látsz, cseréld ki a kötelet.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-009",
			},
		],
		cheatSheet: [
			"A műszálas kötél erős, és nem rothad.",
			"Acélsodrony: halász- és teherhajók, valamint vitorlások.",
			"Védd a kötelet a naptól és az éles peremektől.",
			"Szakadt szálaknál azonnal cseréld ki a kötelet.",
		],
		source: "original",
	},
	{
		slug: "uzlovi",
		area: "pomorstvo-manevriranje",
		order: 4,
		title: "Csomók, amelyeket ismerned kell",
		summary:
			"Bulin, lapcsomó, takácscsomó, szorítónyolcas, horgonycsomó és nyolcas csomó. Hogyan kötöd meg őket, és mire valók?",
		level: "common",
		minutes: 9,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A vizsgán valószínűleg egy vagy két csomót kell kötnöd, leggyakrabban **bulint**. A jó hajóscsomó terhelés alatt tart, tehermentesen pedig könnyen kioldható.\n\nKét kifejezés, amelyet hallhatsz: a **szabad vég** az a kötélvég, amellyel kötsz, az **álló rész** pedig a kötél többi része.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Bulin lépésről lépésre",
				props: {
					knot: "pasnjak",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Bulin négy lépésben",
				markdown:
					'1. Az álló részen készíts egy kis hurkot ("lyukat"). A szabad vég felőli rész az álló rész fölött legyen.\n2. A szabad véget alulról felfelé bújtasd át a lyukon.\n3. Vezesd a véget az álló rész mögött.\n4. A véget bújtasd vissza ugyanazon a lyukon lefelé, majd húzd meg.\n\nÍgy jegyezheted meg: a nyúl kijön a lyukból, megkerüli a fát, és visszabújik.',
			},
			{
				type: "table",
				level: "common",
				caption: "Melyik csomó mire jó?",
				columns: ["Csomó", "Mire való?"],
				rows: [
					[
						"Bulin",
						"a kötél végén olyan erős hurkot ad, amely nem szorul össze. Kötélbakhoz rögzítésre és mentésre használható.",
					],
					["Lapcsomó", "két egyforma vastag kötelet köt össze"],
					[
						"Takácscsomó",
						"két eltérő vastagságú kötelet köt össze, vagy egy kötelet a zászló hurkához rögzít",
					],
					[
						"Szorítónyolcas",
						"gyors rögzítés oszlophoz, korláthoz vagy kötélbakhoz, például a puffer felakasztásához",
					],
					[
						"Horgonycsomó",
						"a kötelet a horgony karikájához (szeméhez) vagy a horgonylánc seklijéhez rögzíti",
					],
					[
						"Nyolcas csomó",
						"megvastagítja a kötél végét, hogy ne csússzon át a csigán vagy a nyíláson",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Hasonlítsd össze a lapcsomót, a takácscsomót és a szorítónyolcast.",
				props: {
					knot: "muski",
					compare: ["muski", "zastavni", "vrzni"],
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					'A lapcsomónál a jobb véget vezesd át a bal fölött, majd a balt a jobb fölött. Ha mindkétszer ugyanazt a véget vezeted át ugyanarra az oldalra, a könnyen meglazuló "kofacsomót" kapod. A szorítónyolcas változó terhelés mellett megcsúszhat. Hosszabb kikötéshez biztosítsd még egy félcsomóval.',
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Takácscsomó lépésről lépésre. A vastagabb kötélen hajlíts fület, a vékonyabbal kerüld meg.",
				props: {
					knot: "zastavni",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Szorítónyolcas lépésről lépésre",
				props: {
					knot: "vrzni",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Nyolcas csomó lépésről lépésre",
				props: {
					knot: "osmica",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Horgonycsomó lépésről lépésre. Akkor is tart, ha a kötél felváltva feszül és lazul.",
				props: {
					knot: "sidreni",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Horgonycsomó négy lépésben",
				markdown:
					"1. A szabad véget **kétszer** húzd át a horgonykarikán vagy a lánc seklijén. A második menetet hagyd kissé lazán.\n2. Vezesd át a véget az álló rész fölött, és bújtasd át **mindkét menet alatt**. Ez az első félcsomó.\n3. Vezesd a véget még egyszer az álló rész köré, majd húzd át az így létrejött hurkon. Ez a második félcsomó.\n4. Húzd meg, és a szabad véget kösd vékony kötéllel az álló részhez, mert a horgonyt nem kell naponta kioldani.\n\nGyakorold igazi kötélen, amíg biztosan meg tudod kötni.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Leggyakrabban a lapcsomót, a bulint, a szorítónyolcast és a takácscsomót kérik. Gyakorold mellettük a nyolcas csomót, a bójakarikához való csomót, a horgonycsomót és a szorítócsomót.",
			},
			{
				type: "remember",
				level: "common",
				title: "Jegyezd meg",
				items: [
					"Bulin: hurok, amely nem szorul össze.",
					"Lapcsomó: két egyforma kötél. Takácscsomó: két különböző vastagságú kötél.",
					"Szorítónyolcas: gyors kötés oszlophoz vagy pufferhez. Horgonycsomó: a kötél rögzítése a horgonyhoz.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-010",
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-012",
			},
		],
		cheatSheet: [
			"Bulin: rögzített méretű hurok, gyakori vizsgafeladat.",
			"Lapcsomó: két azonos vastagságú kötélhez.",
			"Takácscsomó: két eltérő vastagságú kötélhez.",
			"Szorítónyolcas: gyors rögzítés oszlophoz vagy pufferhez.",
			"Horgonycsomó: két menet a horgonykarikán át, két félcsomó, a szabad vég rögzítve.",
			"Nyolcas csomó: a kötél vége nem csúszik át.",
		],
		source: "original",
	},
	{
		slug: "sile-vijak-kormilo",
		area: "pomorstvo-manevriranje",
		order: 5,
		title: "A csónakra ható erők, a hajócsavar és a kormány",
		summary:
			"Mi mozgatja a csónakot, és hogyan téríti ki a hajócsavar a tatot hátramenetben?",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Manőverezéskor kétféle erő hat a csónakra:\n\n- **Külső erők**: a szél, az áramlás, a hullámok és a sekély víz hatása.\n- **Belső erők**, amelyekre hatással vagy: a hajócsavar, a kormány, a horgony és a kötelek hatása.\n\nHasználd ki a külső erőket, ha segítenek, és mérsékeld a hatásukat, ha zavarnak.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **kormánylapát** az átáramló víztől hat. Előremenetben a hajócsavar vízsugara a lapátra áramlik, és a csónak jól reagál. **Hátramenetben** a kormány szinte hatástalan.\n\nA hagyományos kormánylapát mindkét irányba körülbelül 35 fokig fordítható.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**A tat kitérése.** Az előremenetben jobbra forgó hajócsavart **jobbmenetűnek** hívjuk. Hátramenetben **balra** viszi a tatot. A balmenetű hajócsavar hátramenetben jobbra viszi a tatot.\n\nEzért jobbmenetű hajócsavarral könnyebb **bal oldallal** kikötni. A végén egy rövid hátramenet megállítja a csónakot, és a part felé húzza a tatot.",
			},
			{
				type: "visual",
				level: "B",
				visual: "propeller-walk",
				caption:
					"Válts hajócsavart és menetirányt, és figyeld meg, merre tér ki a tat.",
				props: {
					propeller: "desnokretni",
					gear: "krmom",
				},
			},
			{
				type: "example",
				level: "B",
				title: "Két motor",
				markdown:
					"Két hajócsavar általában kifelé forog, így a két kitérítő hatás kioltja egymást. Helyben balra forduláshoz **a jobb oldali motort előremenetbe, a bal oldalit hátramenetbe** kapcsold. Jobbra fordulásnál fordítva járj el.\n\nEgyes csónakoknak **orrsugárkormányuk** (bow thruster) van. Az orrban lévő kis hajócsavar jobbra vagy balra tolja az orrot.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Külső erők: szél, áramlás, hullámok és a sekély víz hatása.",
					"Hátramenetben gyenge a kormány hatása.",
					"Jobbmenetű hajócsavar hátramenetben balra viszi a tatot, ezért bal oldallal köss ki.",
					"Két motorral jobbra forduláskor a bal motor előre, a jobb hátra hajt.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-015",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-016",
			},
		],
		cheatSheet: [
			"Külső erők: szél, áramlás, hullámok és a sekély víz hatása.",
			"Belső erők: a hajócsavar, a kormány, a horgony és a kötelek hatása.",
			"Jobbmenetű hajócsavarnál hátramenetben a tat balra tér ki.",
			"Könnyebb a hajócsavar forgásirányával ellentétes oldallal kikötni.",
			"Két hajócsavarral jobbra fordulás: bal előre, jobb hátra.",
		],
		source: "original",
	},
	{
		slug: "pristajanje-i-vez",
		area: "pomorstvo-manevriranje",
		order: 6,
		title: "Kikötési manőverek",
		summary:
			"Hogyan készülj elő, közelítsd meg a partot, és köss ki három kötéllel vagy tattal a part felé?",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Kikötés előtt időben készíts elő mindent. A **puffereket** arra az oldalra akaszd, amellyel kikötsz, a köteleket készítsd ki az orrhoz és a tathoz, és mondd meg a legénységnek, kinek mi a dolga. Senki ne ugorjon partra, amíg a csónak meg nem állt.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Lassan**, kis gázzal közelíts. Kis sebességnél van időd javítani a hibán. Amikor lehet, **orral a szél vagy az áramlás felé** közelíts. Így könnyebb egy helyben maradni és irányítani a csónakot.\n\nHa a part felől vagy a part felé erős szél fúj, és nem tudsz biztonságosan közelíteni, fordulj meg a horgonyon, majd köss ki tattal.",
			},
			{
				type: "table",
				level: "B",
				caption: "Kötelek a parttal párhuzamos kikötéshez",
				columns: ["Kötél", "Mire való?"],
				rows: [
					["Orrkötél", "a part mellett tartja az orrot"],
					["Tatkötél", "a part mellett tartja a tatot"],
					[
						"Rugókötél",
						"megakadályozza, hogy a csónak előre vagy hátra csússzon a part mentén",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Kikötési módok:\n\n- **Oldallal** a parthoz vagy másik járműhöz.\n- **Tattal a part felé (četverovez)**: a tatot a parthoz kötöd, az orrot horgony vagy kikötőbója (mooring) tartja. Így több hajó fér el ugyanazon a partszakaszon. A horvát kikötőkben és jachtkikötőkben ez a leggyakoribb kikötési mód.\n\nKifutáskor használd együtt a motort, a kormányt és a köteleket. Rugókötéllel például eltávolíthatod a csónak orrát vagy tatját a parttól.",
			},
			{
				type: "visual",
				level: "B",
				visual: "mooring-lines",
				caption: "Válts az oldallal és a tattal kikötés között.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Mielőtt megközelíted a partot, készítsd elő a puffereket és a köteleket.",
					"Lassan közelíts, lehetőleg orral a szél felé.",
					"Oldallal kikötés: orrkötél, tatkötél és rugókötél.",
					"Tat felőli kikötés: a tat a partnál, az orr horgonyon vagy bóján.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-018",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-019",
			},
		],
		cheatSheet: [
			"Már megközelítés előtt legyenek készen a pufferek és a kötelek.",
			"Lassan közelíts, orral a szél vagy az áramlás felé.",
			"Három kötél: orrkötél, tatkötél és rugókötél.",
			"Tat felőli kikötés: a tat a partnál, az orr horgonyon vagy rögzített kikötőkötélen.",
		],
		source: "original",
	},
	{
		slug: "sidrenje",
		area: "pomorstvo-manevriranje",
		order: 7,
		title: "Horgonyzás",
		summary:
			"Hol horgonyozhatsz, mekkora tömegű horgonyra és mennyi láncra van szükséged, és hogyan ellenőrizd, hogy tart-e a horgony?",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A horgonynak három dolgot kell tudnia: **jól beássa magát**, **jól tart**, és **könnyen felhúzható**.\n\nEzért számít, milyen a fenék:\n\n- **Iszap és homok**: a legjobb. A horgony jól beássa magát.\n- **Kavics**: gyengébben tart. Csak nyugodt időben megfelelő.\n- **Kő**: a legrosszabb. A horgony nem tart, vagy beszorul.\n\nA fenék fajtáját a tengeri térképen találod (M, P, Š, K betűk).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Mennyi láncot vagy kötelet engedj ki?** Mérd meg a függőleges távolságot a fenéktől addig a pontig, ahol a lánc vagy a kötél kifut az orrnál. Ehhez add össze a vízmélységet és ennek a pontnak a víz feletti magasságát. Nyugodt körülmények között **ennek a távolságnak a 3-4-szerese** lehet a kiindulópont. A hosszt igazítsd a szélhez, a hullámzáshoz, az áramláshoz, a vízszint változásához, a mederfenékhez és a felszereléshez. Ha fúj a szél, szél várható, vagy éjszakára maradsz, hosszabb lánccal vagy kötéllel számolj.\n\nPélda: 5 m vízmélységnél és 1 m orrmagasságnál 6 m-rel számolj. Ennek a 3-4-szerese 18 és 24 m közötti lánchossz.\n\nGondolj a **lengőkörre** is. A csónak a horgony körül fordulhat, ebben a körben a sugár a horgonytól a tatig ér. A körön belül nem lehet másik hajó vagy sekély rész.",
			},
			{
				type: "visual",
				level: "B",
				visual: "anchoring-scope",
				caption:
					"Állítsd be a mélységet, és figyeld meg, mennyi láncra van szükség, és hogyan fordul a csónak a horgony körül.",
				props: {
					depth: 5,
				},
			},
			{
				type: "example",
				level: "B",
				title: "A horgonyzás lépései",
				markdown:
					"1. Ellenőrizd a térképen a feneket, a mélységet és a tilalmakat (kábelek, csővezetékek).\n2. Lassan, **széllel vagy áramlással szemben** közelítsd meg a horgonyzóhelyet (az orr nézzen feléjük).\n3. Állítsd meg a csónakot, és **engedd le** a horgonyt. Ne dobd ki.\n4. Hagyd, hogy a szél hátrasodorjon, és közben engedj a láncból.\n5. Lassan menj hátra, hogy a horgony beássa magát.\n6. Jegyezz meg két tájékozódási pontot a parton. Időnként ellenőrizd, hogy nem mozdultál-e el.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ne horgonyozz **kábelek és csővezetékek** fölött (lásd a Térképjelek leckét), hajóutakon és olyan helyen, ahol tilos a horgonyzás. A csónakot rendszerint egy horgonnyal horgonyozd le, hogy ne gubancolódjanak össze a láncok.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ismert horgonytípus a **Danforth** (lapos, két széles karral, homokra és iszapra jó), a **Hall** (mozgatható karok, nagyobb hajókhoz) és a **négyágú csáklyahorgony** (mačak, kis csónakokhoz).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"A horgony legkisebb tömege a testhossz szerint (Pravilnik, NN 13/20, 4.1.1-1. táblázat)",
				columns: ["Testhossz", "Főhorgony", "Segédhorgony"],
				rows: [
					["3 m", "5 kg", "3 kg"],
					["4 m", "6 kg", "3 kg"],
					["5 m", "7 kg", "4 kg"],
					["6 m", "8 kg", "4 kg"],
					["7 m", "9 kg", "4 kg"],
					["8 m", "10 kg", "5 kg"],
					["9 m", "11 kg", "5 kg"],
					["10 m", "13 kg", "6 kg"],
					["11 m", "15 kg", "7 kg"],
					["12 m", "18 kg", "9 kg"],
					["13 m", "21 kg", "10 kg"],
					["14 m", "24 kg", "12 kg"],
					["15 m", "27 kg", "13 kg"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A táblázat a nagy tartóerejű, modern horgonyokra érvényes. **Hagyományos horgonynál** (például keresztrúddal) a tömeg legyen **25 %-kal nagyobb**. Az előírás a csónak ideiglenes rögzítésére vonatkozik **kikötőben vagy védett horgonyzóhelyen**. A parttól távoli vihar más körülmény.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Az 5-től 7-szeresig terjedő nagyobb arányok nem vizsgaértékek. A horgony tömegéhez a szabályzat (NN 13/20) táblázatát használd a "méterenként egy kilogramm" szabály helyett.\n\nA kavicsos fenék csak tartósan nyugodt időben tart jól.',
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"A legjobb fenék iszapos vagy homokos, a legrosszabb köves.",
					"Lánc: nyugodt körülmények között a vízmélység és a víz feletti orrmagasság összegének 3-4-szerese, szélben több.",
					"Horgonytömeg a szabályzat szerint: 7 m hosszhoz a főhorgony 9 kg, a segédhorgony 4 kg.",
					"Közelíts a széllel vagy az áramlással szemben, engedd le a horgonyt, majd menj hátra.",
					"Kábelek és csővezetékek fölött soha ne horgonyozz.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-022",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-023",
			},
		],
		cheatSheet: [
			"Az iszapos és homokos fenék a legjobb, a köves a legrosszabb.",
			"Lánc: nyugodt körülmények között a vízmélység és a víz feletti orrmagasság összegének 3-4-szerese, szélben több.",
			"Horgonytömeg: a Pravilnik (NN 13/20) táblázata szerint (7 m: 9 kg), hagyományos horgonynál +25 %.",
			"A lengőkör sugara a horgonytól a tatig ér.",
			"Közelíts orral a szél vagy az áramlás felé, és engedd le a horgonyt.",
			"Kábelek és csővezetékek fölött tilos a horgonyzás.",
		],
		source: "original",
	},
	{
		slug: "plovidba-po-nevremenu",
		area: "pomorstvo-manevriranje",
		order: 8,
		title: "Hajózás hullámokban és viharban",
		summary:
			"Hogyan fordítsd a csónakot a hullám felé, hogyan hajózz be oldalhullámban, és mit tegyél, mielőtt utolér a vihar?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A vihart a kikötőben a legjobb kivárni. Indulás előtt nézd meg az előrejelzést, és ha a bóra vagy egy hirtelen vihar (nevera) közeledtét észleled, azonnal keress védett helyet.\n\nHa mégis viharba kerülsz:\n\n- Mindenki vegyen fel **mentőmellényt**.\n- Rakj el és rögzíts mindent, ami elmozdulhat.\n- Zárd le a nyílásokat és a fedélzeti fedeleket.\n- **Lassíts.**",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Hogyan fordulj a hullám felé?** A hullám és a szél **kis szögben érje az orrot** (az orrtól balra vagy jobbra nagyjából 30 fokig). Úgy állítsd be a sebességet, hogy az orr ne csapódjon teljes erővel minden hullámba.\n\n**Kerüld az oldalról érkező hullámot.** Az oldalhullám könnyen megbillenti vagy felborítja a kis csónakot. Ha a hullám a tatot éri, vigyázz, hogy ne fordítsa a csónakot oldalra.",
			},
			{
				type: "visual",
				level: "B",
				visual: "wave-heading",
				caption:
					"Fordítsd a hullámot a csónak orra, oldala vagy tatja felé, és nézd meg, mit ír a lecke az egyes helyzetekről.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Behajózás kikötőbe vagy jachtkikötőbe oldalhullámban.** Ilyenkor is kerüld, hogy a szél és a hullám közvetlenül oldalról érjen. Ha a bejárat keresztben áll a hullámokhoz képest, **cikkcakkban** ("bordižanje") közelíts, hogy a hullámok végig ferdén érjenek.\n\nA kikötőbe a **legkisebb biztonságos sebességgel** hajózz be és ki. Figyeld a más hajók és bóják közelében úszó köteleket, mert feltekeredhetnek a hajócsavarra.\n\nHa leáll a motor, a **viharhorgony** (az orrból a vízbe dobott vászonernyő) a hullám felé tartja az orrot, és lassítja a sodródást.',
			},
			{
				type: "example",
				level: "B",
				title: "Gyakorlati tanács (a vizsgán nem kérik)",
				markdown:
					"A tapasztalt hajósok szerint a puffereket és a köteleket már **a bejárat előtt** készítsd elő. Várj a nagyobb hullámok sorozatai közti nyugalomra, és akkor hajózz be. Tarts akkora sebességet, hogy a csónak még reagáljon a kormányra.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Bórában ne próbálj a nyílt tengeren átkelni. Menj a legközelebbi védett öbölbe vagy kikötőbe (lásd a Bóra és jugo leckét).",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Kisebb sebességgel, kis szögben fogadd a hullámot orral.",
					"Az oldalról érkező hullám a legveszélyesebb.",
					"Vedd fel a mentőmellényt, és ellenőrizd, hogy mindenkin van-e. Rögzítsd a rakományt, és zárd le a nyílásokat.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-027",
			},
		],
		cheatSheet: [
			"Indulás előtt nézd meg az előrejelzést.",
			"Lassíts, és kis szögben az orroddal fogadd a hullámot.",
			"Kerüld az oldalról érkező hullámokat.",
			"Behajózás oldalhullámban: cikkcakkban, a legkisebb biztonságos sebességgel.",
			"A bóra jeleinél azonnal keress védett helyet.",
		],
		source: "original",
	},
	{
		slug: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		order: 9,
		title: "Ember a vízben",
		summary:
			"Mit tegyél az első másodpercekben, ha valaki leesik a csónakról, és hogyan emeld ki biztonságosan?",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ha valaki a vízbe esik, az első másodpercekben a **hajócsavar** jelenti a legnagyobb veszélyt. Először mindig távolítsd el a tatot a vízbe esett embertől, hogy a hajócsavar ne érje el. Az első lépés megmutatja, hogyan.",
			},
			{
				type: "example",
				level: "B",
				title: "Sorrend",
				markdown:
					'1. A kormányt azonnal fordítsd teljesen az esés oldala felé, és kiáltsd: "Ember a vízben!"\n2. **Dobj mentőgyűrűt** vagy más úszó tárgyat.\n3. Valaki folyamatosan **nézze és mutassa kézzel**, hol van a vízbe esett ember, és ne veszítse szem elől.\n4. Jelöld a helyet (a GPS MOB gombjával, ha van).\n5. Lassíts, és **körívben fordulj vissza** az esés helyéhez. Ez az egyszerű forduló.\n6. Lassan közelíts, lehetőleg orral a szél és a hullám felé. A vízben lévő ember a csónak oldalánál legyen melletted.\n7. Mielőtt megfogod, **állítsd le a motort vagy kapcsolj üresbe**, hogy a hajócsavar ne okozzon sérülést.',
			},
			{
				type: "visual",
				level: "B",
				visual: "man-overboard",
				caption:
					"Vedd végig a lépéseket, és nézd meg, hogyan fordul vissza a csónak körívben a vízbe esett emberhez.",
				props: {
					side: "desno",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ha szem elől veszted, vagy nem tudod kiemelni, azonnal kérj segítséget. Adj le **MAYDAY-hívást a 16-os VHF-csatornán**, vagy hívd az MRCC Rijeka központot a **195-ös számon**. A keresést a kikötőkapitányság veszi át.\n\nA nagy hajók **Williamson-fordulót** végeznek, mert sok helyre van szükségük ahhoz, hogy visszatérjenek a saját nyomvonalukra.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Soha ne menj hátramenetben a vízbe esett ember felé. Oldalról vagy a tatlépcsőn emeld ki.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Először az esés oldala felé fordítsd a kormányt, hogy a hajócsavar ne érje el a vízbe esett embert.",
					"Dobj mentőgyűrűt, és ne veszítsd szem elől a vízbe esett embert.",
					"Fordulj vissza körívben, lassan közelíts, és kiemelés előtt állítsd le a motort.",
					"Ha nem találod: MAYDAY a 16-os csatornán vagy telefonon 195.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-030",
			},
		],
		cheatSheet: [
			"A kormányt azonnal fordítsd az esés oldala felé.",
			"Dobj mentőgyűrűt. Valaki folyamatosan mutassa a vízbe esett embert.",
			"Egyszerű forduló: lassíts, és körívben térj vissza.",
			"Kiemelés előtt kapcsolj üresbe, vagy állítsd le a motort.",
			"Ha szem elől vesztetted: MAYDAY a 16-os csatornán vagy telefonon 195.",
		],
		source: "original",
	},
];

export default translation;
