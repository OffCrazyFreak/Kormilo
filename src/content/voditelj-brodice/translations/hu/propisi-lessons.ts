import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "propisi-i-nadleznost",
		area: "propisi",
		order: 1,
		title: "Hatályos szabályok és illetékes hatóságok",
		summary:
			"Mely szabályzatok vonatkoznak a csónakokra és a vezetőikre, és ki ellenőrzi a betartásukat a tengeren?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A hajózási szabályokat a **Pomorski zakonik** (tengerészeti törvénykönyv) és az azt részletező szabályzatok tartalmazzák.\n\nA csónakokhoz ma két szabályzat fontos:\n\n- A **Pravilnik o brodicama, čamcima i jahtama** (NN 13/20, módosítása NN 52/20) 2020. 02. 01. óta alkalmazandó a műszaki előírások, a hajózási körzetek, a lajstromozás, a szemlék és a felszerelés tekintetében.\n- A **régi Pravilnik o brodicama i jahtama** (NN 27/05 és módosításai) legénységre vonatkozó része továbbra is érvényes. Ebben találod az A, B és C kategóriát, a vizsgafeltételeket és a vizsgaanyagot. Ez a rész az új képesítési szabályzat elfogadásáig érvényes.\n\nEbben a szabályzatban a **čamac** folyókra és tavakra lajstromozott belvízi jármű (4. cikk). A tengernél a brodica (tengeri csónak) és a jahta (jacht) megnevezés érvényes. A köznyelvben és a fényjelzések szabályaiban az evezős csónakra és a hajó segédcsónakjára is használjuk a čamac szót.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Ki érvényesíti a szabályokat?**\n\n- A **Ministarstvo mora, prometa i infrastrukture** (tengerészeti, közlekedési és infrastrukturális minisztérium) megalkotja az előírásokat és megszervezi a vizsgákat.\n- A **kikötőkapitányságok** (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče és Dubrovnik) és **kirendeltségeik** lajstromozzák és szemlézik a csónakokat, ellenőriznek, és fogadják a rendkívüli események bejelentéseit.\n- A kapitányság **hajózásbiztonsági ellenőrei** végzik a tengeri ellenőrzéseket (lásd a Rendkívüli események, bejelentés és ellenőrzés leckét).\n- A spliti **Hrvatski registar brodova (HRB)** vizsgálja a jachtokat.\n\nMinden kapitányság a saját partszakaszán illetékes.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"A csónakok műszaki szabályai: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
					"Az A, B és C kategóriát továbbra is a régi Pravilnik o brodicama i jahtama szabályozza.",
					"A csónakokat a kikötőkapitányság vagy kirendeltsége ellenőrzi. A jachtokat a HRB vizsgálja.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Tengeri övezetek (Pomorski zakonik)",
				columns: ["Övezet", "Mit foglal magában?", "Horvátország jogai"],
				rows: [
					[
						"Belső tengervizek",
						"kikötők, öblök és az apályvonal és az egyenes alapvonal közötti tengerrész (7. cikk)",
						"szuverenitás",
					],
					[
						"Parti tenger",
						"az alapvonaltól számított 12 NM széles sáv. Az alapvonalat a HHI Jadransko more térképe jelöli (18. és 19. cikk).",
						"szuverenitás",
					],
					[
						"Gazdasági övezet",
						"a parti tenger külső határától a nyílt tenger felé eső tengerrész (32. cikk)",
						"szuverén jogok és joghatóság (6. cikk)",
					],
					[
						"Kontinentális talapzat",
						"a parti tengeren túli tengerfenék és altalaj (42. cikk)",
						"szuverén jogok és joghatóság (6. cikk)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Békés áthaladás:** külföldi vízi jármű a szokásos legrövidebb útvonalon, megszakítás és késedelem nélkül áthaladhat a horvát parti tengeren. Csak a rendes hajózás részeként, elháríthatatlan körülmény, tengeri vészhelyzet vagy mások segítése miatt állhat meg és horgonyozhat le (20. és 21. cikk).\n\nA csónakok hajózási körzetei (I-től IV-ig) a parttól mért távolságon alapulnak. Részleteket a hajózási körzetek leckéjében találsz.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"A B kategória hivatalos vizsgaanyaga (3.1. pont) csak az okmányokat, a lajstromozást, a legénység képesítését és a kapitányságok illetékességét kéri. A tengeri övezetek a jachtparancsnoki vizsgaanyaghoz tartoznak. A gazdasági övezet régi neve ZERP volt (védett ökológiai és halászati övezet).",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A bejelentett vizsgareformot (számítógépes vizsgarész és kötelező gyakorlati képzés a B kategóriához) még nem fogadták el. Az új szabályzat elfogadásáig a jelenlegi vizsgaforma érvényes (HRT, 2026. 06. 22.: a nyilvános egyeztetés még hátravan). További részletek a Hogyan szerezhetsz engedélyt? leckében.",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-031",
			},
		],
		cheatSheet: [
			"Műszaki szabályok: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
			"Legénység és vizsgák: a régi Pravilnik o brodicama i jahtama vonatkozó része.",
			"Ellenőrzés: a kikötőkapitányságok és kirendeltségeik. A jachtokat a HRB vizsgálja.",
			"A vizsgareformot bejelentették, a hatálybalépés még hátravan.",
			"Belső tengervizek és parti tenger (12 NM): Horvátország szuverenitása. Gazdasági övezet és kontinentális talapzat: szuverén jogok.",
		],
		source: "original",
	},
	{
		slug: "pojmovi",
		area: "propisi",
		order: 2,
		title: "Hajó, jacht és tengeri csónak",
		summary:
			"Miben különbözik a hajó, a jacht és a tengeri csónak, és mely járműveket nevezi még külön a szabályzat?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A rád vonatkozó szabályok attól függnek, mivel hajózol. Először ismerd meg a járműkategóriákat.\n\nA **tengeri csónak (brodica)** olyan tengeri jármű, amely legfeljebb 12 utast szállíthat, és a hajóteste 2,5 m-nél hosszabb, de legfeljebb 15 m. A rövidebb jármű is ebbe a kategóriába tartozik, ha a motorok összteljesítménye meghaladja az 5 kW-ot.",
			},
			{
				type: "table",
				level: "B",
				caption: "A három alapfogalom",
				columns: ["Fogalom", "Hossz", "Utasok", "Rendeltetés"],
				rows: [
					[
						"Tengeri csónak",
						"2,5 m-nél hosszabb, legfeljebb 15 m (vagy 5 kW-nál erősebb)",
						"legfeljebb 12",
						"magán-, üzleti vagy közcélú használat",
					],
					[
						"Jacht",
						"15 m-nél hosszabb",
						"a legénységen felül legfeljebb 12",
						"sport és szabadidő, bérbeadás esetén is",
					],
					[
						"Hajó",
						"15 m-nél hosszabb",
						"vagy több mint 12 utas szállítására jogosult",
						"minden egyéb jármű, amely nem tengeri csónak és nem jacht",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Még néhány gyakori vizsgafogalom:\n\n- **Sikló motorcsónak (gliser)**: a motor hajtásával a tenger felszínén sikló csónak.\n- **Vízsugárhajtású személyi vízi jármű** (vízi robogó, jet ski): 4 m-nél rövidebb, sugárszivattyús csónak, amelyen a vezető ül, áll vagy térdel.\n- **Utas**: a járművön tartózkodó minden személy, az egy évnél fiatalabb gyerekek és a rajta dolgozók kivételével.\n- **Bruttó űrtartalom (BT)**: a hajó felméréssel meghatározott űrtartalma. Nincs mértékegysége.\n\nA kenuk, kajakok, gondolák, vízibiciklik, szörf- és vitorlás deszkák, kizárólag versenyzésre használt járművek és más hajó segédcsónakjai **nem** minősülnek tengeri csónaknak.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Rendeltetés szerint a csónak lehet:\n\n- **Magánhasználatú**: sport és szabadidő, üzleti cél nélkül.\n- **Üzleti célú**: utas- vagy áruszállítás, halászat, munkavégzés vagy bérbeadás.\n- **Közcélú**: az állam, például a rendőrség vagy a kapitányság használja.",
			},
			{
				type: "example",
				level: "B",
				title: "Ez tengeri csónak?",
				markdown:
					"Egy 2 m hosszú kis gumicsónak külmotorja 3 kW-os. A csónak 2,5 m-nél rövidebb, és a motorja legfeljebb 5 kW-os, ezért a szabályzat szerint **nem tengeri csónak**.\n\nEgy legfeljebb 2,5 m hosszú járművön egyszerre legfeljebb **két ember** utazhat.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Tengeri csónak: 2,5 m-nél hosszabb és legfeljebb 15 m, vagy 5 kW-nál erősebb. Legfeljebb 12 utast vihet.",
					"Jacht: 15 m-nél hosszabb, sport- és szabadidős célú. A legénységen felül legfeljebb 12 utast vihet.",
					"Hajó: 15 m-nél hosszabb vagy több mint 12 utas szállítására jogosult jármű.",
					"A vízi robogó 4 m-nél rövidebb, vízsugárhajtású csónak.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-001",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-005",
			},
		],
		cheatSheet: [
			"Tengeri csónak: 2,5 és 15 m közötti hossz vagy 5 kW-nál nagyobb teljesítmény, legfeljebb 12 utas.",
			"Jacht: 15 m-nél hosszabb, sport- és szabadidős célú, legfeljebb 12 utassal.",
			"Hajó: 15 m-nél hosszabb vagy több mint 12 utast szállít.",
			"Legfeljebb 2,5 m-es jármű: legfeljebb két ember.",
			"Az egy évnél fiatalabb gyerek nem számít utasnak.",
		],
		source: "original",
	},
	{
		slug: "podrucja-i-ovlasti",
		area: "propisi",
		order: 3,
		title: "Hajózási körzetek és az A, B és C kategória",
		summary:
			"Milyen messzire hajózhatsz a parttól, és mit engednek a csónakvezetői kategóriák?",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A tengert a **szárazföld vagy sziget legközelebbi partjától** mért távolság szerint **hajózási körzetekre** osztjuk. A távolságot tengeri mérföldben mérjük (NM, 1 NM = 1852 m).\n\nMinél kisebb a körzet száma, annál messzebbre mehetsz. Az I. körzet az egész világ tengereit, a IV. a kikötőket és öblöket foglalja magában.",
			},
			{
				type: "visual",
				level: "common",
				visual: "navigation-areas-map",
				caption:
					"Húzd el a csónakot a parttól, és figyeld meg, melyik körzetben vagy.",
				props: {
					rings: ["1", "3", "6", "12", "20"],
					showCertificate: true,
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Hajózási körzetek",
				columns: ["Körzet", "Határ"],
				rows: [
					["I", "minden tenger"],
					["II", "20 NM-ig a legközelebbi parttól"],
					["III", "12 NM-ig a legközelebbi parttól"],
					["IIIa", "6 NM-ig a parttól"],
					["IIIb", "3 NM-ig a parttól"],
					["IIIc", "1 NM-ig a parttól"],
					[
						"IV",
						"kikötők, öblök, folyótorkolatok és a folyók tenger felől hajózható részei",
					],
				],
			},
			{
				type: "text",
				level: "A",
				markdown:
					"**A kategóriával** (betöltött 15 éves kortól) **magánhasználatú**, **legfeljebb 7 m hosszú** és **legfeljebb 15 kW-os motorral** felszerelt csónakot vezethetsz a **IIIa, IIIb, IIIc és IV. körzetben**, legfeljebb 6 NM-re a parttól.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**B kategóriával** (betöltött 16 éves kortól) magánhasználatú vagy személyzet nélkül bérelt kishajót vezethetsz a **III. és IV. körzetben** (12 NM-ig a parttól), valamint magánhasználatú vagy legénység nélkül bérelt, **legfeljebb 18 m hosszú jachtot** is. A B kategória minden A kategóriás jogosultságot magában foglal.\n\nA B kategória egyes kereskedelmi tevékenységekre is elég, például a IIIc és IV körzetben végzett személyszállításhoz. A feltételek a tevékenységtől, a hajózási körzettől és a személyzettől függnek.\n\n**15 kW-nál erősebb motorú** csónakot csak a **18. életéved** betöltésétől vezethetsz.\n\n**Vízi robogó** csak a **IIIc körzetben** közlekedhet, Horvátország belső tengervizein és parti tengerén.\n\nA jármű **tervezési kategóriája** (A, B, C, D) az építésére vonatkozik. A D tervezési kategóriás csónak csak a IV. körzetben, a C kategóriás legfeljebb a III. körzetig közlekedhet. A csónakodra érvényes korlátozásokat a lajstromokmányban találod.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **C kategóriához** betöltött 18. életév, orvosi igazolás és kötelező képzés kell. A parttól 12 NM-en túli hajózáshoz (I. és II. körzet) és bizonyos üzleti célú csónakokhoz szükséges, például a III. körzetben végzett utasszállításhoz. Magánhasználatú evezős csónakot bárki vezethet, aki 12 évesnél idősebb.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"A körzeteket a legközelebbi parttól mért távolság határozza meg. A II. körzet 20 NM-ig, a III. 12 NM-ig tart (Pravilnik, NN 13/20, 37. cikk). B kategóriával a jachtok hosszúsági határa 18 m.",
			},
			{
				type: "remember",
				level: "common",
				title: "Jegyezd meg",
				items: [
					"II.: 20 NM, III.: 12 NM, IIIa: 6 NM, IIIb: 3 NM, IIIc: 1 NM, IV.: kikötők és öblök.",
					"A: 15 éves kortól, legfeljebb 7 m és 15 kW, a IIIa és IV. közötti körzetekben.",
					"B: 16 éves kortól, a III. és IV. körzetben, jacht 18 m-ig. 15 kW fölött csak 18 éves kortól.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "propisi-009",
			},
			{
				type: "check",
				level: "A",
				questionId: "propisi-013",
			},
		],
		cheatSheet: [
			"II. 20 NM, III. 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV. kikötők és öblök.",
			"A: 15 éves kortól, csónak legfeljebb 7 m és 15 kW, a IIIa, IIIb, IIIc és IV. körzetben.",
			"B: 16 éves kortól, a III. és IV. körzetben, magánhasználatú jacht 18 m-ig.",
			"15 kW-nál erősebb motor: B kategória és betöltött 18. életév.",
			"Vízi robogó: csak a IIIc körzetben.",
		],
		source: "original",
	},
	{
		slug: "isprave-i-upis",
		area: "propisi",
		order: 4,
		title: "A csónak okmányai, lajstromozása és jelzései",
		summary:
			"Mineket kell a fedélzeten tartanod, mikor kell lajstromozni a csónakot, és hogyan olvasd a jelzését?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Hajózás közben mindig legyen a csónakon:\n\n1. **A csónak lajstromokmánya**, vagyis a csónak személyi igazolványa. A kapitányság a lajstromozás és a hajózásra alkalmasságot megállapító szemle után adja ki.\n2. **A csónakvezetői képesítést igazoló okmány**, vagyis az engedélyed.\n\nHa van a csónakon VHF-rádió, a rádióállomás engedélye is kell (lásd a VHF-ről szóló leckéket).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A lajstromokmányban szerepel többek között a csónak jelzése és neve, tulajdonosa, rendeltetése, hossza, motorja és teljesítménye, a fedélzeten tartózkodók legnagyobb száma, a hajózási körzet és a szemle érvényességi ideje. Az esetleges korlátozások is itt szerepelnek, például hogy csak szép időben hajózhatsz.\n\n**A lajstromozás kötelező**, ha a csónak 2,5 m-nél hosszabb vagy a motorja 5 kW-nál erősebb, a tulajdonosnak pedig Horvátországban van a lakóhelye vagy a székhelye.",
			},
			{
				type: "table",
				level: "B",
				caption: "A csónak jelzése (ST a nyilvántartó kikötő, a szám a NIB)",
				columns: ["Rendeltetés", "Példa a jelzésre"],
				rows: [
					["Magánhasználatú", "ST 123456"],
					["Üzleti célú", "123456 ST"],
					["Közcélú csónak", "RH 123456 ST"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **NIB** a csónak nemzeti azonosítószáma. Magánhasználatú csónaknál a nyilvántartó kikötő betűi a szám előtt, üzleti célúnál utána állnak.\n\n**15 kW-nál erősebb motorral** felszerelt csónakhoz érvényes **kötelező felelősségbiztosítási kötvény** kell.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Zászló:** A tengerhajózási törvénykönyv 1003. cikkének 2. bekezdése bírságot ír elő, ha a horvát csónak nem az előírt módon viseli a horvát lobogót. Ebből következik az általános lobogóviselési kötelezettség. A hajókra és jachtokra vonatkozó rendelet ír a taton lévő zászlórúdról, a vitorlások csúcsrúdjáról és arról, mikor kell nappal felvonni a lobogót. Tisztázatlan, hogy ezek az elhelyezési és időbeli szabályok milyen mértékben vonatkoznak a csónakokra.\n\n**Külföldi csónaknak** horvát parti tengeren és belső vizeken a saját országa zászlaját és a horvát zászlót kell viselnie, kivéve békés áthaladáskor (Pomorski zakonik, 66. cikk, 2. bekezdés, NN 17/19). A szokás szerint a saját zászló a tatra, a horvát zászló előre, magasabb pontra kerül. Külföldi vizeken a parti állam szabályai és szokásai szerint viseld a vendéglobogót.\n\nÜnnepi alkalmakkor a csónakot a jelzőkód zászlóival **díszítik fel**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"A tengerhajózási törvénykönyv (1003. cikk, 2. bekezdés) bírságot ír elő, ha a horvát csónak nem a törvénykönyv és a 180. cikk szerinti rendelet alapján viseli a lobogót. Az NN 126/07 rendelet (1., 2. és 4. cikk) kifejezetten a hajókra és jachtokra vonatkozik. Ellenőrzés dátuma 2026. 12. 21. A szabályok változhatnak.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A lajstromokmány vagy a képesítési okmány nélküli hajózás szabálysértés. Pénzbírságot von maga után, és bevonhatják a képesítési okmányodat.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"A csónakon mindig legyen lajstromokmány és csónakvezetői képesítési okmány.",
					"ST 123456: magánhasználatú csónak, 123456 ST: üzleti célú csónak.",
					"15 kW-nál erősebb motorra felelősségbiztosítás kötelező.",
					"A horvát csónak horvát lobogót visel. A hajókra és jachtokra vonatkozó rendelet írja le a lobogó helyét és használatának idejét.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-020",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-021",
			},
		],
		cheatSheet: [
			"Lajstromokmány és a vezető képesítési okmánya mindig legyen a fedélzeten.",
			"Lajstromozás: 2,5 m-nél hosszabb vagy 5 kW-nál erősebb csónak.",
			"Magánhasználatú: ST 123456. Üzleti célú: 123456 ST. Közcélú: RH 123456 ST.",
			"15 kW fölött kötelező biztosítási kötvény.",
			"A horvát csónak horvát lobogót visel. A hajókra és jachtokra vonatkozó rendelet írja le a lobogó helyét és használatának idejét. Külföldi csónak horvát vizeken mindkét lobogót viseli, kivéve békés áthaladáskor.",
		],
		source: "original",
	},
	{
		slug: "pregledi",
		area: "propisi",
		order: 5,
		title: "A csónak szemléi",
		summary:
			"Alap-, időszakos és rendkívüli szemle. Mikor kell elvégezni őket, és ki végzi?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A szemlén a kapitányság megállapítja, hogy a csónak **alkalmas-e a hajózásra**. A szemlét díj ellenében a kikötőkapitányság vagy kirendeltsége végzi. A jachtokat a **Hrvatski registar brodova** vizsgálja, amely hajózási alkalmassági bizonyítványt ad ki.",
			},
			{
				type: "table",
				level: "B",
				caption: "A szemlék három típusa",
				columns: ["Szemle", "Mikor?"],
				rows: [
					["Alapszemle", "lajstromozás előtt"],
					[
						"Időszakos szemle",
						"az előírt időközökben, a csónak rendeltetésétől, hosszától és korától függően",
					],
					[
						"Rendkívüli szemle",
						"baleset, nagyobb javítás vagy átalakítás után, magánhasználatról üzleti célra váltáskor vagy körzetváltáskor, illetve ha az időszakos szemlét elhalasztották, vagy kétség merül fel a csónak biztonságával kapcsolatban",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Időszakos szemle** legfeljebb 20 éves csónakoknál:\n\n- Üzleti és közcélú csónakok: **2 évente**, szárazföldön 4 évente.\n- **7 m-nél hosszabb** vagy **15 kW-nál erősebb** magánhasználatú csónakok: **5 évente**, ha legalább az egyik igaz rájuk: van rajtuk vécé, beépített gázkészülékes zárt konyha, többnapos tengeri tartózkodásra alkalmasak, a fedélzet alá beépített motorjuk vagy beépített benzintartályuk van (NN 52/20, 12. melléklet, 4.2.3. pont).\n\nA 20 évesnél idősebb csónakoknál minden időszakos szemlét **szárazföldön** végeznek.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Az alapszemle a lajstromozás előtt van.",
					"Üzleti és közcélú csónakok: időszakos szemle 2 évente.",
					"Baleset után rendkívüli szemle kell a továbbhajózás előtt.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-026",
			},
		],
		cheatSheet: [
			"Alapszemle: lajstromozás előtt.",
			"Időszakos szemle: üzleti és közcélú csónakoknál 2 évente. Magáncsónaknál 5 évente, ha 7 m-nél hosszabb vagy 15 kW-nál erősebb, és van rajta vécé, zárt gázkonyha, fedélzet alatti motor, beépített benzintartály, vagy többnapos tartózkodásra alkalmas.",
			"20 évesnél idősebb csónak: minden időszakos szemle szárazföldön.",
			"Rendkívüli szemle: baleset, átalakítás vagy üzleti célú használatra váltás után.",
			"A jachtokat a HRB vizsgálja.",
		],
		source: "original",
	},
	{
		slug: "nezgode-i-nadzor",
		area: "propisi",
		order: 6,
		title: "Rendkívüli események, bejelentés és ellenőrzés",
		summary:
			"Mit kell bejelentened a kapitányságnak, mennyi időn belül, és mit tehet az ellenőr a tengeren?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Tengeri baleset vagy rendkívüli esemény** például a tűz, a robbanás, az ütközés, a megfeneklés, a viharban megsérült hajótest, a vontatást igénylő motorhiba vagy a tengerszennyezés.\n\n- A **balesetet** (súlyosabb eseményt) **azonnal** jelentsd a kikötőkapitányságnak vagy kirendeltségének.\n- A **rendkívüli eseményt** legkésőbb **12 órán belül** jelentsd az eseménytől vagy a tudomásszerzéstől számítva.\n\nA bejelentési kötelezettség a csónakvezetőre és mindenkire vonatkozik, aki tudomást szerez az eseményről. A bejelentőlapot a minisztérium honlapján találod.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Baleset után a tulajdonosnak a továbbhajózás előtt **rendkívüli szemlét** kell kérnie. A kapitányság ellenőrzi a csónak hajózásra alkalmasságát, és kivizsgálja, hogy megsértett-e valaki előírást.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Tengeri ellenőrzés:** a kapitányság ellenőre megvizsgálhatja a csónakot, a felszerelését, az okmányokat és a legénységet. Ha hiányosságot talál, határidőt ad a kijavítására. Ha a csónak veszélyezteti az embereket vagy a környezetet, megtilthatja a hajózást és bevonhatja a lajstromokmányt.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Alkohol és kábítószer:** a parancsnok, a legénység és a csónakvezető nem állhat alkohol vagy más tudatállapot-módosító szer hatása alatt. A véralkoholszintjük **legfeljebb 0,5 g/kg** lehet (Pomorski zakonik, 134. cikk). Ha az ellenőr túllépést vagy szerhatást állapít meg, a legénység tagját eltiltja a szolgálattól, a csónakvezetőt pedig a vezetéstől, legfeljebb 8 napra.",
			},
			{
				type: "example",
				level: "B",
				title: "Példa",
				markdown:
					"Este a hajócsavar szirtnek ütközött és megsérült, de a csónak saját erejéből bejutott a kikötőbe. Ez rendkívüli esemény. Jelentsd a kapitányságnak legkésőbb 12 órával később, és ne fuss ki, amíg a csónak át nem esett a rendkívüli szemlén.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Baleset: bejelentés azonnal. Rendkívüli esemény: bejelentés legkésőbb 12 órán belül.",
					"Továbbhajózás előtt rendkívüli szemle.",
					"Az ellenőr megtilthatja a hajózást és bevonhatja a lajstromokmányt.",
					"Véralkoholszint: legfeljebb 0,5 g/kg.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-024",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-044",
			},
		],
		cheatSheet: [
			"Balesetet azonnal, rendkívüli eseményt 12 órán belül jelents.",
			"A vezető és mindenki köteles bejelenteni, aki tudomást szerzett az eseményről.",
			"Baleset után kötelező a rendkívüli szemle.",
			"A kapitányság ellenőre megvizsgálja a csónakot, a felszerelést, az okmányokat és a legénységet.",
			"A csónakvezető és a legénység véralkoholszintje legfeljebb 0,5 g/kg lehet (Pomorski zakonik, 134. cikk).",
		],
		source: "original",
	},
	{
		slug: "plovidba-uz-obalu",
		area: "propisi",
		order: 7,
		title: "Hajózás part és fürdőhelyek közelében",
		summary:
			"Mennyire közelítheted meg a partot, hol haladhatsz siklásban, és mit tegyél búvárok közelében?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Nyáron sok fürdőző, búvár és kis hajó van a part mellett. Ezért a szabályzat a hajó hosszától függően minimális parttávolságot ír elő.",
			},
			{
				type: "table",
				level: "B",
				caption: "Legkisebb parttávolság",
				columns: ["Vízi jármű", "Legkisebb távolság"],
				rows: [
					[
						"30 m hosszú és hosszabb járművek, hidroplánok (a parttól)",
						"300 m",
					],
					[
						"legalább 15 m-es, de 30 m-nél rövidebb járművek (a parttól)",
						"150 m",
					],
					["15 m-nél rövidebb járművek (a parttól)", "50 m"],
					[
						"Sikló üzemmód (sikló motorcsónakok, vízi robogók)",
						"csak 300 m-nél távolabb",
					],
					[
						"Kiépített fürdőhely vízi határa (a határtól mérve)",
						"50 m (15 m-nél rövidebb), 100 m (legalább 15 m-es, de 30 m-nél rövidebb hajók és hidroplánok), 300 m (30 m hosszú és hosszabb)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Közelebb mehetsz a parthoz a kikötőbe be- vagy onnan kihajózáskor, horgonyzáskor, a partnál kikötéskor vagy ha ezt a hajóút vonala megköveteli. Lassíts annyira, hogy könnyen és gyorsan tudj fordulni és megállni. Evezős csónakkal, kajakkal, kenuval, vízibiciklivel és deszkával 50 m-nél közelebb is mehetsz.\n\n**Sebesség:** eltérő előírás hiányában a parttól számított **300 m-es** sávban, szűk csatornákban, valamint kikötők és horgonyzóhelyek megközelítésekor legfeljebb **8 csomóval**, fokozott figyelemmel hajózhatsz (NN 52/25, 50. cikk, 1. bekezdés). Egyes helyeken, például a Pelješaci-csatornában és a Mali Ždrelac-szorosban külön korlátozások érvényesek.\n\n**Horgonyzás:** Természetes fürdőhely partjától legalább **150 m-re** horgonyozz. Kiépített fürdőhely mellett úgy válassz horgonyzóhelyet, hogy a jármű a horgony körül elfordulva is végig legalább **50 m-re** maradjon a fürdőhely határától (NN 52/25, 53. cikk, 9. bekezdés, 4. és 5. pont).\n\n**Part menti kikötés:** a jármű egyetlen része, a leengedett horgonylánc vagy kötél sem lehet **70 m-re vagy távolabb** a parttól. A mérés az orr vagy a tat legszélső pontjától addig a helyig tart, ahol a lánc vagy a kötél a tengerbe ér (53. cikk, 7. bekezdés, az NN 40/26 módosítás 50 m-ről 70 m-re emelte a határt).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **vízi robogók (jet ski)** tengeri csónaknak minősülnek, így ugyanazok a parttávolságra és siklásra vonatkozó szabályok érvényesek rájuk (NN 52/25, 49. és 50. cikk).\n\nKiépített fürdőhelyen a bójákkal és kötéllel elhatárolt területen belül ússz. Természetes fürdőhelyen az általános határ a parttól mért 100 m. Távolabb is úszhatsz, ha a fürdőhely adottságai, például sekély részek vagy zátonyok, lehetetlenné teszik a hajózást. A kikötőkapitányság szervezett sporttevékenységet is engedélyezhet ezen a határon túl.\n\nHa vízi járműről mész a vízbe, közvetlenül mellette fürödhetsz, ha a jármű biztonságosan le van horgonyozva, a hajócsavar üzemen kívül van, és a fürdés nem veszélyezteti sem a hajózást, sem a fürdőzőket (NN 72/21, 53. cikk).\n\nKiépített fürdőhelyen tilos a járművek közlekedése, kivéve vízibiciklivel és evezős deszkával (NN 72/21, 50. cikk, 2. bekezdés és NN 52/25, 49. cikk, 5. bekezdés). Általános kötelezettség, hogy senkit ne veszélyeztess (NN 52/25, 49. cikk, 8. bekezdés). Fürdőzők közelében haladj lassan, és tarts távolságot.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Figyelj a régi jegyzetekre.** A régebbi, például 2013-as anyagokban a jachtok parttávolsága 150 m, a többi csónaké 50 m. Ma a hajó hosszúsága számít: 15 m alatt 50 m, 15 m-től 30 m alatti hosszig 150 m, 30 m-től 300 m. A parttól 300 m-ig legfeljebb 8 csomóval haladhatsz (NN 52/25, 49. és 50. cikk). Ha a vizsgáztató régi számot mond, válaszolj a hatályos előírás szerint, és jelezd, hogy megváltozott a szabály.",
			},
			{
				type: "visual",
				level: "B",
				visual: "coast-distance",
				caption:
					"Húzd el a csúszkát, és nézd meg, mennyire közelítheted meg a partot.",
				props: {
					length: 12,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A **búvár** legalább 30 cm átmérőjű **sárga vagy narancssárga jelzőbóját** húz a vízfelszínen (NN 72/21, 51. cikk). Ha ilyet látsz, lassíts, és kerüld meg nagy ívben. A búvár a közelben van a víz alatt, de nem feltétlenül közvetlenül a bója alatt.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Búvárok és zászlók:** a merülőhely jelzőbójája külön jelzés a búvár által vontatott bója mellett. A merülőhely közepén legalább 30 cm átmérőjű **narancssárga vagy vörös** bója van. A helyet búvárzászlóval is jelezhetik (narancssárga téglalap fehér átlóval vagy a jelzőkód **A** zászlaja, NN 47/99, 4. cikk). Éjszaka a bóján legalább 300 m-ről látható villogó fény van.\n\nTarts legalább **50 m** távolságot a búvárjelzéstől (NN 52/25, 49. cikk, 12. bekezdés). A búvármunkát végző hajó legalább 1 m magas, merev **A** zászlót mutat (30. cikk, 5. bekezdés).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"A hatályos szabályzat a Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, módosítása NN 40/26). Ellenőrzés dátuma 2026. 12. 21. A szabályok változhatnak.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"15 m-nél rövidebb járműnél legalább 50 m távolság a parttól.",
					"Siklásban csak a parttól 300 m-nél távolabb haladhatsz.",
					"A parttól 300 m-ig legfeljebb 8 csomóval haladhatsz.",
					"A búvár vontatott bójája sárga vagy narancssárga, legalább 30 cm átmérőjű.",
					"A merülőhely bójája narancssárga vagy vörös, legalább 30 cm átmérőjű.",
					"A búvárjelzéstől vagy az A zászlótól tarts legalább 50 m távolságot.",
					"Kiépített fürdőhelyen az elkerített területen belül ússz. Természetes fürdőhelyen a parttól mért 100 m az általános határ.",
					"A kiépített fürdőhelyen csak vízibiciklivel és evezős deszkával közlekedhetsz.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-030",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-040",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-042",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-043",
			},
		],
		cheatSheet: [
			"Parttávolság: 15 m alatt 50 m, 15 m-től 30 m alatti hosszig 150 m, 30 m-től 300 m.",
			"Távolság a kiépített fürdőhely határától menetben: 50 m a 15 m-nél rövidebb járműveknek, 100 m a legalább 15 m-es, de 30 m-nél rövidebb járműveknek és a hidroplánoknak, 300 m a 30 m-es vagy hosszabb járműveknek. Horgonyzáskor a járműnek a horgony körüli elfordulás közben végig legalább 50 m-re kell maradnia a határtól.",
			"Kiépített fürdőhelyen az elkerített területen belül ússz. Természetes fürdőhelyen a parttól mért 100 m az általános határ.",
			"Természetes fürdőhely partjától legalább 150 m-re horgonyozz.",
			"Siklásban csak a parttól 300 m-nél távolabb haladhatsz.",
			"Sebesség: a parttól 300 m-ig legfeljebb 8 csomó.",
			"A búvár vontatott bójája sárga vagy narancssárga, legalább 30 cm-es. A merülőhely bójája narancssárga vagy vörös, legalább 30 cm-es.",
			"A búvárjelzéstől vagy A zászlótól legalább 50 m-re maradj.",
		],
		source: "original",
	},
	{
		slug: "red-u-lukama",
		area: "propisi",
		order: 8,
		title: "Rend a kikötőkben és csatornákban",
		summary:
			"Mi tilos a kikötőben, mikor tankolj, és kinek kell kitérnie a kikötőbejáratnál?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A kikötői rendet **a kikötő üzemeltetője** (kikötői hatóság vagy koncessziós üzemeltető) tartatja be. A tengeren és a kikötőkben a rendet a **kikötőkapitányság** ellenőrzi.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A kikötőben többek között **tilos** (Pravilnik o redu u lukama, NN 72/21, 45. cikk, 1. bekezdés):\n\n- Mások kikötőköteleit és horgonyait áthelyezni, módosítani vagy elmozdítani, kivéve kárelhárításkor vagy vízi jármű érkezése, illetve távozása miatt.\n- Hajózásbiztonsági létesítményekhez vagy kikötésre nem szolgáló eszközökhöz kötni a csónakot, illetve ezeken járkálni.\n- A parton, a hajón vagy a kikötőeszközökön hegeszteni vagy tüzet gyújtani.\n- A hajótestet tisztítani, kaparni és festeni.\n- A hajócsavart járatni a szükséges manőveren kívül.\n\nEgyes műveleteket (mások köteleinek áthelyezését, hegesztést és tűzgyújtást, kaparást és festést, nagyobb javítást, a hajócsavar járatását) a kikötő üzemeltetője a kikötőkapitányság jóváhagyásával engedélyezhet (45. cikk, 3. bekezdés).\n\n**Fürdeni, úszni és búvárkodni** tilos a kikötőkben, a kikötők megközelítési útvonalain, valamint a hajózható szűk átjárókban és csatornákban (49. cikk). Erre nem adható engedély.\n\nA kikötő megközelítésekor a **siklást** és a sebességet az általános előírások szabályozzák. Lásd a Hajózás part és fürdőhelyek közelében leckét.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Üzemanyag:** a hatályos szabályzat nem írja elő az utasok kiszállását. A bevált gyakorlat szerint tankolás előtt szálljanak ki, és csak tankolás után szálljanak vissza.\n\n**A kikötő bejáratánál:** az elsőbbségi szabályokat a Szűk csatornák és kikötőbejáratok leckében találod. Csatornán vagy szoroson **a legrövidebb úton**, a tengelyére merőlegesen kelj át. A helyi szabályzat ezt nem írja elő (a COLREG a forgalomelválasztó rendszereknél követeli meg), ezért itt bevált gyakorlatként kövesd.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Tankolás előtt érdemes kiszállítani az utasokat.",
					"A legfeljebb 20 m hosszú jármű kitér a nagyobb elől a kikötőbejárattól 1 NM-en belül.",
					"A behajózó jármű nem akadályozhatja a kifelé haladót.",
					"Kikötőben tilos fürdeni, búvárkodni, tüzet gyújtani és hajózási jelzéshez kikötni.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-034",
			},
		],
		cheatSheet: [
			"A rendet a kikötő üzemeltetője tartatja be, a kapitányság ellenőrzi.",
			"Kikötőben kivétel nélkül tilos fürdeni és búvárkodni. Tilos tüzet gyújtani, hajózási jelzéshez kikötni és a hajócsavart manőveren kívül járatni.",
			"Siklás csak a parttól 300 m-nél távolabb. A parttól 300 m-ig és a kikötő megközelítésekor legfeljebb 8 csomó.",
			"A bevált gyakorlat szerint utasok nélkül tankolj.",
			"20 m hosszúságig térj ki a nagyobb hajók elől a kikötőbejárattól 1 NM-en belül.",
			"Csatornán a tengelyére merőlegesen, a legrövidebb úton kelj át.",
		],
		source: "original",
	},
];

export default translation;
