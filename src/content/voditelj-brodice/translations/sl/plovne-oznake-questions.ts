import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "plovne-oznake-001",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "V kateri regiji IALA je Jadransko morje?",
		options: [
			{
				id: "a",
				text: "V regiji A",
				correct: true,
			},
			{
				id: "b",
				text: "V regiji B",
				correct: false,
			},
			{
				id: "c",
				text: "Jadran ima svoj poseben sistem",
				correct: false,
			},
			{
				id: "d",
				text: "Severni Jadran je v regiji A, južni pa v regiji B",
				correct: false,
			},
		],
		explanation:
			"Vsa Evropa, torej tudi Jadran, je v regiji IALA A. V njej je leva stran plovne poti rdeča, desna pa zelena.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-002",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Kdo na Hrvaškem postavlja in vzdržuje svetilnike in boje?",
		options: [
			{
				id: "a",
				text: "Hrvatski hidrografski institut",
				correct: false,
			},
			{
				id: "b",
				text: "Plovput iz Splita",
				correct: true,
			},
			{
				id: "c",
				text: "Ministarstvo unutarnjih poslova",
				correct: false,
			},
			{
				id: "d",
				text: "Vsaka marina zase",
				correct: false,
			},
		],
		explanation:
			"Objekte za varnost plovbe (svetilnike, luči in oznake) postavlja in vzdržuje Plovput iz Splita. HHI izdaja karte in priročnike.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-003",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Kaj sta IALA A in IALA B?",
		options: [
			{
				id: "a",
				text: "Dve vrsti oznak: A so lateralne, B so kardinalne",
				correct: false,
			},
			{
				id: "b",
				text: "Dve svetovni regiji, ki različno obarvata levo in desno stran plovne poti",
				correct: true,
			},
			{
				id: "c",
				text: "Dve kategoriji voditeljev čolna",
				correct: false,
			},
			{
				id: "d",
				text: "Dnevne in nočne oznake",
				correct: false,
			},
		],
		explanation:
			"A in B sta regiji. V regiji A (Evropa) je na levi rdeča, v regiji B (Ameriki, Japonska, Koreja, Filipini) pa je na levi zelena. Lateralne in kardinalne oznake so vrste oznak, ki obstajajo v obeh regijah.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-004",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Kako določiš, katera stran plovne poti je leva in katera desna?",
		options: [
			{
				id: "a",
				text: "Po smeri označevanja, ko prihajaš z morja proti pristanišču",
				correct: true,
			},
			{
				id: "b",
				text: "Po smeri vetra",
				correct: false,
			},
			{
				id: "c",
				text: "Vedno gledano s severa proti jugu",
				correct: false,
			},
			{
				id: "d",
				text: "Po smeri, v kateri trenutno pluješ",
				correct: false,
			},
		],
		explanation:
			"Lateralne oznake so postavljene v smeri označevanja, ki poteka z morja proti pristanišču ali proti toku po kanalu. Ko izpluješ, sta strani obrnjeni.",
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
			"Vpluješ v pristanišče in pred seboj vidiš rdečo bojo. Na kateri strani jo pustiš?",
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
				text: "Na levi strani",
				correct: true,
			},
			{
				id: "b",
				text: "Na desni strani",
				correct: false,
			},
			{
				id: "c",
				text: "Vseeno je",
				correct: false,
			},
			{
				id: "d",
				text: "Mimo nje ne pluješ, ker označuje prepoved vplutja",
				correct: false,
			},
		],
		explanation:
			"V regiji A rdeča lateralna oznaka označuje levo stran plovne poti pri vplutju. Pusti jo na levi strani.",
		ruleRef: "Regija IALA A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-006",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt: "Kateri vršni znak ima desna lateralna oznaka v regiji A?",
		options: [
			{
				id: "a",
				text: "Zelen stožec s konico navzgor",
				correct: true,
			},
			{
				id: "b",
				text: "Rdeč valj",
				correct: false,
			},
			{
				id: "c",
				text: "Dve črni krogli",
				correct: false,
			},
			{
				id: "d",
				text: "Rumeni križ (X)",
				correct: false,
			},
		],
		explanation:
			"Desna stran je zelena, vršni znak pa je zelen stožec s konico navzgor. Leva stran ima rdeč valj.",
		ruleRef: "Regija IALA A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-007",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt: "Kakšno obliko ima leva lateralna boja v regiji A?",
		options: [
			{
				id: "a",
				text: "Stožec",
				correct: false,
			},
			{
				id: "b",
				text: "Valj (ali steber)",
				correct: true,
			},
			{
				id: "c",
				text: "Krogla",
				correct: false,
			},
			{
				id: "d",
				text: "Križ",
				correct: false,
			},
		],
		explanation:
			"Leva oznaka je rdeč valj (ali steber ali drog). Desna je zelen stožec (ali steber).",
		ruleRef: "Regija IALA A",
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
			"Izpluješ iz pristanišča po kanalu z lateralnimi oznakami. Na kateri strani pustiš zelene oznake?",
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
				text: "Na desni strani",
				correct: false,
			},
			{
				id: "b",
				text: "Na levi strani",
				correct: true,
			},
			{
				id: "c",
				text: "Zelene oznake veljajo samo za vplutje",
				correct: false,
			},
			{
				id: "d",
				text: "Pluješ med dvema zelenima oznakama",
				correct: false,
			},
		],
		explanation:
			"Oznake so postavljene za vplutje. Ko izpluješ, sta strani obrnjeni: zelena ostane na tvoji levi in rdeča na desni.",
		ruleRef: "Regija IALA A",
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
			"Ponoči se približuješ vhodu v pristanišče. Kako so postavljene pristaniške luči, gledano z morja?",
		options: [
			{
				id: "a",
				text: "Rdeča levo, zelena desno",
				correct: true,
			},
			{
				id: "b",
				text: "Zelena levo, rdeča desno",
				correct: false,
			},
			{
				id: "c",
				text: "Obe beli",
				correct: false,
			},
			{
				id: "d",
				text: "Rumena levo, bela desno",
				correct: false,
			},
		],
		explanation:
			"Gledano z morja proti vhodu je levo rdeča luč in desno zelena. Vpluješ med njima.",
		ruleRef: "Regija IALA A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-010",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "true-false",
		prompt: "Če ima desna lateralna oznaka luč, je ta zelena.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation:
			"Luč lateralne oznake je enake barve kot oznaka. Desna zelena oznaka ima zeleno, leva rdeča pa rdečo luč.",
		ruleRef: "Regija IALA A",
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
			"Pri vplutju na razcepu kanala vidiš rdečo oznako s širokim zelenim pasom. Kje je glavni kanal?",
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
				text: "Desno, oznako pustiš na levi strani",
				correct: true,
			},
			{
				id: "b",
				text: "Levo, oznako pustiš na desni strani",
				correct: false,
			},
			{
				id: "c",
				text: "Oba kanala sta enako dobra",
				correct: false,
			},
			{
				id: "d",
				text: "Oznaka pomeni, da je kanal zaprt",
				correct: false,
			},
		],
		explanation:
			"Osnovna barva je rdeča, zato ravnaš kot pri levi lateralni oznaki: pustiš jo na levi strani, glavni kanal pa gre desno. Luč je rdeča in ima ritem Fl(2+1).",
		ruleRef: "Regija IALA A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-012",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt: "Za katere oznake je rezerviran sestavljeni ritem luči Fl(2+1)?",
		options: [
			{
				id: "a",
				text: "Za oznake razcepa kanala",
				correct: true,
			},
			{
				id: "b",
				text: "Za kardinalne oznake",
				correct: false,
			},
			{
				id: "c",
				text: "Za oznake varnih vod",
				correct: false,
			},
			{
				id: "d",
				text: "Za vse pristaniške luči",
				correct: false,
			},
		],
		explanation:
			"Navadne lateralne oznake lahko imajo kateri koli ritem razen Fl(2+1). Ta ritem (dva bliska in nato en blisk) imajo samo oznake razcepa.",
		ruleRef: "Regija IALA A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-013",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Katerih barv so kardinalne oznake?",
		options: [
			{
				id: "a",
				text: "Črne in rumene",
				correct: true,
			},
			{
				id: "b",
				text: "Rdeče in bele",
				correct: false,
			},
			{
				id: "c",
				text: "Črne in rdeče",
				correct: false,
			},
			{
				id: "d",
				text: "Modre in rumene",
				correct: false,
			},
		],
		explanation:
			"Vse štiri kardinalne oznake so črno-rumene. Razlikujejo se po razporeditvi barv in postavitvi dveh črnih stožcev vršnega znaka.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-014",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "Po kateri strani pluješ mimo severne (N) kardinalne oznake?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "N",
			},
		},
		options: [
			{
				id: "a",
				text: "Po severni strani",
				correct: true,
			},
			{
				id: "b",
				text: "Po južni strani",
				correct: false,
			},
			{
				id: "c",
				text: "Po kateri koli strani",
				correct: false,
			},
			{
				id: "d",
				text: "Po vzhodni strani",
				correct: false,
			},
		],
		explanation:
			"Ime kardinalne oznake ti pove, kje je varna voda. Pri severni oznaki je varna voda severno od nje, nevarnost pa južno.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Vršni znak sestavljata dva črna stožca, oba s konico navzgor. Katera oznaka je to?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "N",
			},
		},
		options: [
			{
				id: "a",
				text: "Severna kardinalna",
				correct: true,
			},
			{
				id: "b",
				text: "Južna kardinalna",
				correct: false,
			},
			{
				id: "c",
				text: "Vzhodna kardinalna",
				correct: false,
			},
			{
				id: "d",
				text: "Desna lateralna",
				correct: false,
			},
		],
		explanation:
			"Obe konici navzgor označujeta severno oznako. Pri južni sta obe konici navzdol, pri vzhodni sta osnovi skupaj, pri zahodni pa sta skupaj konici.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Vršni znak sestavljata dva črna stožca, oba s konico navzdol. Katera oznaka je to?",
		options: [
			{
				id: "a",
				text: "Severna kardinalna",
				correct: false,
			},
			{
				id: "b",
				text: "Južna kardinalna",
				correct: true,
			},
			{
				id: "c",
				text: "Zahodna kardinalna",
				correct: false,
			},
			{
				id: "d",
				text: "Osamljena nevarnost",
				correct: false,
			},
		],
		explanation:
			"Konici navzdol označujeta jug. Varna voda je južno od oznake.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Oznaka je črna s širokim rumenim pasom na sredini, stožca na vrhu pa sta obrnjena z osnovama skupaj. Katera oznaka je to?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "E",
			},
		},
		options: [
			{
				id: "a",
				text: "Zahodna kardinalna",
				correct: false,
			},
			{
				id: "b",
				text: "Vzhodna kardinalna",
				correct: true,
			},
			{
				id: "c",
				text: "Južna kardinalna",
				correct: false,
			},
			{
				id: "d",
				text: "Oznaka varnih vod",
				correct: false,
			},
		],
		explanation:
			"Vzhodna oznaka ima stožca z osnovama skupaj (v obliki romba). Konici kažeta navzgor in navzdol, zato je črna zgoraj in spodaj, rumeni pas pa na sredini.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Oznaka je rumena s širokim črnim pasom na sredini, stožca na vrhu pa sta obrnjena s konicama skupaj. Katera oznaka je to?",
		options: [
			{
				id: "a",
				text: "Zahodna kardinalna",
				correct: true,
			},
			{
				id: "b",
				text: "Vzhodna kardinalna",
				correct: false,
			},
			{
				id: "c",
				text: "Severna kardinalna",
				correct: false,
			},
			{
				id: "d",
				text: "Posebna oznaka",
				correct: false,
			},
		],
		explanation:
			"Zahodna oznaka ima stožca s konicama skupaj (v obliki peščene ure). Konici kažeta proti sredini, zato je črni pas na sredini.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-019",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Kardinalna oznaka je zgoraj rumena in spodaj črna. Katera oznaka je to?",
		options: [
			{
				id: "a",
				text: "Severna",
				correct: false,
			},
			{
				id: "b",
				text: "Južna",
				correct: true,
			},
			{
				id: "c",
				text: "Vzhodna",
				correct: false,
			},
			{
				id: "d",
				text: "Zahodna",
				correct: false,
			},
		],
		explanation:
			"Konice stožcev kažejo, kje je črna barva. Južna ima konici navzdol, zato je spodnji del črn, zgornji pa rumen. Severna je obratna: črna zgoraj, rumena spodaj.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Naravnost pred premcem vidiš južno (S) kardinalno oznako. Kako varno pluješ mimo nje?",
		media: {
			visual: "cardinal-quadrant",
			props: {
				mark: "S",
			},
		},
		options: [
			{
				id: "a",
				text: "Plujem južno od oznake",
				correct: true,
			},
			{
				id: "b",
				text: "Plujem severno od oznake",
				correct: false,
			},
			{
				id: "c",
				text: "Plujem tik ob oznaki po kateri koli strani",
				correct: false,
			},
			{
				id: "d",
				text: "Ustavim se in počakam",
				correct: false,
			},
		],
		explanation:
			"Južna oznaka kaže, da je varna voda južno od nje. Nevarnost je na severu, zato oznako obpluj po južni strani.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-021",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Kakšne barve je luč kardinalnih oznak?",
		options: [
			{
				id: "a",
				text: "Bela",
				correct: true,
			},
			{
				id: "b",
				text: "Rumena",
				correct: false,
			},
			{
				id: "c",
				text: "Rdeča",
				correct: false,
			},
			{
				id: "d",
				text: "Izmenično rdeča in zelena",
				correct: false,
			},
		],
		explanation:
			"Vse kardinalne oznake imajo belo luč. Ločiš jih po številu hitrih bliskov.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Ponoči vidiš belo luč: trije zelo hitri bliski, nato tema, vsakih 5 sekund (VQ(3) 5s). Katera oznaka je to?",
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
				text: "Vzhodna kardinalna",
				correct: true,
			},
			{
				id: "b",
				text: "Zahodna kardinalna",
				correct: false,
			},
			{
				id: "c",
				text: "Južna kardinalna",
				correct: false,
			},
			{
				id: "d",
				text: "Osamljena nevarnost",
				correct: false,
			},
		],
		explanation:
			"Število bliskov sledi številčnici ure. Vzhod je pri številki 3 in ima 3 bliske, jug jih ima 6 (in dolg blisk), zahod 9, sever pa bliska neprekinjeno.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-023",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Kateri oznaki pripada luč Q(6)+LFl 15s?",
		options: [
			{
				id: "a",
				text: "Južni kardinalni",
				correct: true,
			},
			{
				id: "b",
				text: "Vzhodni kardinalni",
				correct: false,
			},
			{
				id: "c",
				text: "Oznaki razcepa kanala",
				correct: false,
			},
			{
				id: "d",
				text: "Oznaki varnih vod",
				correct: false,
			},
		],
		explanation:
			"Šest hitrih bliskov in en dolg pomenijo jug. Dolg blisk pomaga razločiti šest bliskov od treh ali devetih.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Kardinalna oznaka daje hitre bele bliske brez prekinitve. Katera oznaka je to?",
		options: [
			{
				id: "a",
				text: "Severna",
				correct: true,
			},
			{
				id: "b",
				text: "Vzhodna",
				correct: false,
			},
			{
				id: "c",
				text: "Južna",
				correct: false,
			},
			{
				id: "d",
				text: "Zahodna",
				correct: false,
			},
		],
		explanation:
			"Sever je na številki 12, zato ni skupin. Oznaka neprekinjeno bliska, Q ali VQ.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-025",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "multi",
		prompt: "Katere luči ima lahko zahodna (W) kardinalna oznaka?",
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
			"Zahod je na številki 9, zato ima skupino 9 bliskov: VQ(9) vsakih 10 s ali Q(9) vsakih 15 s. Q(3) je vzhodna oznaka, VQ(6)+LFl pa južna.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-026",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Kaj označuje oznaka z dvema črnima kroglama, postavljenima druga nad drugo kot vršni znak?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "isolated-danger",
			},
		},
		options: [
			{
				id: "a",
				text: "Osamljeno nevarnost",
				correct: true,
			},
			{
				id: "b",
				text: "Varne vode",
				correct: false,
			},
			{
				id: "c",
				text: "Sidrišče",
				correct: false,
			},
			{
				id: "d",
				text: "Vhod v pristanišče",
				correct: false,
			},
		],
		explanation:
			"Dve črni krogli sta na oznaki osamljene nevarnosti. Telo oznake je črno z enim ali več širokimi rdečimi pasovi.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Kaj označuje boja z navpičnimi rdečimi in belimi progami ter rdečo kroglo na vrhu?",
		options: [
			{
				id: "a",
				text: "Varne vode okrog oznake, npr. začetek plovne poti",
				correct: true,
			},
			{
				id: "b",
				text: "Novo nevarnost",
				correct: false,
			},
			{
				id: "c",
				text: "Levo stran kanala",
				correct: false,
			},
			{
				id: "d",
				text: "Območje prepovedi plovbe",
				correct: false,
			},
		],
		explanation:
			"Oznaka varnih vod ti pove, da je voda okrog nje varna. Pogosto je na dostopu do plovne poti ali na njeni sredini.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-028",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"Katera oznaka je rumena boja z rumenim križem v obliki črke X na vrhu?",
		options: [
			{
				id: "a",
				text: "Posebna oznaka (npr. meja kopališča ali območja posebnega namena)",
				correct: true,
			},
			{
				id: "b",
				text: "Oznaka nove nevarnosti",
				correct: false,
			},
			{
				id: "c",
				text: "Kardinalna oznaka",
				correct: false,
			},
			{
				id: "d",
				text: "Oznaka varnih vod",
				correct: false,
			},
		],
		explanation:
			"Posebne oznake so rumene, z rumenim X na vrhu in rumeno lučjo. Označujejo območja posebnega namena. Plovno pot označujejo druge oznake.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Kaj označuje oznaka z navpičnimi modrimi in rumenimi progami ter rumenim pokončnim križem na vrhu?",
		media: {
			visual: "iala-buoy-explorer",
			props: {
				mark: "new-danger",
			},
		},
		options: [
			{
				id: "a",
				text: "Novo nevarnost, ki še ni vrisana na kartah, npr. svežo razbitino",
				correct: true,
			},
			{
				id: "b",
				text: "Potapljača pod vodo",
				correct: false,
			},
			{
				id: "c",
				text: "Mejo kopališča",
				correct: false,
			},
			{
				id: "d",
				text: "Glavni kanal na razcepu",
				correct: false,
			},
		],
		explanation:
			"Modro-rumena oznaka s pokončnim rumenim križem označuje novo nevarnost. Luč sveti izmenično modro in rumeno. Izogni se ji, saj nevarnosti še ni na kartah.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			"Mimo oznake osamljene nevarnosti lahko pluješ po kateri koli strani, vendar na varni razdalji.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation:
			"Osamljena nevarnost je majhna nevarnost (čer, razbitina), obdana s plovno vodo. Obpluješ jo lahko po kateri koli strani, vendar se ji ne približaj.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-031",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Kakšno luč ima oznaka osamljene nevarnosti?",
		options: [
			{
				id: "a",
				text: "Belo, v skupini dveh bliskov, Fl(2)",
				correct: true,
			},
			{
				id: "b",
				text: "Rdečo, Fl(2+1)",
				correct: false,
			},
			{
				id: "c",
				text: "Rumeno, poljuben ritem",
				correct: false,
			},
			{
				id: "d",
				text: "Belo izofazno",
				correct: false,
			},
		],
		explanation:
			"Dva bliska spominjata na dve krogli na vrhu. Belo izofazno luč ima oznaka varnih vod.",
		ruleRef: "Sistem pomorskih oznak IALA",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-032",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "Kakšno luč ima lahko oznaka varnih vod?",
		options: [
			{
				id: "a",
				text: "Belo izofazno (Iso)",
				correct: true,
			},
			{
				id: "b",
				text: "Belo VQ(3) 5s",
				correct: false,
			},
			{
				id: "c",
				text: "Rdečo Fl(2+1)",
				correct: false,
			},
			{
				id: "d",
				text: "Rumeno Q",
				correct: false,
			},
		],
		explanation:
			"Oznaka varnih vod ima belo luč, ki se jasno razlikuje od luči oznake nevarnosti: izofazno, zatemnitveno (Oc), en dolg blisk vsakih 10 s ali Morse A.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			'Zapis luči svetilnika je B C Bl(4) 10s 21m 15-10M. Kaj pomeni "10s"?',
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
				text: "Celotna skupina štirih bliskov se ponovi vsakih 10 sekund",
				correct: true,
			},
			{
				id: "b",
				text: "Vsak blisk traja 10 sekund",
				correct: false,
			},
			{
				id: "c",
				text: "Luč je vidna 10 milj daleč",
				correct: false,
			},
			{
				id: "d",
				text: "Med dvema bliskoma je 10 sekund teme",
				correct: false,
			},
		],
		explanation:
			'Število s "s" je perioda, čas od začetka ene skupine bliskov do začetka naslednje.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-034",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: 'Kaj v zapisu B C Bl(4) 10s 21m 15-10M pomeni "21m"?',
		options: [
			{
				id: "a",
				text: "Višino luči nad morjem",
				correct: true,
			},
			{
				id: "b",
				text: "Globino morja pod svetilnikom",
				correct: false,
			},
			{
				id: "c",
				text: "Oddaljenost od obale",
				correct: false,
			},
			{
				id: "d",
				text: "Višino stolpa od tal",
				correct: false,
			},
		],
		explanation:
			'Število z "m" je višina luči nad gladino morja v metrih. Višje ko je luč, dlje se vidi.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-035",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: 'Kaj v zapisu B C Bl(4) 10s 21m 15-10M pomeni "15-10M"?',
		options: [
			{
				id: "a",
				text: "Bela luč je vidna 15 milj, rdeča 10 milj",
				correct: true,
			},
			{
				id: "b",
				text: "Luč deluje od 15. do 10. ure",
				correct: false,
			},
			{
				id: "c",
				text: "Svetlobni sektor sega od 15° do 10°",
				correct: false,
			},
			{
				id: "d",
				text: "Svetilnik je visok 15 m in širok 10 m",
				correct: false,
			},
		],
		explanation:
			"M pomeni navtično miljo. Števila so v vrstnem redu barv na začetku: prvo (15) za belo (B), drugo (10) za rdečo (C).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-036",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Kaj pomeni izofazna luč (Iso, na hrvaških kartah Izo)?",
		options: [
			{
				id: "a",
				text: "Svetloba in tema trajata enako dolgo",
				correct: true,
			},
			{
				id: "b",
				text: "Luč stalno gori brez prekinitve",
				correct: false,
			},
			{
				id: "c",
				text: "Luč spreminja barvo",
				correct: false,
			},
			{
				id: "d",
				text: "Luč zelo hitro bliska",
				correct: false,
			},
		],
		explanation:
			"Pri zapisu Iso 4s luč gori 2 s, nato je 2 s tema. To se ponavlja.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-037",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "Kako sveti zatemnitvena luč (Oc)?",
		options: [
			{
				id: "a",
				text: "Luč gori dlje, kot traja tema, zato jo občasno prekine kratka tema",
				correct: true,
			},
			{
				id: "b",
				text: "Tema traja dlje od svetlobe, zato vidiš kratke bliske",
				correct: false,
			},
			{
				id: "c",
				text: "Svetloba in tema trajata enako",
				correct: false,
			},
			{
				id: "d",
				text: "Luč se ugasne v megli",
				correct: false,
			},
		],
		explanation:
			"Zatemnitvena luč (Oc) deluje nasprotno od bliskajoče (Fl): pri Oc prevladuje svetloba, pri Fl pa tema.",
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
			"Ponoči se svetilniku približuješ v njegovem belem sektorju. Luč nenadoma postane rdeča. Kaj narediš?",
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
				text: "Pred spremembo smeri na pomorski karti preveri svoj položaj, nevarnosti in meje sektorjev.",
				correct: true,
			},
			{
				id: "b",
				text: "Nadaljuješ v istem kurzu, barva ni pomembna",
				correct: false,
			},
			{
				id: "c",
				text: "Pospešiš, da čim prej prideš mimo",
				correct: false,
			},
			{
				id: "d",
				text: "Pluješ naravnost proti svetilniku",
				correct: false,
			},
		],
		explanation:
			"Obarvani sektor lahko označuje nevarnost, beli pa lahko kaže plovno pot. Pred spremembo smeri na pomorski karti preveri svoj položaj, nevarnosti in meje sektorjev.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-039",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "true-false",
		prompt: "Dolg blisk (LFl) traja najmanj 2 sekundi.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation: "Po opredelitvi IALA dolg blisk traja najmanj 2 sekundi.",
		ruleRef: "Sistem pomorskih oznak IALA",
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
			'Na karti je okoli svetilnika del kroga, omejen s črtkanimi črtami in označen s "Pot". Kaj to pomeni?',
		options: [
			{
				id: "a",
				text: "V tem sektorju se luči ne vidi (sektor zatemnitve)",
				correct: true,
			},
			{
				id: "b",
				text: "V tem sektorju je luč najmočnejša",
				correct: false,
			},
			{
				id: "c",
				text: "Tu je sidrišče",
				correct: false,
			},
			{
				id: "d",
				text: "Tu je podmorski kabel",
				correct: false,
			},
		],
		explanation:
			'"Pot" označuje sektor zatemnitve. Iz te smeri luč ni vidna, običajno zato, ker jo zakriva kopno.',
		difficulty: 3,
		source: "original",
	},
];

export default translation;
