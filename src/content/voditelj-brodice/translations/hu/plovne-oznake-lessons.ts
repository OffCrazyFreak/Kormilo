import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "balisaza-i-iala",
		area: "plovne-oznake",
		order: 1,
		title: "Hajózási jelzőrendszer és IALA",
		summary:
			"Miért vannak jelzések a tengeren, ki helyezi ki őket, és mit jelent az IALA A régió?",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A **hajózási jelzőrendszert** a tengeri bóják, oszlopok, fények és világítótornyok alkotják. Mutatják a hajózóutat, a veszélyeket és a tájékozódási pontokat.\n\nA jelzések szabályait az **IALA**, a világítótorony-szolgálatok nemzetközi szervezete hangolja össze. Horvátországban a spliti **Plovput** helyezi ki és tartja karban a jelzéseket.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A világot két **régióra** osztják. A hajózóút jobb és bal oldalának színe különbözik a két régióban.\n\n- **A régió** (Európa, Adria): balra **piros**, jobbra **zöld**.\n- **B régió** (Amerika, Japán, Korea, Fülöp-szigetek): fordítva.",
			},
			{
				type: "source-note",
				level: "common",
				markdown: "Az oldaljel és az égtájjel két jelzéstípus.",
			},
			{
				type: "table",
				level: "common",
				caption: "A jelzéstípusok áttekintése",
				columns: ["Jelzés", "A hozzá tartozó lecke"],
				rows: [
					["Oldaljel", "Oldaljelek"],
					["Égtájjel", "Égtájjelek"],
					[
						"Elszigetelt veszély",
						"Elszigetelt veszélyek, biztonságos vizek és különleges jelek",
					],
					[
						"Biztonságos vizek",
						"Elszigetelt veszélyek, biztonságos vizek és különleges jelek",
					],
					[
						"Különleges jel",
						"Elszigetelt veszélyek, biztonságos vizek és különleges jelek",
					],
					[
						"Új veszély",
						"Elszigetelt veszélyek, biztonságos vizek és különleges jelek",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Koppints a jelzésre, és nézd meg a színét, a csúcsjelét, a fényét és az elhaladás oldalát.",
				props: {
					focus: "all",
				},
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Az Adria az IALA A régióban van: balra piros, jobbra zöld.",
					"Az A és a B az IALA két régiója.",
					"Horvátországban a Plovput helyezi ki a jelzéseket, a térképeket a HHI adja ki.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-003",
			},
		],
		cheatSheet: [
			"Hajózási jelzőrendszer: tengeri jelzések rendszere.",
			"IALA A régió (Adria): piros balra, zöld jobbra.",
			"A Plovput helyezi ki és tartja karban a jelzéseket.",
			"Hat típus van: oldaljel, égtájjel, elszigetelt veszély jele, biztonságos víz jele, különleges jel és új veszély jele.",
		],
		source: "original",
	},
	{
		slug: "lateralne-oznake",
		area: "plovne-oznake",
		order: 2,
		title: "Oldaljelek",
		summary:
			"Balra piros, jobbra zöld: formák, csúcsjelek, kikötői fények és csatornaelágazások.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Az oldaljelek a csatornák, átjárók és kikötőbejáratok **bal és jobb oldalát** jelölik.\n\nAz oldalakat a **jelölési irány** szerint értjük, amely a tenger felől a kikötő felé mutat. Behajózáskor a piros jelet balra, a zöldet jobbra hagyod. Kihajózáskor fordítva.",
			},
			{
				type: "table",
				level: "common",
				caption: "Oldaljelek az A régióban",
				columns: ["", "Bal oldal", "Jobb oldal"],
				rows: [
					["Szín", "piros", "zöld"],
					["Forma", "henger, oszlop vagy rúd", "kúp, oszlop vagy rúd"],
					["Csúcsjel", "piros henger", "felfelé mutató zöld kúp"],
					["Fény", "piros", "zöld"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Fordítsd meg a haladás irányát, és figyeld meg, hogyan változik az elhaladás oldala.",
				props: {
					focus: "lateral",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **kikötői fényekre** ugyanez vonatkozik. A tenger felől nézve a bal oldali hullámtörőn **piros**, a jobb oldalin **zöld** fény látszik. A kettő között hajózz be.",
			},
			{
				type: "example",
				level: "common",
				title: "Így jegyezd meg",
				markdown:
					"A tenger felől hazafelé a piros a bal kezed, a zöld a jobb kezed felől van. Kihajózáskor minden megfordul.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Csatornaelágazás:** az elágazásnál a jelzés mutatja, melyik a főág.\n\n- Piros, széles zöld sávval: hagyd balra, **a főcsatorna jobbra van**.\n- Zöld, széles piros sávval: hagyd jobbra, **a főcsatorna balra van**.\n\nA fény ritmusa **Fl(2+1)**: két villanás, aztán egy. A szokásos oldaljelek bármelyik más ritmust használhatják.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A hajózóutak jelölési rendszeréről szóló horvát szabályzat (NN 39/20, 33. cikk) és a HHI fényjegyzéke szerint a **hidak** alatt az átjáró bal oldalát piros négyszögletes tábla és piros fény, jobb oldalát felfelé mutató zöld egyenlő oldalú háromszög és zöld fény jelöli. A legbiztonságosabb átjárót függőleges piros-fehér sávos kerek tábla és fehér fény mutatja. A bal és jobb oldalt az oldaljelekhez hasonlóan a nyílt tenger felől érkezve állapítod meg.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Behajózás: piros balra, zöld jobbra.",
					"Kihajózás: fordítva.",
					"Bal oldaljel: piros henger. Jobb oldaljel: zöld kúp.",
					"Kikötői fények a tenger felől: piros balra, zöld jobbra.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-005",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-011",
			},
		],
		cheatSheet: [
			"Jelölési irány: a tenger felől a kikötő felé.",
			"Balra: piros, henger, piros fény.",
			"Jobbra: zöld, felfelé mutató kúp, zöld fény.",
			"Elágazás: az alapszín adja meg a jel oldalát, a fény Fl(2+1), a főcsatorna a másik oldalra esik.",
		],
		source: "original",
	},
	{
		slug: "kardinalne-oznake",
		area: "plovne-oznake",
		order: 3,
		title: "Égtájjelek",
		summary:
			"Fekete-sárga N, E, S és W jelzések: színek, kúpok, fények és az elhaladás oldala.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Az égtájjel veszély (sekély víz, szikla) mellett áll, és azt mutatja, **melyik oldalon biztonságos a víz**.\n\nA jel neve adja meg az elhaladás oldalát. Az **északi** jeltől **északra** haladj el, a délitől délre, és ugyanígy keleten vagy nyugaton. Az északi negyed NW és NE közé esik. A többi az óramutató járásával megegyezően követi.",
			},
			{
				type: "visual",
				level: "common",
				visual: "cardinal-quadrant",
				caption:
					"Vezesd körbe a kishajót a veszély körül, és figyeld, melyik jel jelenik meg.",
				props: {
					mode: "explore",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "A négy égtájjel",
				columns: ["Jelzés", "Kúpok a jel tetején", "Színek felülről lefelé"],
				rows: [
					["Észak (N)", "mindkét csúcs felfelé mutat", "fekete a sárga fölött"],
					["Kelet (E)", "a talpak összeérnek", "fekete, sárga sáv, fekete"],
					["Dél (S)", "mindkét csúcs lefelé mutat", "sárga a fekete fölött"],
					["Nyugat (W)", "a csúcsok összeérnek", "sárga, fekete sáv, sárga"],
				],
			},
			{
				type: "example",
				level: "common",
				title: "A kúpok a fekete részt mutatják",
				markdown:
					"A kúp csúcsa a fekete szín felé mutat. Észak: a csúcsok felfelé, a fekete felül van. Dél: a csúcsok lefelé, a fekete alul van. Nyugat: a csúcsok középre mutatnak, a fekete sáv középen van. Kelet: a csúcsok kifelé mutatnak, a fekete felül és alul látszik.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Az égtájjelek **fénye** mindig **fehér**, és gyorsan villan (**Q** vagy **VQ**). Ezeket a Világítótornyok és fényjellemzők leckében is megtalálod. A villanások száma az óralap számait követi.",
			},
			{
				type: "table",
				level: "B",
				caption: "Az égtájjelek fényei",
				columns: ["Jelzés", "Az óralapon", "Fény"],
				rows: [
					["Észak", "12", "folyamatos Q vagy VQ"],
					["Kelet", "3", "VQ(3) 5s vagy Q(3) 10s"],
					["Dél", "6", "VQ(6)+LFl 10s vagy Q(6)+LFl 15s"],
					["Nyugat", "9", "VQ(9) 10s vagy Q(9) 15s"],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A jel nevével megadott oldalon haladj el.",
					"A kúpok csúcsai mutatják, hol van a fekete.",
					"Fehér fény: 3 villanás kelet, 6 és egy hosszú dél, 9 nyugat, megszakítás nélküli villanás észak.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-020",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-022",
			},
		],
		cheatSheet: [
			"Fekete-sárga jelzések, a tetejükön két fekete kúppal.",
			"A név az elhaladás oldalát jelöli (N mellett északra haladj).",
			"N: felfelé mutató csúcsok, S: lefelé mutató csúcsok, E: a talpak összeérnek, W: a csúcsok összeérnek.",
			"Fehér fény az óralap szerint: N folyamatos villogás, E 3, S 6 és egy hosszú, W 9.",
		],
		source: "original",
	},
	{
		slug: "ostale-oznake",
		area: "plovne-oznake",
		order: 4,
		title: "Elszigetelt veszélyek, biztonságos vizek és különleges jelek",
		summary:
			"További jeltípusok, amelyeket nappali és éjszakai jelzéseikről ismerhetsz fel.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "common",
				caption: "A többi jelzés nappal",
				columns: ["Jelzés", "Megjelenés", "Csúcsjel", "Jelentés"],
				rows: [
					[
						"Elszigetelt veszély",
						"fekete, egy vagy több piros sávval",
						"két fekete gömb",
						"hajózható vízzel körülvett kis veszély",
					],
					[
						"Biztonságos vizek",
						"függőleges piros és fehér sávok",
						"egy piros gömb",
						"a jel körül biztonságosan hajózható a víz",
					],
					[
						"Különleges jel",
						"sárga, bármilyen formájú",
						"sárga X",
						"különleges rendeltetésű terület",
					],
					[
						"Új veszély",
						"függőleges kék és sárga sávok",
						"sárga álló kereszt",
						"a térképeken még nem szereplő veszély",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Hasonlítsd össze a csúcsjeleket: két gömb, egy gömb, X és kereszt.",
				props: {
					focus: "other",
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Az **elszigetelt veszélyt** bármelyik oldalról elkerülheted, de tarts tőle távolságot. Az **új veszélyt** nagy ívben kerüld meg. A térképen még nem szerepel, és gyakran friss hajóroncsról van szó.",
			},
			{
				type: "table",
				level: "B",
				caption: "A többi jelzés éjszaka",
				columns: ["Jelzés", "Fény"],
				rows: [
					["Elszigetelt veszély", "fehér, Fl(2)"],
					[
						"Biztonságos vizek",
						"fehér: Iso, Oc, 10 másodpercenként hosszú villanás vagy Morse A",
					],
					[
						"Különleges jel",
						"sárga, a többi jelzés fehér fényétől megkülönböztethető ritmussal",
					],
					[
						"Új veszély",
						"felváltva kék és sárga (egyenként 1 s, közöttük 0,5 s szünet), a kikötőkapitányság döntése alapján Morse D radarválasszal is",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Két fekete gömb: elszigetelt veszély (éjszaka fehér Fl(2)).",
					"Függőleges piros-fehér sávok és piros gömb: biztonságos víz.",
					"Sárga jel sárga X-szel: különleges jel.",
					"Kék-sárga jel sárga kereszttel: új veszély.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-029",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-032",
			},
		],
		cheatSheet: [
			"Elszigetelt veszély: fekete-piros, két fekete gömb, fehér Fl(2).",
			"Biztonságos víz: függőleges piros-fehér sávok, piros gömb, Iso, Oc, LFl 10s vagy Mo(A).",
			"Különleges jel: sárga, sárga X, sárga fény.",
			"Új veszély: kék-sárga sávok, sárga kereszt, kék és sárga fény.",
		],
		source: "original",
	},
	{
		slug: "karakteristike-svjetla",
		area: "plovne-oznake",
		order: 5,
		title: "Világítótornyok és fényjellemzők",
		summary:
			"A térképi fényjelölés olvasása: szín, ritmus, periódus, magasság, hatótávolság és szektorok.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Minden tengeri fénynek saját **ritmusa** van, amelyről éjjel felismerheted. Ha két világítótornyot összetévesztesz, rosszul határozhatod meg a helyzeted. Ezért tudnod kell elolvasni a térképi fényjelölést.\n\nA horvát térképeken a színeket horvát betűkkel, a ritmust gyakran nemzetközi rövidítéssel jelölik.",
			},
			{
				type: "table",
				level: "B",
				caption: "Színek és ritmusok",
				columns: ["Jelzés", "Jelentés"],
				rows: [
					["B / C / Z / Ž", "fehér / piros / zöld / sárga"],
					["F", "folyamatos fény, megszakítás nélkül"],
					[
						"Fl (HHI: Bl)",
						"villanás: a világos szakasz rövidebb a sötétnél, percenként 50-nél kevesebb villanás",
					],
					["Fl(4)", "négyes villanáscsoport"],
					["LFl (HHI: DBl)", "hosszú villanás, legalább 2 s"],
					[
						"Oc (HHI: Pk)",
						"megszakított fény: a világos szakasz hosszabb a sötétnél",
					],
					[
						"Iso (HHI: Izo)",
						"egyenlő ütemű fény: azonos hosszúságú világos és sötét szakasz",
					],
					[
						"Q / VQ (HHI: K / VK)",
						"gyors (percenként 50-79) / igen gyors (percenként 80-159) villanás",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Így olvasd: B C Bl(2) 8s 14m 12-9M",
				markdown:
					"- **B C**: a fény fehér és piros (különböző szektorokban)\n- **Bl(2)**: kettes csoportokban villan\n- **8s**: a csoport 8 másodpercenként ismétlődik\n- **14m**: a fény 14 m-rel a tengerszint fölött van\n- **12-9M**: a fehér fény 12, a piros 9 mérföldről látszik",
			},
			{
				type: "visual",
				level: "B",
				visual: "light-characteristic-reader",
				caption:
					"Írj be vagy válassz egy fényjelölést, és nézd meg, hogyan világít.",
				props: {
					code: "B C Bl(2) 8s 14m 12-9M",
					showSectors: true,
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Szektorok:** sok fény különböző irányokban különböző színű. A színes, általában piros szektorok a sekély vizet és a sziklákat fedik. A "Pot" a sötét szektort jelöli, ahonnan nem látható a fény.\n\nA színes szektor veszélyt jelezhet, a fehér pedig a hajóutat mutathatja. Irányváltás előtt ellenőrizd a tengeri térképen a helyzetedet, a veszélyeket és a szektorhatárokat.',
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A jelölés sorrendje: szín, ritmus, periódus, magasság, hatótávolság.",
					"Iso: a fény és a sötét egyenlő ideig tart. Oc: a fény tovább tart. Fl: a sötét tart tovább.",
					"Több hatótávolság esetén a számok a jelölés elején lévő színek sorrendjét követik.",
					"Ha változik a szín, irányváltás előtt ellenőrizd a helyzetedet, a veszélyeket és a szektorhatárokat.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-035",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-038",
			},
		],
		cheatSheet: [
			"B fehér, C piros, Z zöld, Ž sárga.",
			"Fl/Bl villanás, Oc/Pk megszakított fény, Iso/Izo egyenlő ütem, LFl/DBl hosszú (legalább 2 s), Q/K gyors, VQ/VK igen gyors.",
			"Jelölés: szín, ritmus, periódus (s), magasság (m), hatótávolság (M).",
			"Ellenőrizd a szektorhatárokat a térképen. A „Pot” az eltakart szektort jelöli, ahonnan a fény nem látható.",
		],
		source: "original",
	},
];

export default translation;
