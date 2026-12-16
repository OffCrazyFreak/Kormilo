import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "osmatranje-i-rizik-sudara",
		area: "izbjegavanje-sudara",
		order: 1,
		title: "Figyelőszolgálat és az összeütközés veszélye",
		summary:
			"Hogyan veszed észre időben a veszélyt, és hogyan reagálsz helyesen?",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A tengeri összeütközések elkerülésére szolgáló szabályok (COLREG) minden tengeri vízi járműre érvényesek, a vízibiciklitől a tartályhajóig. Az elsőbbség tisztázása előtt három dolgod van: **figyeld a környezeted**, **haladj biztonságos sebességgel**, és **mérd fel az összeütközés veszélyét**.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **figyelőszolgálat** során folyamatosan nézz és fülelj, és használd az elérhető eszközöket (radar, VHF). A kishajók közötti összeütközések többsége azért történik, mert valaki nem figyelt.\n\n**Biztonságos sebességnél** időben ki tudsz térni vagy meg tudsz állni. A megfelelő sebesség a látástól, a forgalomtól, a széltől, a tenger állapotától és a járművedtől függ. A körülmények változásával a biztonságos sebesség is változik.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Figyeld a másik jármű irányát. Ha állandó marad, az útirányok egy pontba vezetnek.",
				props: {
					focus: "constant-bearing",
				},
			},
			{
				type: "remember",
				level: "common",
				title: "Hogyan ismered fel a veszélyt?",
				items: [
					"A jármű egyre közelebb ér, de az iránya felőled nézve változatlan: fennáll az összeütközés veszélye.",
					"Az orrszög gyorsan csökken: a másik az orrod előtt halad el.",
					"Az orrszög gyorsan nő: a másik a farad mögött halad el.",
					"Ha bizonytalan vagy, számolj az összeütközés veszélyével.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Időben és egyértelműen reagálj.** Változtass akkora szögben útirányt, hogy a másik jármű rögtön észrevegye. Az egymást követő kis irányváltások megtévesztők. Szükség esetén lassíts vagy állj meg.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-001",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-003",
			},
		],
		cheatSheet: [
			"Figyeld a környezeted szemmel, füllel és minden elérhető eszközzel.",
			"A körülmények döntik el, milyen sebesség biztonságos.",
			"Az irány állandó, a távolság csökken: fennáll az összeütközés veszélye.",
			"Reagálj időben, egyetlen jól látható változtatással.",
		],
		source: "original",
	},
	{
		slug: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		order: 2,
		title: "Szembetalálkozás",
		summary:
			"Két gépi meghajtású vízi jármű egymás felé tart: mindkettő jobbra tér ki.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ha két gépi meghajtású vízi jármű orral pontosan vagy közel egymás felé halad, **mindkettő jobbra tér ki**. Bal oldalukkal haladnak el egymás mellett.\n\nSzembetalálkozáskor egyiknek sincs elsőbbsége. Mindkettőnek cselekednie kell.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Szembetalálkozás: mindkettő jobbra tér ki.",
				props: {
					situation: "head-on",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Így látszik éjszaka",
				markdown:
					"Egy nagy hajó tart feléd. A piros és a zöld oldalfényét, valamint két fehér árbócfényét látod, egymás fölött. A két oldalfény együtt azt jelzi, hogy a hajó egyenesen feléd tart, ezért térj ki jobbra.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Szembetalálkozáskor mindkettő jobbra tér ki.",
					"Ha bizonytalan vagy, hogy az útirányotok keresztezi egymást vagy szembetalálkoztok, kezeld szembetalálkozásként.",
					"A másik járműnek jól kell látnia az irányváltoztatást.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-008",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-009",
			},
		],
		cheatSheet: [
			"Ha orral egymás felé tartanak, mindkét gépi meghajtású jármű jobbra tér ki.",
			"Éjjel mindkét oldalfényt látod.",
			"Ha bizonytalan vagy, kezeld szembetalálkozásként.",
		],
		source: "original",
	},
	{
		slug: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		order: 3,
		title: "Keresztező útirányok",
		summary:
			"Ki tér ki, ha keresztezik egymás útirányát, és mit tesz az elsőbbséggel rendelkező vízi jármű?",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ha két gépi meghajtású vízi jármű útiránya keresztezi egymást, **az tér ki, amelyik a jobb oldalán látja a másikat**. A másiknak elsőbbsége van.\n\nÉjjel a fény segít felismerni a helyzetet: ha a jobb oldaladon lévő jármű **piros** (bal oldali) fényét látod, te térsz ki.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Nézd meg, ki tér ki keresztezéskor, majd válassz más helyzeteket, és hasonlítsd össze őket.",
				props: {
					situation: "crossing",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "A két jármű feladata",
				columns: [
					"Kitérésre kötelezett vízi jármű",
					"Elsőbbséggel rendelkező vízi jármű",
				],
				rows: [
					["a másik tőled jobbra van", "a másik tőled balra van"],
					[
						"időben és egyértelműen cselekszel",
						"tartod az útirányt és a sebességet",
					],
					[
						"jobbra térsz ki, és a másik fara mögött haladsz el",
						"figyeled, mit tesz a másik",
					],
					[
						"nem haladsz át a másik orra előtt",
						"ha a másik nem reagál, öt rövid jelzést adsz",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Elsőbbséggel is tenned kell az összeütközés elkerüléséért. Ha a másik jármű nem tér ki, adj **öt rövid** jelzést. Ha továbbra sem reagál, manőverezhetsz. Ha a másik egyedül már nem tudja elkerülni az összeütközést, **manőverezned kell**. Ilyenkor ne fordulj balra a tőled balra lévő jármű felé.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A másik jobbról jön: te térsz ki.",
					"Pirosat látsz: térj ki. Zöldet látsz: tartsd az útirányod, és figyeld a másikat.",
					"Jobbra térj ki, és a másik fara mögött menj el.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-015",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-016",
			},
		],
		cheatSheet: [
			"Az a jármű tér ki, amelyik a jobb oldalán látja a másikat.",
			"Az elsőbbséggel rendelkező vízi jármű tartja az útirányát és a sebességét.",
			"Jobbra térsz ki, a másik fara mögött.",
			"A másik nem reagál: adj öt rövid jelzést, aztán térj ki te is.",
		],
		source: "original",
	},
	{
		slug: "pretjecanje",
		area: "izbjegavanje-sudara",
		order: 4,
		title: "Előzés",
		summary: "Az előző járműnek mindig ki kell térnie.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Akkor előzöl, ha hátulról, a másik jármű **keresztiránya mögött több mint 22,5°-os szögből** közelítesz. Éjjel ilyenkor csak a farfényét látod.\n\nAz előző jármű **mindig kitér**, legyen gépi meghajtású, vitorlás vagy másféle.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Előzési szektor: a másik jármű keresztiránya mögött.",
				props: {
					situation: "overtaking",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Nyílt tengeren bármelyik oldalon elhaladhatsz, de tarts távolságot, és **ne keresztezd az útirányát az orra előtt**, amíg teljesen meg nem előzted. Előző jármű maradsz addig, amíg el nem haladtál és el nem távolodtál, akkor is, ha közben megváltozik a szög.\n\nSzűk csatornában hangjelzéssel kell egyeztetni az előzést.",
			},
			{
				type: "visual",
				level: "common",
				visual: "overtaking-zone",
				caption:
					"Mozgasd a kishajódat a másik jármű körül, majd indítsd el a teljes előzést.",
				props: {
					mode: "pass",
				},
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Aki előz, kitér.",
					"Előzéskor a vitorlás is kitér.",
					"Az előzött vízi jármű útirányát ne keresztezd.",
					"Ha bizonytalan vagy, kezeld előzésként.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-020",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-021",
			},
		],
		cheatSheet: [
			"Előzéskor több mint 22,5°-kal a keresztirány mögül közelítesz.",
			"Az előző vízi jármű mindig kitér.",
			"Bármelyik oldalon elmehetsz, de ne keresztezd a másik útirányát az orra előtt.",
		],
		source: "original",
	},
	{
		slug: "jedrilice-medusobno",
		area: "izbjegavanje-sudara",
		order: 5,
		title: "Vitorlások találkozása egymással és motoros járművekkel",
		summary:
			"Szabályok a szél felőli és alatti helyzetre, valamint a vitorlások és a motoros járművek találkozására.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Két vitorlával haladó vitorlásnál a szabály attól függ, melyik oldalról kapják a szelet. A nagyvitorla helyzete mutatja a szél irányát: a szél a nagyvitorlával **szemközti** oldalról érkezik.",
			},
			{
				type: "table",
				level: "common",
				caption: "Két vitorlás",
				columns: ["Helyzet", "Ki tér ki"],
				rows: [
					[
						"a szelet különböző oldalról kapjátok",
						"amelyik balról kapja a szelet",
					],
					[
						"a szelet ugyanarról az oldalról kapjátok",
						"amelyik a szél felőli oldalon van (közelebb a szélhez)",
					],
					[
						"a másik a szél felőli oldalon van, és nem látod, melyik oldalról kapja a szelet",
						"te, ha balról kapod a szelet",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Nézd meg, melyik vitorlás tér ki, ha különböző oldalról kapják a szelet. Hasonlítsd össze azzal, amikor azonos oldalról kapják.",
				props: {
					situation: "sail-opposite-tacks",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Ha ugyanarról az oldalról fúj a szél, a szél felőli vitorlás tér ki.",
				props: {
					situation: "sail-same-tack",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**A gépi meghajtású vízi jármű kitér a vitorlával haladó vitorlás elől.** Két kivétel: az előző vitorlás tér ki, szűk csatornában pedig a vitorlás nem akadályozhat olyan nagy hajót, amely csak a csatornában tud haladni.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Különböző oldalról jön a szél: a balról szelet kapó vitorlás tér ki.",
					"Ugyanarról az oldalról jön a szél: a szél felőli vitorlás tér ki.",
					"A motoros jármű tér ki a vitorlás elől, kivéve, ha a vitorlás előz.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-023",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-024",
			},
		],
		cheatSheet: [
			"Különböző oldalon fúj a szél: a balról szelet kapó tér ki.",
			"Azonos oldalon fúj a szél: a szél felőli tér ki.",
			"A szél felőli oldal a nagyvitorlával szemközti oldal.",
			"A gépi meghajtású vízi jármű kitér a vitorlával haladó vitorlás elől.",
		],
		source: "original",
	},
	{
		slug: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		order: 6,
		title: "Melyik jármű tér ki a másik elől?",
		summary:
			"Elsőbbségi sorrend: minél nehezebben manőverezik egy vízi jármű, annál előrébb van a sorrendben.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ha különböző típusú vízi járművek találkoznak, **az tér ki, amelyik könnyebben manőverezik**. A gépi meghajtású vízi jármű a legfordulékonyabb, ezért majdnem mindegyik elől kitér.",
			},
			{
				type: "table",
				level: "common",
				caption: "A legnagyobb elsőbbségtől a legkisebbig",
				columns: ["Vízi jármű", "Melyik jármű elől tér ki"],
				rows: [
					[
						"Manőverezésre képtelen, manőverezésében korlátozott",
						"a listán szereplők közül egyik elől sem",
					],
					["Halászó vízi jármű", "a fölötte lévő kettő elől"],
					["Vitorlával haladó vitorlás", "a fölötte lévő három elől"],
					["Gépi meghajtású vízi jármű", "az összes fölötte lévő elől"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **merülése miatt korlátozott vízi járművet** (három piros fény vagy henger) nem akadályozhatod, kivéve, ha a járműved manőverezésre képtelen vagy manőverezésében korlátozott.\n\nElőzéskor és szűk csatornában a rájuk vonatkozó szabályokat kövesd. Az előző jármű tér ki.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A manőverezésre képtelen és a manőverezésében korlátozott jármű áll a sorrend élén.",
					"Utánuk a halászhajó, a vitorlás és a motoros jármű következik.",
					"A merülése miatt korlátozott járművet ne akadályozd.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-027",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-029",
			},
		],
		cheatSheet: [
			"A sorrend: manőverezésre képtelen jármű és a manőverezésében korlátozott jármű, halászhajó, vitorlás, motoros jármű.",
			"A gépi meghajtású vízi jármű minden előtte álló elől kitér.",
			"A merülése miatt korlátozott járművet ne akadályozd.",
		],
		source: "original",
	},
	{
		slug: "uski-kanali-i-luke",
		area: "izbjegavanje-sudara",
		order: 7,
		title: "Szűk csatornák és kikötőbejáratok",
		summary:
			"A csatorna jobb széle, a nagy hajók és az elsőbbség kikötőből kifelé haladva.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Szűk csatornában tarts a **jobb széléhez** olyan közel, amennyire biztonságos. A 20 m-nél rövidebb járművek, a vitorlások és a halászhajók nem akadályozhatják azt a hajót, amely csak a csatornán belül tud biztonságosan haladni.\n\nHa a csatorna keresztezésével ilyen hajót akadályoznál, várj. A csatornában csak szükség esetén horgonyozz.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Szűk csatorna: jobb szél és hangjelzés a kanyarnál.",
				props: {
					situation: "narrow-channel",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Ha nem látsz be egy kanyart, előtte adj **egy hosszú** jelzést. A csatornában egyeztesd az előzést hangjelzésekkel, és várd meg a beleegyezést.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"A vizsgán azt tanulod, hogy **a kikötőből kifelé tartó vízi járműnek elsőbbsége van** a befelé tartóval szemben. Ezt a horvát tengeri hajózásbiztonsági szabályzat írja elő (NN 52/25, 46. cikk, 2. bekezdés). A befelé tartó jármű nem akadályozhatja a kifelé tartót. Külön szabály vonatkozik a méretre: **20 m**-es hosszig a kikötőben és a bejárata körüli **1 NM** sugarú félkörön belül ki kell térned a nagyobb jármű előtt (46. cikk, 1. bekezdés). Ha a kishajóddal kifelé tartasz, engedd be a nagy kompot. Ha az elsőbbséggel rendelkező vízi jármű úgy látja, hogy a másik nem tartja be a szabályt, legalább öt rövid, gyors hangjelzéssel kell figyelmeztetnie.",
			},
			{
				type: "visual",
				level: "common",
				visual: "harbour-entry",
				caption:
					"Kikötőbejárat: a kisebb jármű kiengedi vagy beengedi a nagyobbat.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Csatorna: haladj a jobb szélen.",
					"20 m alatt ne akadályozd a nagy hajót a csatornában.",
					"A kifelé haladóknak elsőbbségük van a befelé tartókkal szemben. A kikötőbejárat közelében a legfeljebb 20 m-es vízi jármű mindig kitér a nagyobb elől.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **forgalomelválasztási rendszerek** az autópálya sávjaihoz hasonló sávok a nagy hajóknak. Haladj a sáv irányába. Ha keresztezned kell, az útirányod legyen a lehető legközelebb a derékszöghöz. A 20 m-nél rövidebb vízi jármű és a vitorlás nem akadályozhatja a sávban haladó hajókat.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-032",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-034",
			},
		],
		cheatSheet: [
			"A csatornában haladj a jobb szélhez közel.",
			"A 20 m-nél rövidebb járművek és a vitorlások nem akadályozzák a nagy hajókat a csatornában.",
			"A kanyar előtt adj egy hosszú jelzést.",
			"A kifelé tartónak elsőbbsége van (NN 52/25, 46. cikk, 2. bekezdés). Legfeljebb 20 m hosszú járművel a bejárattól 1 NM-en belül térj ki a nagyobb elől (1. bekezdés).",
		],
		source: "original",
	},
	{
		slug: "plovidba-u-smanjenoj-vidljivosti",
		area: "izbjegavanje-sudara",
		order: 8,
		title: "Hajózás ködben",
		summary:
			"Ha a vízi járművek nem látják egymást, egyiknek sincs elsőbbsége. Lassíts, és óvatosan térj ki.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ködben, esőben vagy hóban előfordul, hogy a járművek nem látják egymást. Ilyenkor **egyiknek sincs elsőbbsége**. Minden jármű a látási viszonyokhoz igazodó biztonságos sebességgel halad, a motort gyors manőverhez készenlétben tartja, és ködjelzést ad.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Ha a keresztirányod előtt hallod a jelzést, lassíts a legkisebb kormányozható sebességre, és szükség esetén állj meg.",
					"Ha a jármű csak radaron látszik, és a keresztirányod előtt van, ne fordulj balra, kivéve, ha előzöd.",
					"Ha a vízi jármű oldalt vagy a keresztirányod mögött van, ne fordulj felé.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "sound-signal-player",
				caption: "Ismerd fel a hangjelzésből, ki jelez ködben.",
				props: {
					set: "fog",
					mode: "quiz",
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ha kis hajóval sűrű ködbe kerülsz, lassíts, kapcsold fel a fényeidet, adj hangjelzést, és maradj távol a nagy hajók hajózóútjaitól.",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-037",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-036",
			},
		],
		cheatSheet: [
			"Ködben egyik járműnek sincs elsőbbsége. Mindegyik tesz az összeütközés elkerüléséért.",
			"Ha a keresztirányod előtt hallod a jelzést, lassíts vagy állj meg.",
			"Ha a radar előtted észlel járművet, ne fordulj balra.",
		],
		source: "original",
	},
];

export default translation;
