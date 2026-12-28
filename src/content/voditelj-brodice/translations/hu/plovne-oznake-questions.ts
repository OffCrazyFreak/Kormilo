import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "plovne-oznake-001",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Melyik IALA régióba tartozik az Adriai-tenger?",
		options: [
			{
				id: "a",
				text: "Az A régióba",
				correct: true,
			},
			{
				id: "b",
				text: "A B régióba",
				correct: false,
			},
			{
				id: "c",
				text: "Az Adriának saját, külön rendszere van",
				correct: false,
			},
			{
				id: "d",
				text: "Az Adria északi része az A, a déli része a B régióba tartozik",
				correct: false,
			},
		],
		explanation:
			"Egész Európa, így az Adria is az IALA A régióba tartozik. A hajózóút bal oldala piros, a jobb oldala zöld.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-002",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt:
			"Ki helyezi ki és tartja karban a világítótornyokat és a bójákat Horvátországban?",
		options: [
			{
				id: "a",
				text: "Horvát Vízrajzi Intézet (Hrvatski hidrografski institut)",
				correct: false,
			},
			{
				id: "b",
				text: "A spliti Plovput",
				correct: true,
			},
			{
				id: "c",
				text: "A Belügyminisztérium",
				correct: false,
			},
			{
				id: "d",
				text: "Minden jachtkikötő a sajátjait",
				correct: false,
			},
		],
		explanation:
			"A spliti Plovput helyezi ki és tartja karban a hajózásbiztonsági létesítményeket (világítótornyok, fények és jelzések). A HHI térképeket és kézikönyveket ad ki.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-003",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Mit jelent az IALA A és az IALA B?",
		options: [
			{
				id: "a",
				text: "Két jelzéstípus: az A az oldaljeleké, a B az égtájjeleké",
				correct: false,
			},
			{
				id: "b",
				text: "Két világrégió, ahol különböző szín jelöli a hajózóút bal és jobb oldalát",
				correct: true,
			},
			{
				id: "c",
				text: "A kishajóvezetői engedély két kategóriája",
				correct: false,
			},
			{
				id: "d",
				text: "Nappali és éjszakai jelzések",
				correct: false,
			},
		],
		explanation:
			"Az A és a B két régió. Az A régióban (Európa) balra piros, a B régióban (Amerika, Japán, Korea, Fülöp-szigetek) balra zöld. Az oldaljel és az égtájjel két külön jelzéstípus, mindkét régióban használják őket.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-004",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Mi alapján döntöd el, melyik a hajózóút bal és jobb oldala?",
		options: [
			{
				id: "a",
				text: "A jelölési irány szerint, a tenger felől a kikötőbe tartva",
				correct: true,
			},
			{
				id: "b",
				text: "A szél iránya szerint",
				correct: false,
			},
			{
				id: "c",
				text: "Mindig északról délre nézve",
				correct: false,
			},
			{
				id: "d",
				text: "Az adott pillanatban követett saját haladási irányod szerint",
				correct: false,
			},
		],
		explanation:
			"Az oldaljelek a jelölési iránynak felelnek meg: a tenger felől a kikötő felé, vagy a csatornán felfelé. Kihajózáskor a két oldal felcserélődik.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-005",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Behajózol egy kikötőbe, és piros bóját látsz magad előtt. Melyik oldaladon hagyod?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "port",
				direction: "inbound",
			},
		},
		options: [
			{
				id: "a",
				text: "A bal oldaladon",
				correct: true,
			},
			{
				id: "b",
				text: "A jobb oldaladon",
				correct: false,
			},
			{
				id: "c",
				text: "Mindegy",
				correct: false,
			},
			{
				id: "d",
				text: "Nem haladhatsz el mellette, a behajózás tilalmát jelöli",
				correct: false,
			},
		],
		explanation:
			"Az A régióban a piros oldaljel a hajózóút bal oldalát jelöli behajózáskor. Hagyd a bal oldaladon.",
		ruleRef: "IALA A régió",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-006",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt: "Milyen csúcsjel van a jobb oldaljelen az A régióban?",
		options: [
			{
				id: "a",
				text: "Felfelé mutató zöld kúp",
				correct: true,
			},
			{
				id: "b",
				text: "Piros henger",
				correct: false,
			},
			{
				id: "c",
				text: "Két fekete gömb",
				correct: false,
			},
			{
				id: "d",
				text: "Sárga kereszt (X)",
				correct: false,
			},
		],
		explanation:
			"A jobb oldal zöld, csúcsjele felfelé mutató zöld kúp. A bal oldal csúcsjele piros henger.",
		ruleRef: "IALA A régió",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-007",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt: "Milyen alakú a bal oldali bója az A régióban?",
		options: [
			{
				id: "a",
				text: "Kúp",
				correct: false,
			},
			{
				id: "b",
				text: "Henger (vagy oszlop)",
				correct: true,
			},
			{
				id: "c",
				text: "Gömb",
				correct: false,
			},
			{
				id: "d",
				text: "Kereszt",
				correct: false,
			},
		],
		explanation:
			"A bal oldaljel piros henger (vagy oszlop, esetleg rúd). A jobb oldaljel zöld kúp (vagy oszlop).",
		ruleRef: "IALA A régió",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-008",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Oldaljelekkel jelölt csatornán hajózol ki a kikötőből. Melyik oldaladon hagyod a zöld jelzéseket?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "starboard",
				direction: "outbound",
			},
		},
		options: [
			{
				id: "a",
				text: "A jobb oldaladon",
				correct: false,
			},
			{
				id: "b",
				text: "A bal oldaladon",
				correct: true,
			},
			{
				id: "c",
				text: "A zöld jelzések csak behajózáskor érvényesek",
				correct: false,
			},
			{
				id: "d",
				text: "Két zöld jelzés között haladsz el",
				correct: false,
			},
		],
		explanation:
			"A jeleket a behajózás irányában helyezik ki. Kihajózáskor fordítva van: a zöld balra, a piros jobbra marad.",
		ruleRef: "IALA A régió",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-009",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Éjjel közeledsz a kikötő bejáratához. Milyenek a kikötői fények a tenger felől nézve?",
		options: [
			{
				id: "a",
				text: "Balra piros, jobbra zöld",
				correct: true,
			},
			{
				id: "b",
				text: "Balra zöld, jobbra piros",
				correct: false,
			},
			{
				id: "c",
				text: "Mindkettő fehér",
				correct: false,
			},
			{
				id: "d",
				text: "Balra sárga, jobbra fehér",
				correct: false,
			},
		],
		explanation:
			"A tenger felől a bejáratot nézve balra piros, jobbra zöld fény látszik. A két fény között hajózz be.",
		ruleRef: "IALA A régió",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-010",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "true-false",
		prompt: "Ha a jobb oldaljelen van fény, az zöld.",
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
			"Az oldaljel fénye ugyanolyan színű, mint a jelzés. A jobb oldali zöld jel fénye zöld, a bal oldali piros jelé piros.",
		ruleRef: "IALA A régió",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-011",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Behajózáskor a csatorna elágazásánál piros jelet látsz, széles zöld sávval. Hol van a főcsatorna?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "preferred-channel-starboard",
				direction: "inbound",
			},
		},
		options: [
			{
				id: "a",
				text: "Jobbra, a jelet a bal oldaladon hagyod",
				correct: true,
			},
			{
				id: "b",
				text: "Balra, a jelet a jobb oldaladon hagyod",
				correct: false,
			},
			{
				id: "c",
				text: "Mindkét csatorna egyformán jó",
				correct: false,
			},
			{
				id: "d",
				text: "A jel azt mutatja, hogy a csatorna zárva van",
				correct: false,
			},
		],
		explanation:
			"Az alapszín piros, így a jel bal oldaljelként működik. Balra hagyod, a főcsatorna jobbra vezet. A fénye piros, Fl(2+1) ritmusú.",
		ruleRef: "IALA A régió",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-012",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt: "Melyik jelzéshez tartozik az összetett Fl(2+1) fényritmus?",
		options: [
			{
				id: "a",
				text: "A csatornaelágazás jeléhez",
				correct: true,
			},
			{
				id: "b",
				text: "Az égtájjelekhez",
				correct: false,
			},
			{
				id: "c",
				text: "A biztonságos víz jeléhez",
				correct: false,
			},
			{
				id: "d",
				text: "Minden kikötői fényhez",
				correct: false,
			},
		],
		explanation:
			"A szokásos oldaljelek bármelyik más ritmust használhatják. Az Fl(2+1) ritmus (két villanás, aztán egy) csak a csatornaelágazás jeleié.",
		ruleRef: "IALA A régió",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-013",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Milyen színűek az égtájjelek?",
		options: [
			{
				id: "a",
				text: "Feketék és sárgák",
				correct: true,
			},
			{
				id: "b",
				text: "Pirosak és fehérek",
				correct: false,
			},
			{
				id: "c",
				text: "Feketék és pirosak",
				correct: false,
			},
			{
				id: "d",
				text: "Kékek és sárgák",
				correct: false,
			},
		],
		explanation:
			"Mind a négy égtájjel fekete-sárga. A színek elrendezése és a két fekete kúpból álló csúcsjel különbözteti meg őket.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-014",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Melyik oldalon haladsz el az északi (N) égtájjel mellett?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "N",
			},
		},
		options: [
			{
				id: "a",
				text: "Északi oldalán",
				correct: true,
			},
			{
				id: "b",
				text: "Déli oldalán",
				correct: false,
			},
			{
				id: "c",
				text: "Bármelyik oldalán",
				correct: false,
			},
			{
				id: "d",
				text: "Keleti oldalán",
				correct: false,
			},
		],
		explanation:
			"Az égtájjel neve mondja meg, merre biztonságos a víz. Az északi jeltől északra van a biztonságos víz, délre a veszély.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-015",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"A csúcsjel két fekete kúp, mindkettő felfelé mutat. Melyik jelzés ez?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "N",
			},
		},
		options: [
			{
				id: "a",
				text: "Északi égtájjel",
				correct: true,
			},
			{
				id: "b",
				text: "Déli égtájjel",
				correct: false,
			},
			{
				id: "c",
				text: "Keleti égtájjel",
				correct: false,
			},
			{
				id: "d",
				text: "Jobb oldaljel",
				correct: false,
			},
		],
		explanation:
			"A két felfelé mutató csúcs az északi jelet mutatja. A déli jel mindkét csúcsa lefelé mutat, a keletin a talpak, a nyugatin a csúcsok érnek össze.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-016",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"A csúcsjel két fekete kúp, mindkettő lefelé mutat. Melyik jelzés ez?",
		options: [
			{
				id: "a",
				text: "Északi égtájjel",
				correct: false,
			},
			{
				id: "b",
				text: "Déli égtájjel",
				correct: true,
			},
			{
				id: "c",
				text: "Nyugati égtájjel",
				correct: false,
			},
			{
				id: "d",
				text: "Elszigetelt veszély",
				correct: false,
			},
		],
		explanation:
			"A lefelé mutató csúcsok a déli jelet mutatják. A biztonságos víz a jeltől délre van.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-017",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"A jel fekete, középen széles sárga sávval, a tetején lévő kúpok talpa összeér. Melyik jelzés ez?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "E",
			},
		},
		options: [
			{
				id: "a",
				text: "Nyugati égtájjel",
				correct: false,
			},
			{
				id: "b",
				text: "Keleti égtájjel",
				correct: true,
			},
			{
				id: "c",
				text: "Déli égtájjel",
				correct: false,
			},
			{
				id: "d",
				text: "Biztonságos víz jele",
				correct: false,
			},
		],
		explanation:
			"A keleti jel kúpjai talpukkal érintkeznek (rombusz alak). A csúcsok felfelé és lefelé mutatnak. A fekete felül és alul látható, középen van a sárga sáv.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-018",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"A jel sárga, középen széles fekete sávval, a tetején lévő kúpok csúcsa összeér. Melyik jelzés ez?",
		options: [
			{
				id: "a",
				text: "Nyugati égtájjel",
				correct: true,
			},
			{
				id: "b",
				text: "Keleti égtájjel",
				correct: false,
			},
			{
				id: "c",
				text: "Északi égtájjel",
				correct: false,
			},
			{
				id: "d",
				text: "Különleges jel",
				correct: false,
			},
		],
		explanation:
			"A nyugati jel kúpjai csúcsukkal érintkeznek (homokóra alak). A csúcsok középre mutatnak, így a fekete sáv középen van.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-019",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Az égtájjel felül sárga, alul fekete. Melyik jelzés ez?",
		options: [
			{
				id: "a",
				text: "Északi",
				correct: false,
			},
			{
				id: "b",
				text: "Déli",
				correct: true,
			},
			{
				id: "c",
				text: "Keleti",
				correct: false,
			},
			{
				id: "d",
				text: "Nyugati",
				correct: false,
			},
		],
		explanation:
			"A kúpok csúcsai mutatják, hol van a fekete. A déli jel csúcsai lefelé mutatnak, így alul fekete, felül sárga. Az északi fordított: felül fekete, alul sárga.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-020",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Az orrod előtt déli (S) égtájjelet látsz. Hogyan haladsz el biztonságosan mellette?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "S",
			},
		},
		options: [
			{
				id: "a",
				text: "A jeltől délre haladok el",
				correct: true,
			},
			{
				id: "b",
				text: "A jeltől északra haladok el",
				correct: false,
			},
			{
				id: "c",
				text: "Bármelyik oldalán szorosan mellette haladok el",
				correct: false,
			},
			{
				id: "d",
				text: "Meg kell állnom és várnom",
				correct: false,
			},
		],
		explanation:
			"A déli jel azt mutatja, hogy tőle délre biztonságos a víz. A veszély északra van, ezért délről kerüld meg a jelet.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-021",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Milyen színű az égtájjelek fénye?",
		options: [
			{
				id: "a",
				text: "Fehér",
				correct: true,
			},
			{
				id: "b",
				text: "Sárga",
				correct: false,
			},
			{
				id: "c",
				text: "Piros",
				correct: false,
			},
			{
				id: "d",
				text: "Felváltva piros és zöld",
				correct: false,
			},
		],
		explanation:
			"Mindegyik égtájjel fénye fehér. A gyors villanások száma különbözteti meg őket.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-022",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Éjjel fehér fényt látsz: három igen gyors villanás, majd sötét, 5 másodpercenként (VQ(3) 5s). Melyik jelzés ez?",
		media: {
			visual: "light-characteristic-reader",
			props: {
				code: "VQ(3) 5s",
				color: "W",
			},
		},
		options: [
			{
				id: "a",
				text: "Keleti égtájjel",
				correct: true,
			},
			{
				id: "b",
				text: "Nyugati égtájjel",
				correct: false,
			},
			{
				id: "c",
				text: "Déli égtájjel",
				correct: false,
			},
			{
				id: "d",
				text: "Elszigetelt veszély",
				correct: false,
			},
		],
		explanation:
			"A villanások száma az óralapot követi: kelet 3 óránál van, ezért hármat villan. Dél 6-ot és egy hosszút, nyugat 9-et, észak megszakítás nélkül villan.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-023",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Melyik jelzéshez tartozik a Q(6)+LFl 15s fény?",
		options: [
			{
				id: "a",
				text: "A déli égtájjelhez",
				correct: true,
			},
			{
				id: "b",
				text: "A keleti égtájjelhez",
				correct: false,
			},
			{
				id: "c",
				text: "A csatornaelágazás jeléhez",
				correct: false,
			},
			{
				id: "d",
				text: "A biztonságos víz jeléhez",
				correct: false,
			},
		],
		explanation:
			"Hat gyors és egy hosszú villanás a déli jel. A hosszú villanás segít megkülönböztetni a hatos csoportot a hármastól és a kilencestől.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-024",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"Az égtájjel megszakítás nélkül gyors fehér villanásokat ad. Melyik jelzés ez?",
		options: [
			{
				id: "a",
				text: "Északi",
				correct: true,
			},
			{
				id: "b",
				text: "Keleti",
				correct: false,
			},
			{
				id: "c",
				text: "Déli",
				correct: false,
			},
			{
				id: "d",
				text: "Nyugati",
				correct: false,
			},
		],
		explanation:
			"Észak 12 óránál van. Villanáscsoport helyett a jel fényének Q vagy VQ villanásai folyamatosan követik egymást.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-025",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "multi",
		prompt: "Milyen fénye lehet a nyugati (W) égtájjelnek?",
		options: [
			{
				id: "a",
				text: "VQ(9) 10s",
				correct: true,
			},
			{
				id: "b",
				text: "Q(9) 15s",
				correct: true,
			},
			{
				id: "c",
				text: "Q(3) 10s",
				correct: false,
			},
			{
				id: "d",
				text: "VQ(6)+LFl 10s",
				correct: false,
			},
		],
		explanation:
			"Nyugat 9 óránál van, ezért kilences villanáscsoportja van: VQ(9) 10 másodpercenként vagy Q(9) 15 másodpercenként. A Q(3) a keleti, a VQ(6)+LFl a déli jelé.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-026",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt: "Mit jelöl a két egymás fölött lévő fekete gömbből álló csúcsjel?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "isolated-danger",
			},
		},
		options: [
			{
				id: "a",
				text: "Elszigetelt veszélyt",
				correct: true,
			},
			{
				id: "b",
				text: "Biztonságos vizet",
				correct: false,
			},
			{
				id: "c",
				text: "Horgonyzóhelyet",
				correct: false,
			},
			{
				id: "d",
				text: "Kikötőbejáratot",
				correct: false,
			},
		],
		explanation:
			"Az elszigetelt veszély jelének tetején két fekete gömb van. A jel teste fekete, egy vagy több széles piros sávval.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-027",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Mit jelöl egy függőleges piros-fehér sávos bója, a tetején piros gömbbel?",
		options: [
			{
				id: "a",
				text: "Biztonságos vizet a jel körül, például a hajózóút kezdetén",
				correct: true,
			},
			{
				id: "b",
				text: "Új veszélyt",
				correct: false,
			},
			{
				id: "c",
				text: "A csatorna bal oldalát",
				correct: false,
			},
			{
				id: "d",
				text: "Hajózási tilalmi övezetet",
				correct: false,
			},
		],
		explanation:
			"A biztonságos víz jele azt jelzi, hogy körülötte biztonságosan hajózható a víz. Gyakran a hajózóút megközelítési pontján vagy a középvonalán áll.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-028",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt: "Mi a sárga bója, amelynek a tetején sárga X alakú kereszt van?",
		options: [
			{
				id: "a",
				text: "Különleges jel (például fürdőhely vagy különleges rendeltetésű övezet határa)",
				correct: true,
			},
			{
				id: "b",
				text: "Új veszély jele",
				correct: false,
			},
			{
				id: "c",
				text: "Égtájjel",
				correct: false,
			},
			{
				id: "d",
				text: "Biztonságos víz jele",
				correct: false,
			},
		],
		explanation:
			"A különleges jelzések sárgák, a tetejükön sárga X van, a fényük is sárga. Különleges rendeltetésű területeket jelölnek.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-029",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Mit jelöl egy függőleges kék-sárga sávos jel, a tetején sárga álló kereszttel?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "new-danger",
			},
		},
		options: [
			{
				id: "a",
				text: "A térképen még nem szereplő új veszélyt, például egy friss hajóroncsot",
				correct: true,
			},
			{
				id: "b",
				text: "Víz alatti búvárt",
				correct: false,
			},
			{
				id: "c",
				text: "Fürdőhely határát",
				correct: false,
			},
			{
				id: "d",
				text: "A főcsatornát az elágazásnál",
				correct: false,
			},
		],
		explanation:
			"A sárga álló kereszttel ellátott kék-sárga jel új veszélyt mutat. A fénye felváltva kék és sárga. Tarts tőle távolságot, mert a veszély még nincs a térképen.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-030",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "true-false",
		prompt:
			"Az elszigetelt veszély jelét minden oldalról meg lehet kerülni, biztonságos távolságban.",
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
			"Az elszigetelt veszély egy hajózható vízzel körülvett kis veszély (szikla, roncs). Bármelyik oldalról megkerülheted, de tarts tőle távolságot.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-031",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Milyen fénye van az elszigetelt veszély jelének?",
		options: [
			{
				id: "a",
				text: "Fehér, kettes villanáscsoportokkal, Fl(2)",
				correct: true,
			},
			{
				id: "b",
				text: "Piros, Fl(2+1)",
				correct: false,
			},
			{
				id: "c",
				text: "Sárga, bármilyen ritmusú",
				correct: false,
			},
			{
				id: "d",
				text: "Fehér, egyenlő ütemű",
				correct: false,
			},
		],
		explanation:
			"A két villanás a csúcsjel két gömbjére emlékeztet. A fehér, egyenlő ütemű fény a biztonságos víz jeléhez tartozik.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-032",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Milyen fénye lehet a biztonságos víz jelének?",
		options: [
			{
				id: "a",
				text: "Fehér, egyenlő ütemű (Iso)",
				correct: true,
			},
			{
				id: "b",
				text: "Fehér VQ(3) 5s",
				correct: false,
			},
			{
				id: "c",
				text: "Piros Fl(2+1)",
				correct: false,
			},
			{
				id: "d",
				text: "Sárga Q",
				correct: false,
			},
		],
		explanation:
			"A biztonságos víz jelének fehér fénye jól megkülönböztethető a veszélyjelzésektől: egyenlő ütemű, megszakított (Oc), 10 másodpercenként egy hosszú villanás vagy Morse A.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-033",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			'Egy világítótorony fényjellemzője B C Bl(4) 10s 21m 15-10M. Mit jelent a "10s"?',
		media: {
			visual: "light-characteristic-reader",
			props: {
				code: "B C Bl(4) 10s 21m 15-10M",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "A teljes négyes villanáscsoport 10 másodpercenként ismétlődik",
				correct: true,
			},
			{
				id: "b",
				text: "Minden villanás 10 másodpercig tart",
				correct: false,
			},
			{
				id: "c",
				text: "A fény 10 mérföldről látszik",
				correct: false,
			},
			{
				id: "d",
				text: "Két villanás között 10 másodpercig sötét van",
				correct: false,
			},
		],
		explanation:
			'Az "s" betűvel jelölt szám a periódus. Ennyi idő telik el az egyik villanáscsoport kezdetétől a következő kezdetéig.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-034",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: 'A B C Bl(4) 10s 21m 15-10M fényjellemzőben mit jelent a "21m"?',
		options: [
			{
				id: "a",
				text: "A fény tengerszint feletti magasságát",
				correct: true,
			},
			{
				id: "b",
				text: "A tenger mélységét a torony alatt",
				correct: false,
			},
			{
				id: "c",
				text: "A parttól mért távolságot",
				correct: false,
			},
			{
				id: "d",
				text: "A torony talajtól mért magasságát",
				correct: false,
			},
		],
		explanation:
			'Az "m" betűvel jelölt szám a fény tengerszint feletti magassága méterben. Minél magasabban van, annál messzebbről látszik.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-035",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: 'A B C Bl(4) 10s 21m 15-10M fényjellemzőben mit jelent a "15-10M"?',
		options: [
			{
				id: "a",
				text: "A fehér fény 15, a piros 10 mérföldről látszik",
				correct: true,
			},
			{
				id: "b",
				text: "A fény 15 órától 10 óráig működik",
				correct: false,
			},
			{
				id: "c",
				text: "A fényszektor 15°-tól 10°-ig tart",
				correct: false,
			},
			{
				id: "d",
				text: "A világítótorony 15 m magas és 10 m széles",
				correct: false,
			},
		],
		explanation:
			"Az M tengeri mérföldet jelent. A számok elölről követik a felsorolt színeket: az első (15) a fehérhez (B), a második (10) a piroshoz (C) tartozik.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-036",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Mit jelent az egyenlő ütemű fény (Iso, horvát térképeken Izo)?",
		options: [
			{
				id: "a",
				text: "A világos és sötét szakasz egyforma hosszú",
				correct: true,
			},
			{
				id: "b",
				text: "A fény megszakítás nélkül világít",
				correct: false,
			},
			{
				id: "c",
				text: "A fény színe változik",
				correct: false,
			},
			{
				id: "d",
				text: "A fény igen gyorsan villan",
				correct: false,
			},
		],
		explanation:
			"Iso 4s esetén a fény 2 másodpercig világít, utána 2 másodpercig sötét van, majd ismétlődik.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-037",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Hogyan működik a megszakított fény (Oc)?",
		options: [
			{
				id: "a",
				text: "A fény hosszabb ideig látszik, és csak rövid sötét szakaszok szakítják meg",
				correct: true,
			},
			{
				id: "b",
				text: "A sötét szakasz hosszabb a világosnál, ezért rövid villanásokat látsz",
				correct: false,
			},
			{
				id: "c",
				text: "A világos és a sötét szakasz egyforma hosszú",
				correct: false,
			},
			{
				id: "d",
				text: "A fény kialszik a ködben",
				correct: false,
			},
		],
		explanation:
			"Az Oc és a villanófény (Fl) ritmusa fordított: az Oc-nál a világos szakasz, az Fl-nél a sötét tart tovább.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-038",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"Éjjel a világítótorony fehér szektorában közelítesz a toronyhoz. A fény hirtelen pirosra vált. Mit teszel?",
		media: {
			visual: "light-characteristic-reader",
			props: {
				code: "B C Bl(4) 10s 21m 15-10M",
				showSectors: true,
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Irányváltás előtt ellenőrizd a tengeri térképen a helyzetedet, a veszélyeket és a szektorhatárokat.",
				correct: true,
			},
			{
				id: "b",
				text: "Tartod az útirányt, a szín nem számít",
				correct: false,
			},
			{
				id: "c",
				text: "Felgyorsítasz, hogy minél hamarabb elhaladj",
				correct: false,
			},
			{
				id: "d",
				text: "Egyenesen a világítótorony felé haladsz",
				correct: false,
			},
		],
		explanation:
			"A színes szektor veszélyt jelezhet, a fehér pedig a hajóutat mutathatja. Irányváltás előtt ellenőrizd a tengeri térképen a helyzetedet, a veszélyeket és a szektorhatárokat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-039",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "true-false",
		prompt: "A hosszú villanás (LFl) legalább 2 másodpercig tart.",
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
			"Az IALA meghatározása szerint a hosszú villanás időtartama legalább 2 másodperc.",
		ruleRef: "Az IALA tengeri jelzőrendszere",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-040",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			'A térképen a világítótorony körének egy szaggatott vonallal határolt részét "Pot" jelöli. Mit jelent?',
		options: [
			{
				id: "a",
				text: "A fény abból a szektorból nem látszik (sötét szektor)",
				correct: true,
			},
			{
				id: "b",
				text: "Abban a szektorban a legerősebb a fény",
				correct: false,
			},
			{
				id: "c",
				text: "Ott horgonyzóhely van",
				correct: false,
			},
			{
				id: "d",
				text: "Ott tenger alatti kábel fut",
				correct: false,
			},
		],
		explanation:
			'A "Pot" sötét szektort jelöl. Abból az irányból nem látod a fényt, általában azért, mert a szárazföld eltakarja.',
		difficulty: 3,
		source: "original",
	},
];

export default translation;
