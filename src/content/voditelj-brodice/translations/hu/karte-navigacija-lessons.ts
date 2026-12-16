import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "pomorska-karta",
		area: "karte-navigacija",
		order: 1,
		title: "Tengeri térkép",
		summary:
			"Mi a tengeri térkép, és hogyan olvasod le a méretarányt, a színeket, a mélységet és a fenék anyagát?",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A tengeri térkép a tenger felülnézeti képe. Látod rajta a partot, a mélységeket, a veszélyeket, a fényeket és a jelzéseket.\n\nHorvátországban a spliti **Horvát Vízrajzi Intézet (Hrvatski hidrografski institut, HHI)** adja ki a térképeket. A térképek **Mercator-vetületben** készülnek. A hosszúsági és szélességi körök egyenesek, amelyek derékszögben metszik egymást, így az állandó útirányt egyenes vonallal jelölheted.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **méretarány** azt mutatja, mennyivel kisebb a térképi ábrázolás a valóságnál. 1:200 000 méretaránynál 1 milliméter a térképen 200 000 mm, vagyis 200 m a valóságban.\n\nMinél kisebb a kettőspont utáni szám, annál **nagyobb a méretarány**. A térkép kisebb területet, de több részletet ábrázol. A legkisebbtől a legnagyobb méretarányig a sorrend: áttekintő térképek, útvonaltervező térképek, parti térképek és kikötőtérképek.",
			},
			{
				type: "example",
				level: "common",
				title: "Melyik térképet válaszd?",
				markdown:
					'Egy csatorna keresztezéséhez elég egy parti térkép, például 1:100 000 méretarányban. Ismeretlen kikötőbe egy részletesebb, például 1:10 000 méretarányú térképet vigyél, hogy minden mólót és sekély részt láss.\n\nA **V pl** rövidítés jelentése "lásd a részlettérképet": az adott helyről van részletesebb ábrázolás.',
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-scale",
				caption:
					"Koppints a méretarányra, és nézd meg, mekkora távolságot jelent 1 cm a térképen.",
				props: {
					scale: "100000",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Térképpélda: koppints egy részletre a jelentéséért",
				props: {
					view: "colours",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Színek és számok a térképen",
				columns: ["Mit látsz?", "Mit jelent?"],
				rows: [
					["Sárga terület", "Szárazföld"],
					["Kék tenger", "Sekélyebb víz"],
					["Fehér tenger", "Mélyebb víz"],
					[
						"Pontozott kör kis kereszttel",
						"Ismeretlen mélységű, hajózásra veszélyes víz alatti szikla",
					],
					["Szám a vízfelületen", "Mélység méterben"],
					["Szám a szárazföldön", "Tengerszint feletti magasság méterben"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Betűk a mélységértékek mellett: a fenék anyaga",
				props: {
					view: "bottom",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Betűk a tengerben: a fenék anyaga",
				columns: ["Betű", "Fenék"],
				rows: [
					["M", "iszap"],
					["P", "homok"],
					["Š", "kavics"],
					["K", "kő"],
					["Šk", "kagylók"],
					["Kor", "korall"],
					["T", "tengeri fű"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"A kék szín határa térképenként eltér: általában a 10 m-es, bizonyos térképeken a 20 m-es mélységvonal. A szín mellett mindig olvasd le a mélységértékeket is.\n\nA fenék anyagának betűjelei horvátok. A nemzetközi térképeken a P kavicsot, az S homokot jelöl.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"A hajózáshoz megbízhatatlan az a térkép, amelyen nem vezetted át a **tengerészeti értesítések (Oglasi za pomorce, OZP)** javításait. A régi térkép nem mutatja az új fényeket, bójákat vagy kábeleket.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Minél kisebb az 1: után álló szám, annál nagyobb a méretarány és annál több a részlet.",
					"A vízfelületen lévő számok mélységet, a szárazföldön lévők magasságot jelölnek, méterben. A mélység egysége a térkép fejlécében szerepel.",
					"Horgonyzáshoz az iszap (M) és a homok (P) a legjobb, a kő (K) a legrosszabb.",
					"A térképen mindig vezesd át az OZP javításait.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-002",
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-005",
			},
		],
		cheatSheet: [
			"A térképeket a spliti HHI adja ki Mercator-vetületben.",
			"1:200 000 méretaránynál 1 mm a térképen 200 m a valóságban.",
			"Kék: sekélyebb víz. Fehér: mélyebb víz. Pontozott kör kis kereszttel: veszélyes víz alatti szikla.",
			"M iszap, P homok, Š kavics, K kő, Šk kagyló.",
			"Hajózáshoz csak az OZP alapján javított térképet használj.",
		],
		source: "original",
	},
	{
		slug: "znakovi-na-karti",
		area: "karte-navigacija",
		order: 2,
		title: "Térképi jelek",
		summary:
			"Kábelek, csővezetékek, horgonyzóhelyek és horgonyzási tilalmak a térképen és a parton.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A tengerfenéken kábelek (villany, telefon) és csővezetékek (víz, gáz, szennyvíz) futnak. A horgony beleakadhat és elszakíthatja őket, és a horgonyt is elveszítheted.\n\nA térkép mutatja, hol vannak a vezetékek, és hol megengedett a horgonyzás.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Térképpélda: koppints a jelre a jelentéséért",
				props: {
					view: "symbols",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Jelek, amelyeket fel kell ismerned",
				columns: ["Jel", "Jelentés"],
				rows: [
					["Hullámos bíbor (magenta) vonal", "Tenger alatti kábel"],
					[
						"Szaggatott magenta vonal felirattal (pl. Oil = olaj, Gas = gáz)",
						"Tenger alatti csővezeték",
					],
					[
						"Áthúzott horgony szaggatott vonallal határolt területen",
						"Tilos horgonyozni",
					],
					["Álló fekete horgony", "Horgonyzóhely"],
					[
						"Horgony és lángjel szaggatott magenta keretben",
						"Veszélyes rakományt szállító hajók horgonyzóhelye",
					],
					[
						"Horgony szaggatott keretben, láng nélkül",
						"Horgonyzóhely (terület)",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A parton is van jelzés. Ahol a tenger alatti kábel, csővezeték vagy kifolyócső a tengerbe ér, **fehér táblán fejjel lefelé fordított fekete horgony** áll. A tengerről is látszik, és azt jelenti, hogy itt tilos horgonyozni és a parthoz kikötni.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**További térképi jelek**: **jachtkikötő** (vitorlás körben), **révkalauz-állomás** (függőleges vonal egy körben), horgonyzóhely nagy és kis hajóknak, kikötőbója, kikötőkapitányság, vámhivatal, üzemanyagtöltő állomás, elkülönített forgalmi útvonalak és a halászati vagy tiltott területek határa.\n\nNemzetközi jelölések (INT 1): jachtkikötő F 11.1, révkalauz beszállási helye T 1.1, horgonyzóhely N 12.1, horgonyzási tilalom N 20.\n\nKábelek és csővezetékek fölött tilos horgonyozni.",
			},
			{
				type: "example",
				level: "common",
				title: "Helyzet egy öbölben",
				markdown:
					"Behajózol egy öbölbe, és a földnyelven fehér táblát látsz fejjel lefelé fordított horgonnyal. A térképen hullámos magenta vonal halad át az öblön. Horgonyozz a vonaltól távol, az öböl olyan részén, ahol nincsenek vezetékek.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Kábelek és csővezetékek fölött tilos horgonyozni és vonóhálóval halászni.",
					"A fehér táblán fejjel lefelé fordított horgony és a térképen áthúzott horgony horgonyzási tilalmat jelez.",
					"A térképen álló fekete horgony horgonyzóhelyet mutat.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-010",
			},
		],
		cheatSheet: [
			"Hullámos magenta vonal: kábel. Feliratos szaggatott magenta vonal: csővezeték.",
			"A vezetékek fölött horgonyozni és vonóhálóval halászni tilos.",
			"Fehér tábla fejjel lefelé fordított fekete horgonnyal a parton: ne horgonyozz.",
			"Fekete horgony: horgonyzóhely. Áthúzott horgony: tilalom. Horgony és láng keretben: veszélyes rakomány.",
			"Jachtkikötő: vitorlás körben. Révkalauz-állomás: kör függőleges vonallal.",
		],
		source: "original",
	},
	{
		slug: "koordinate-i-udaljenost",
		area: "karte-navigacija",
		order: 3,
		title: "Koordináták, távolság és sebesség",
		summary:
			"Földrajzi szélesség és hosszúság, tengeri mérföld, körzővel való mérés és sebességszámítás.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A tengeren minden pontot két szám ír le.\n\nA **földrajzi szélesség** azt mutatja, milyen szögben vagy az Egyenlítőtől északra vagy délre (0° és 90° között, N vagy S). A **földrajzi hosszúság** azt mutatja, milyen szögben vagy Greenwichtől keletre vagy nyugatra (0° és 180° között, E vagy W).\n\nAz Adrián a földrajzi szélesség mindig N, a hosszúság mindig E.",
			},
			{
				type: "example",
				level: "common",
				title: "A helyzet megadása",
				markdown:
					"43° 25,6' N, 16° 38,7' E\n\nElőször a szélesség, utána a hosszúság. Egy fok 60 perc, a perceket egy tizedesjeggyel (tizedpercben) írjuk.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A térkép felső része észak felé mutat. A **szélességi skála** a bal és jobb szélen, a **hosszúsági skála** a felső és alsó szélen fut.\n\nA távolságot **tengeri mérföldben (NM)** mérjük. Egy tengeri mérföld egy perc szélesség.",
			},
			{
				type: "table",
				level: "common",
				caption: "Mértékegységek a navigációban",
				columns: ["Mértékegység", "Érték"],
				rows: [
					["1 tengeri mérföld", "1852 m = 1 perc szélesség"],
					["1 kábelhossz", "egy tized mérföld, kb. 185 m"],
					["1 csomó", "1 mérföld óránként"],
					["Mélység és magasság", "méterben"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Távolságmérés:** tedd a körző egyik hegyét az indulási pontra, a másikat az érkezési pontra. Változatlan nyílással helyezd át a körzőt a **szélességi skálára**, nagyjából az útvonal magasságában, és olvasd le a mérföldeket és a kábelhosszakat.\n\nA hosszúsági skálán soha ne mérj távolságot, mert egy perc hosszúság rövidebb egy mérföldnél.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-dividers",
				caption: "A körző útja az útvonaltól a szélességi skáláig",
			},
			{
				type: "example",
				level: "common",
				title: "Sebesség, út és idő",
				markdown:
					"Út = sebesség × idő.\n\n- 20 NM 4 óra alatt: a sebesség 20 / 4 = **5 csomó**.\n- 12 NM 4 csomóval: az idő 12 / 4 = **3 óra**.\n- 3 óra 7 csomóval: az út 3 × 7 = **21 NM**.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"1 NM = 1852 m = 1 perc szélesség = 10 kábelhossz.",
					"A távolságot mindig az oldalsó szélességi skálán olvasd le.",
					"Egy csomó egy mérföld óránként.",
					"A helyzet megadásakor először a szélesség (N), majd a hosszúság (E) következik.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-014",
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-017",
			},
		],
		cheatSheet: [
			"A szélesség az Egyenlítőtől északra vagy délre (N/S), a hosszúság Greenwichtől keletre vagy nyugatra (E/W) mért szög.",
			"1 NM = 1852 m = 1' szélesség = 10 kábelhossz.",
			"A körzőt a szélességi skálára tedd a térkép bal vagy jobb szélén.",
			"Sebesség = út / idő, csomóban.",
		],
		source: "original",
	},
	{
		slug: "kurs-i-azimut",
		area: "karte-navigacija",
		order: 4,
		title: "Útirány, irányszög és tájolórózsa",
		summary:
			"Útirány és irányszög leolvasása. A szél és az áramlás irányának elnevezése.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Az **útirány** az észak (a meridián) és a kishajó orra által bezárt szög. Az **irányszög** az észak és egy objektum, például egy világítótorony iránya közötti szög.\n\nMindkettőt 0°-tól 360°-ig mérjük az óramutató járásával megegyezően.",
			},
			{
				type: "table",
				level: "common",
				caption: "Fő irányok és negyedek",
				columns: ["Szög", "Irány", "Negyed"],
				rows: [
					["0° (360°)", "észak (N)", "I: 0°-tól 90°-ig"],
					["90°", "kelet (E)", "II: 90°-tól 180°-ig"],
					["180°", "dél (S)", "III: 180°-tól 270°-ig"],
					["270°", "nyugat (W)", "IV: 270°-tól 360°-ig"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "compass-course-calculator",
				caption:
					"Mozgasd a hajó orrát, és figyeld meg, hogyan változik az útirány és a negyed.",
				props: {
					mode: "course",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**A térképről két térképvonalzóval olvasod le az útirányt.** Az egyikkel fedd le az indulási és érkezési pont közötti vonalat. A másik segítségével csúsztasd el elfordítás nélkül, amíg az éle átmegy a legközelebbi tájolórózsa középpontján. A szöget a rózsa szélén olvasd le.\n\nHogy ne tévedj 180°-ot, képzeld a csónak orrát a rózsa középpontjába a haladás irányába fordítva.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-triangles",
				caption:
					"Csúsztasd az első vonalzót a második mentén elfordítás nélkül a tájolórózsa középpontjáig.",
				props: {
					course: 70,
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **szelet** arról az irányról nevezzük el, **ahonnan fúj**, az **áramlást** arról, **amerre folyik**. Az északi szél észak felől érkezik, az északi áramlás észak felé halad.\n\nA szél vagy áramlás az orr felől lassít, a far felől gyorsít, oldalról pedig elsodor.",
			},
			{
				type: "visual",
				level: "common",
				visual: "wind-current-arrows",
				caption:
					"Próbáld ki az irányokat: a szél neve azt mutatja, ahonnan fúj, az áramlásé azt, amerre halad.",
				props: {
					wind: "N",
					current: "N",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Ellenirány",
				markdown:
					"A sziget felé 070°-os útirányban haladsz. Visszafelé az ellenirányt követed: 70 + 180 = **250°**. Ha az összeg nagyobb 360-nál, vonj le 360-at.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Útirány: északtól a hajóorrig. Irányszög: északtól az objektum irányáig.",
					"0° N, 90° E, 180° S, 270° W, az óramutató járásával megegyezően.",
					"Szél: ahonnan fúj. Áramlás: amerre halad.",
					"Ellenirány: adj hozzá vagy vonj le 180°-ot.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-021",
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-023",
			},
		],
		cheatSheet: [
			"Útirány és irányszög: északtól 0°-tól 360°-ig, az óramutató járásával megegyezően.",
			"Az útirány leolvasásához két vonalzóval told át a vonalat a tájolórózsa középpontjáig.",
			"A szél neve: ahonnan fúj. Az áramlás neve: amerre halad. A különbség 180°.",
			"Az oldalról fújó szél elsodor, az orr felől lassít, a far felől gyorsít.",
		],
		source: "original",
	},
	{
		slug: "magnetski-kompas",
		area: "karte-navigacija",
		order: 5,
		title: "Mágneses iránytű",
		summary:
			"Az iránytű részei, a mágneses elhajlás és a deviáció, valamint a valódi útirány átszámítása iránytű szerintire.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A mágneses iránytű az útirány tartására szolgál. A nem mágneses **iránytűházban**, a folyadékban (desztillált víz és alkohol) lebeg egy mágnesrudakkal ellátott rózsa. A rudak 0°-ot az iránytű szerinti észak felé tartják.\n\nA ház **kardánfelfüggesztésben** függ, így a rózsa vízszintes marad a kishajó ringásakor is. A házon az **irányvonal** egy kis rovátka, amely alatt leolvasod az útirányt. Az iránytűnek éjszakai világítása és védőburkolata van.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Az iránytű két hiba miatt tér el a térképi valódi északtól.\n\n- A **mágneses elhajlást** a Föld mágnesessége okozza. A mágneses és a valódi észak eltér. A térképen a rózsa mellett szerepel az értéke és az éves változása.\n- A **deviációt** a kishajó motorja, vas alkatrészei és elektromos berendezései okozzák. Az útiránnyal változik, ezért a hajóhoz **deviációs táblázat** tartozik.\n\nA keleti (E) eltérés pozitív, a nyugati (W) negatív.",
			},
			{
				type: "table",
				level: "B",
				caption: "Háromféle útirány",
				columns: ["Útirány", "Mihez viszonyítod?"],
				rows: [
					["Valódi útirány (Kp)", "a valódi északhoz, ezt rajzolod a térképre"],
					[
						"Mágneses útirány (Km)",
						"a mágneses északhoz: Kp mínusz a mágneses elhajlás",
					],
					[
						"Iránytű szerinti útirány (Kk)",
						"az iránytűhöz: Km mínusz a deviáció",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "A térképtől az iránytűig",
				markdown:
					"Kp = 120°, a mágneses elhajlás +4° (E), a deviáció +1° (E).\n\n1. Km = Kp - mágneses elhajlás = 120 - 4 = **116°**\n2. Kk = Km - deviáció = 116 - 1 = **115°**\n\nVisszafelé, az iránytűről a térképre összeadsz: Kp = Kk + deviáció + mágneses elhajlás.",
			},
			{
				type: "visual",
				level: "B",
				visual: "compass-course-calculator",
				caption:
					"Változtasd meg a mágneses elhajlást és a deviációt, és figyeld az iránytű szerinti útirány változását.",
				props: {
					mode: "variation-deviation",
					trueCourse: 90,
					variation: 3,
					deviation: -2,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ne hagyj az iránytű mellett telefont, hangszórót, szerszámot vagy más vastárgyat. Mindegyik olyan plusz deviációt okozhat, amelyet a táblázat nem vesz figyelembe.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A mágneses elhajlást a Föld mágnesessége okozza. A térképen a tájolórózsa mellett szerepel.",
					"A deviációt a hajó mágnesessége okozza, és az útiránnyal változik.",
					"Keleti: plusz. Nyugati: mínusz.",
					"A térképről az iránytűre kivonsz, az iránytűről a térképre összeadsz.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-029",
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-028",
			},
		],
		cheatSheet: [
			"Nem mágneses ház, kardánfelfüggesztés, irányvonal és világítás.",
			"A mágneses elhajlás a Földtől, a deviáció a hajótól függ.",
			"Kp = Kk + deviáció + mágneses elhajlás (E plusz, W mínusz).",
			"Tartsd távol a telefont és a vastárgyakat az iránytűtől.",
		],
		source: "original",
	},
	{
		slug: "odredivanje-pozicije",
		area: "karte-navigacija",
		order: 6,
		title: "Helyzetmeghatározás",
		summary:
			"Helyzet két irányszögből, irányszög és távolság, a 45°-os és 90°-os szabály, számított és becsült helyzet.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A part közelében a térképen jelölt, látható objektumok alapján állapíthatod meg a helyzeted. Ilyen például a világítótorony, a földnyelv és a harangtorony.\n\n**Egyidejű észlelés:** egyszerre megméred két vagy több objektum irányszögét. Mindegyikhez berajzolsz egy, az objektumból induló vonalat. A vonalak metszéspontja a helyzeted.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Két irányszög, egy metszéspont.",
				props: {
					mode: "fix",
				},
			},
			{
				type: "remember",
				level: "B",
				title: "Így kapsz pontosabb helyzetet",
				items: [
					"Az iránytű irányszögét berajzolás előtt korrigáld a deviációval és a mágneses elhajlással.",
					"Olyan objektumokat válassz, amelyek vonalai közel derékszögben metszik egymást.",
					"Három irányszög egy kis háromszöget ad. A helyzeted a háromszögön belül van.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Irányszög és távolság:** radarral egy ismert objektum is elég. A radar a távolságot, az iránytű vagy a radar az irányszöget adja meg. Ez a leggyorsabb módszer.\n\n**Két eltérő idejű észlelés:** ha csak egy objektumot látsz, kétszer méred meg, és a közben megtett úttal számolsz.",
			},
			{
				type: "example",
				level: "B",
				title: "A 45°-os és 90°-os szabály",
				markdown:
					"A világítótorony 14:00-kor 45°-os orrszögben látszik, 14:20-kor pontosan oldalt (90°) van. 9 csomóval haladsz.\n\n20 perc alatt, vagyis egyharmad óra alatt 9 × 1/3 = 3 NM-t teszel meg. Ekkora a távolság, amikor a világítótorony pontosan oldalt van: **3 NM**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Mozgasd a kishajót a 45°-os helyzetből a 90°-osba.",
				props: {
					mode: "rule",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Számított helyzet:** az utolsó biztos helyzetből berajzolod az útirányt és a megtett utat (sebesség × idő). A **becsült helyzet** a szél és az áramlás hatásával korrigált számított helyzet.\n\nA GPS közvetlenül megadja a helyzeted. Tudnod kell kiszámítani akkor is, ha a GPS meghibásodik.",
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-033",
			},
		],
		cheatSheet: [
			"Két egyidejű irányszög: a helyzet a metszéspontban van.",
			"Radar: irányszög és távolság egy objektumhoz.",
			"45°, majd 90°: a megtett út az oldalt lévő objektum távolsága.",
			"Számított helyzet: útirány, sebesség és idő. Becsült: a szél és az áramlás hatása is számít.",
		],
		source: "original",
	},
	{
		slug: "elektronicka-pomagala",
		area: "karte-navigacija",
		order: 7,
		title: "Elektronikus navigációs eszközök",
		summary: "Radar, mélységmérő, sebességmérő, GPS és elektronikus térképek.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Melyik eszköz mire való?",
				columns: ["Eszköz", "Hogyan működik?", "Mit mutat?"],
				rows: [
					[
						"Radar",
						"rádióhullámokat küld, és érzékeli a visszaverődő jeleket",
						"a part és a vízi járművek képét, irányszögét és távolságát, ködben és éjszaka is",
					],
					[
						"Visszhangos mélységmérő",
						"ultrahangimpulzust küld a fenékig, és érzékeli a visszaverődést",
						"az érzékelő alatti mélységet",
					],
					[
						"Sebességmérő (log)",
						"a hajótest mellett eláramló vizet méri",
						"a vízhez viszonyított sebességet",
					],
					[
						"GPS (GNSS)",
						"nagyjából harminc műhold jeleiből számol",
						"helyzetet, időt, fenékhez viszonyított sebességet",
					],
					[
						"Elektronikus térkép (ENC, ECDIS)",
						"térképet jelenít meg a képernyőn",
						"helyzetedet valós időben a térképen",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **radar** korlátozott látási viszonyok esetén segít a legtöbbet az összeütközés elkerülésében.\n\n**Mélységmérő:** az ultrahang útjának idejét oszd el kettővel, és szorozd meg a vízben terjedő hang kb. 1500 m/s-os sebességével.",
			},
			{
				type: "example",
				level: "B",
				title: "Vízhez és fenékhez viszonyított sebesség",
				markdown:
					"A sebességmérő 7 csomót jelez, az áramlás 2 csomóval tol hátulról. A GPS 7 + 2 = **9 csomó** fenékhez viszonyított sebességet mutat. Ha az áramlás az orr felől jön, vond le a sebességét. Az érkezési időt a fenékhez viszonyított sebességgel számold.",
			},
			{
				type: "visual",
				level: "B",
				visual: "speed-over-ground",
				caption:
					"Állítsd az áramlást szemből, hátulról vagy oldalról érkezőre, és hasonlítsd össze a sebességmérő és a GPS értékét.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Az elektronika meghibásodhat (akkumulátor, biztosíték, jel). Mindig legyen nálad papírtérkép, és tudd GPS nélkül is megállapítani a helyzeted. Az elektronikus térképeket is rendszeresen frissíteni kell.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A radar a környező objektumok távolságát és irányát mutatja. Ködben ez a fő segítség.",
					"Visszhangos mélységmérő: visszhang ideje / 2 × kb. 1500 m/s.",
					"Sebességmérő: a vízhez képest. GPS: a fenékhez képest.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-037",
			},
		],
		cheatSheet: [
			"A radar irányszöget és távolságot mér, ködben is működik.",
			"A mélységmérő az ultrahang visszhangja alapján mér.",
			"A sebességmérő vízhez, a GPS fenékhez viszonyított sebességet mér.",
			"Az ENC-térképeket a papírtérképekhez hasonlóan frissíteni kell.",
		],
		source: "original",
	},
	{
		slug: "nauticke-publikacije",
		area: "karte-navigacija",
		order: 8,
		title: "Hajózási kiadványok",
		summary:
			"Hajózási kézikönyv, fényjegyzék, rádiószolgálati kézikönyv, árapálytáblázatok és tengerészeti értesítések.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A HHI a térképek mellett hajózási kézikönyveket is kiad. A területedhez megfelelő térképet a **tengeri térképek katalógusából (Katalog pomorskih karata)** választhatod ki. Minden térkép száma a bal felső és a jobb alsó sarokban szerepel.",
			},
			{
				type: "table",
				level: "B",
				caption: "Mit hol keresel?",
				columns: ["Kiadvány", "Tartalma"],
				rows: [
					[
						"Peljar (adriai és kishajós hajózási kézikönyv)",
						"kikötők, öblök, csatornák, horgonyzóhelyek, behajózási útmutató, szelek, áramlások, ellátás",
					],
					[
						"Popis svjetala i signala za maglu (fények és ködjelzések jegyzéke)",
						"minden fény száma, helyzete, magassága, színe, periódusa, hatótávolsága, szektorai és ködjelzése",
					],
					[
						"Radio-služba (rádiószolgálat)",
						"parti rádióállomások, csatornák és útmutató a VHF-forgalmazáshoz",
					],
					[
						"Tablice morskih mijena (árapálytáblázatok)",
						"a dagály és az apály ideje és magassága",
					],
					[
						"Oglasi za pomorce (tengerészeti értesítések, OZP)",
						"ideiglenes és állandó térkép- és kézikönyvjavítások",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Az **OZP** havonta jelenik meg. Jelzi az új és megszüntetett fényeket, a fényjellemzők változását, az új bójákat, kábeleket és hullámtörőket. Ezek alapján vezesd át a javításokat a térképeken és a kézikönyvekben.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Peljar: kikötők és horgonyzóhelyek útmutatója.",
					"Fényjegyzék: minden fény részletes adatai.",
					"OZP: havi javítások.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-039",
			},
		],
		cheatSheet: [
			"Az összes kiadványt a spliti HHI adja ki.",
			"Peljar: kikötők, horgonyzóhelyek és útmutatók.",
			"A fények és ködjelzések jegyzéke: a fények adatai.",
			"OZP: havi térképjavítások.",
		],
		source: "original",
	},
];

export default translation;
