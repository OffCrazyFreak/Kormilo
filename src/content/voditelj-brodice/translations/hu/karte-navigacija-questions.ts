import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "karte-navigacija-001",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Ki adja ki a hivatalos tengeri térképeket Horvátországban?",
		options: [
			{
				id: "a",
				text: "A spliti Horvát Vízrajzi Intézet (Hrvatski hidrografski institut, HHI)",
				correct: true,
			},
			{
				id: "b",
				text: "Plovput d.o.o.",
				correct: false,
			},
			{
				id: "c",
				text: "A kikötőkapitányság",
				correct: false,
			},
			{
				id: "d",
				text: "A horvát állami hidrometeorológiai szolgálat (Državni hidrometeorološki zavod)",
				correct: false,
			},
		],
		explanation:
			"A spliti HHI adja ki a térképeket, hajózási kézikönyveket, fényjegyzéket és tengerészeti értesítéseket. A Plovput helyezi ki és tartja karban a tengeri jelzéseket és fényeket.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-002",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"A térkép méretaránya 1:100 000. Mekkora távolság a valóságban 1 cm a térképen?",
		options: [
			{
				id: "a",
				text: "100 m",
				correct: false,
			},
			{
				id: "b",
				text: "1 km",
				correct: true,
			},
			{
				id: "c",
				text: "10 km",
				correct: false,
			},
			{
				id: "d",
				text: "1 tengeri mérföld",
				correct: false,
			},
		],
		explanation:
			"1 cm a térképen 100 000 cm a valóságban, vagyis 1000 m, azaz 1 km.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-003",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Melyik térképen látszik a legtöbb részlet?",
		options: [
			{
				id: "a",
				text: "1:1 000 000 méretarányú térkép",
				correct: false,
			},
			{
				id: "b",
				text: "1:300 000 méretarányú térkép",
				correct: false,
			},
			{
				id: "c",
				text: "1:100 000 méretarányú térkép",
				correct: false,
			},
			{
				id: "d",
				text: "1:5 000 méretarányú kikötőtérkép",
				correct: true,
			},
		],
		explanation:
			"Minél kisebb a kettőspont utáni szám, annál nagyobb a méretarány. A térkép kisebb területet fed le, több részlettel. A kikötőtérképek méretaránya a legnagyobb.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-004",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Mit jelent a térképen a pontozott kör, középen kis kereszttel?",
		options: [
			{
				id: "a",
				text: "Ismeretlen mélységű, hajózásra veszélyes víz alatti sziklát",
				correct: true,
			},
			{
				id: "b",
				text: "Horgonyzóhelyet",
				correct: false,
			},
			{
				id: "c",
				text: "Halászati tilalmi övezetet",
				correct: false,
			},
			{
				id: "d",
				text: "A tenger alatti kábel helyét",
				correct: false,
			},
		],
		explanation:
			"A pontozott körben lévő kis kereszt hajózásra veszélyes, ismeretlen mélységű víz alatti sziklát jelöl. Kishajóval nagy ívben kerüld meg.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-005",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "multi",
		prompt:
			"A fenék melyik térképi jelei utalnak horgonyzáshoz alkalmas talajra?",
		options: [
			{
				id: "a",
				text: "M (iszap)",
				correct: true,
			},
			{
				id: "b",
				text: "P (homok)",
				correct: true,
			},
			{
				id: "c",
				text: "K (kő)",
				correct: false,
			},
			{
				id: "d",
				text: "Hrid (szikla)",
				correct: false,
			},
		],
		explanation:
			"Iszapban és homokban a horgony jól beássa magát és megtartja a járművet. Kövön vagy sziklán elcsúszhat vagy beakadhat, és nehéz felhúzni.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-006",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Néhány éve vettél egy térképet, amelyen azóta senki sem vezette át a javításokat. Mi igaz rá?",
		options: [
			{
				id: "a",
				text: "Használható, mert a tenger és a part nem változik",
				correct: false,
			},
			{
				id: "b",
				text: "Megbízhatatlan, amíg nem javítod a tengerészeti értesítések alapján",
				correct: true,
			},
			{
				id: "c",
				text: "Csak nappali hajózásra használható",
				correct: false,
			},
			{
				id: "d",
				text: "Használható, ha a méretaránya nagyobb 1:100 000-nél",
				correct: false,
			},
		],
		explanation:
			"A fények, a bóják, a kábelek és a hullámtörők változhatnak. A térképet a tengerészeti értesítések (OZP) alapján javítsd, hogy használható legyen hajózásra.",
		ruleRef: "Tengerészeti értesítések (Oglasi za pomorce), HHI",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-007",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: 'A térképen egy öböl mellett "V pl" jelölést látsz. Mit jelent ez?',
		options: [
			{
				id: "a",
				text: "Lásd a részlettérképet: erről a helyről van nagyobb méretarányú ábrázolás",
				correct: true,
			},
			{
				id: "b",
				text: "Magas dagály: apály idején sekély a víz",
				correct: false,
			},
			{
				id: "c",
				text: "Kikötőhely a vízi járműveknek",
				correct: false,
			},
			{
				id: "d",
				text: "Katonai terület, tilos behajózni",
				correct: false,
			},
		],
		explanation:
			'A "V pl" térképi részletrajzra utal. Egy kis területről (kikötő, átjáró vagy öböl) részletesebb ábrázolás van. Ha szám áll a rövidítés mellett, a beszerzendő részlettérkép száma.',
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-008",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Mit jelez a tengeri térképen egy hullámos bíbor (magenta) vonal a vízben?",
		options: [
			{
				id: "a",
				text: "Komp útvonalát",
				correct: false,
			},
			{
				id: "b",
				text: "Tenger alatti kábelt",
				correct: true,
			},
			{
				id: "c",
				text: "A parti tenger határát",
				correct: false,
			},
			{
				id: "d",
				text: "Kishajóknak ajánlott útvonalat",
				correct: false,
			},
		],
		explanation:
			"A hullámos magenta vonal tenger alatti kábelt jelöl (elektromos vagy telefonvezeték). A tenger alatti csővezeték szaggatott magenta vonalként látszik, például Oil vagy Gas felirattal.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-009",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Mit tilos tenni ott, ahol a térkép tenger alatti kábelt vagy csővezetéket jelöl?",
		options: [
			{
				id: "a",
				text: "Éjjel hajózni",
				correct: false,
			},
			{
				id: "b",
				text: "Fürdeni és merülni",
				correct: false,
			},
			{
				id: "c",
				text: "Horgonyozni és vonóhálóval halászni",
				correct: true,
			},
			{
				id: "d",
				text: "5 csomónál gyorsabban haladni",
				correct: false,
			},
		],
		explanation:
			"A horgony vagy a vonóháló beleakadhat a fenéken lévő vezetékbe, és megrongálhatja. Ezért tilos ott horgonyozni, vonóhálóval halászni vagy hasonló tevékenységet végezni.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-010",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"A parton fehér táblát látsz, rajta fejjel lefelé fordított fekete horgonnyal. Mit jelent?",
		options: [
			{
				id: "a",
				text: "Itt horgonyzóhely van",
				correct: false,
			},
			{
				id: "b",
				text: "Tilos horgonyozni, itt kezdődik a tenger alatti vezeték",
				correct: true,
			},
			{
				id: "c",
				text: "Kishajók kikötőhelye",
				correct: false,
			},
			{
				id: "d",
				text: "Üzemanyagtöltő hely",
				correct: false,
			},
		],
		explanation:
			"A tenger alatti kábel vagy csővezeték mindkét végén fehér tábla áll, fejjel lefelé fordított fekete horgonnyal. Látható a tengerről, és a horgonyzás tilalmát jelenti.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-011",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Mit jelent a térképen a horgony és mellette egy lángjel szaggatott keretben?",
		options: [
			{
				id: "a",
				text: "Veszélyes rakományt szállító hajók horgonyzóhelyét",
				correct: true,
			},
			{
				id: "b",
				text: "Csak kishajóknak fenntartott horgonyzóhelyet",
				correct: false,
			},
			{
				id: "c",
				text: "Horgonyzási tilalmat",
				correct: false,
			},
			{
				id: "d",
				text: "Horgonyzóhelyet bura idejére",
				correct: false,
			},
		],
		explanation:
			"A láng melletti horgony szaggatott keretben veszélyes rakományt szállító hajók horgonyzóhelyét jelöli. A keretben egyedül álló horgony általános horgonyzóhelyet jelent. Az álló fekete horgony horgonyzóhelyet, az áthúzott horgony horgonyzási tilalmat jelöl.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-012",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "true-false",
		prompt:
			"A térképen a vízben lévő álló fekete horgony a horgonyzás tilalmát jelenti.",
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
			"Az álló fekete horgony horgonyzóhelyet jelöl, ahol szabad horgonyozni. A tilalmat áthúzott horgony jelzi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-013",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Hány méter egy tengeri mérföld?",
		options: [
			{
				id: "a",
				text: "1000 m",
				correct: false,
			},
			{
				id: "b",
				text: "1609 m",
				correct: false,
			},
			{
				id: "c",
				text: "1852 m",
				correct: true,
			},
			{
				id: "d",
				text: "1952 m",
				correct: false,
			},
		],
		explanation:
			"Egy tengeri mérföld 1852 m, ami egy perc földrajzi szélességnek felel meg. A szárazföldi (angol) mérföld 1609 m.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-014",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Hol olvasod le a körzővel átvett távolságot a térképen?",
		options: [
			{
				id: "a",
				text: "A térkép bal vagy jobb szélén lévő szélességi skálán",
				correct: true,
			},
			{
				id: "b",
				text: "A térkép felső vagy alsó szélén lévő hosszúsági skálán",
				correct: false,
			},
			{
				id: "c",
				text: "A tájolórózsán",
				correct: false,
			},
			{
				id: "d",
				text: "Vonalzóval centiméterben, majd átszámítod a méretarány szerint",
				correct: false,
			},
		],
		explanation:
			"Egy perc szélesség egy tengeri mérföld. A körző nyílását vidd át a térkép oldalsó szélességi skálájára, és olvasd le a mérföldeket és a kábelhosszakat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-015",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Miért nem a földrajzi hosszúsági skálán méred a távolságot?",
		options: [
			{
				id: "a",
				text: "Mert a hosszúsági skála kilométerben van megadva",
				correct: false,
			},
			{
				id: "b",
				text: "Mert egy perc hosszúság nem egy mérföld, a sarkok felé rövidül",
				correct: true,
			},
			{
				id: "c",
				text: "Mert a hosszúsági skála csak mélységmérésre szolgál",
				correct: false,
			},
			{
				id: "d",
				text: "Mérheted rajta is, mindkét skálán ugyanaz az eredmény",
				correct: false,
			},
		],
		explanation:
			"A hosszúsági körök a sarkok felé közelednek egymáshoz, így az Adrián egy perc hosszúság egy mérföldnél rövidebb. Egy perc szélesség viszont mindig egy mérföld.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-016",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"A kishajó 3 óra alatt 18 tengeri mérföldet tett meg. Mennyi az átlagsebessége?",
		options: [
			{
				id: "a",
				text: "3 csomó",
				correct: false,
			},
			{
				id: "b",
				text: "6 csomó",
				correct: true,
			},
			{
				id: "c",
				text: "9 csomó",
				correct: false,
			},
			{
				id: "d",
				text: "54 csomó",
				correct: false,
			},
		],
		explanation:
			"A sebesség a megtett út osztva az idővel. 18 mérföld osztva 3 órával 6 mérföld óránként, vagyis 6 csomó.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-017",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"A kikötő 15 tengeri mérföldre van, és 6 csomóval haladsz. Mennyi ideig tart az út?",
		options: [
			{
				id: "a",
				text: "1 óra 30 perc",
				correct: false,
			},
			{
				id: "b",
				text: "2 óra 15 perc",
				correct: false,
			},
			{
				id: "c",
				text: "2 óra 30 perc",
				correct: true,
			},
			{
				id: "d",
				text: "3 óra",
				correct: false,
			},
		],
		explanation:
			"Az idő a távolság osztva a sebességgel: 15 / 6 = 2,5 óra, vagyis 2 óra 30 perc.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-018",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "true-false",
		prompt:
			"Az Adria minden pontján északi (N) a földrajzi szélesség és keleti (E) a földrajzi hosszúság.",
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
			"Az Adria az Egyenlítőtől északra, Greenwichtől keletre van, ezért a szélesség N, a hosszúság E.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-019",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"A körző nyílása a szélességi skálán a 43° 10,0' és a 43° 14,5' közötti szakaszt fedi. Mekkora a távolság?",
		options: [
			{
				id: "a",
				text: "0,45 tengeri mérföld",
				correct: false,
			},
			{
				id: "b",
				text: "4,5 tengeri mérföld",
				correct: true,
			},
			{
				id: "c",
				text: "4,5 kilométer",
				correct: false,
			},
			{
				id: "d",
				text: "45 tengeri mérföld",
				correct: false,
			},
		],
		explanation:
			"A különbség 4,5 perc szélesség. Egy perc szélesség egy mérföld, tehát a távolság 4,5 mérföld (4 mérföld és 5 kábelhossz).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-020",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Mi a hajó útiránya?",
		options: [
			{
				id: "a",
				text: "A meridián (északi irány) és a hajó hossztengelye közötti szög, az óramutató járásával megegyezően mérve",
				correct: true,
			},
			{
				id: "b",
				text: "A hajó hossztengelye és egy objektum iránya közötti szög",
				correct: false,
			},
			{
				id: "c",
				text: "A kiindulási és az érkezési kikötő közötti távolság",
				correct: false,
			},
			{
				id: "d",
				text: "A szélirány és a hajóorr közötti szög",
				correct: false,
			},
		],
		explanation:
			"Az útirány a hajó haladási iránya, az északtól a hajóorrig mért szög, 0 és 360 fok között, az óramutató járásával megegyezően.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-021",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "135°-os útirányban haladsz. Melyik égtáj felé tart a kishajó?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "course",
				trueCourse: 135,
			},
		},
		options: [
			{
				id: "a",
				text: "Északkeletre (NE)",
				correct: false,
			},
			{
				id: "b",
				text: "Délkeletre (SE)",
				correct: true,
			},
			{
				id: "c",
				text: "Délnyugatra (SW)",
				correct: false,
			},
			{
				id: "d",
				text: "Északnyugatra (NW)",
				correct: false,
			},
		],
		explanation:
			"A 135° a második negyedben, 90° és 180° között van, pontosan kelet és dél között, vagyis délkelet felé mutat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-022",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Hogyan olvasod le két pont között az útirányt a térképen?",
		options: [
			{
				id: "a",
				text: "Körzővel megméred a távolságot, és leolvasod a szélességi skálán",
				correct: false,
			},
			{
				id: "b",
				text: "Az egyik térképvonalzót az útirányra helyezed, a másikkal a rózsa középpontjáig csúsztatod, és leolvasod a szöget a rózsa szélén",
				correct: true,
			},
			{
				id: "c",
				text: "A földrajzi hosszúság skálájáról olvasod le",
				correct: false,
			},
			{
				id: "d",
				text: "Az útirány csak az iránytűről olvasható le",
				correct: false,
			},
		],
		explanation:
			"A két térképvonalzóval az útirány vonalát párhuzamosan a legközelebbi tájolórózsához tolod át. A rózsa szélén fokban leolvasod a szöget.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-023",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: 'Mit jelent az "északi szél" és az "északi áramlás"?',
		options: [
			{
				id: "a",
				text: "Mindkettő északról jön",
				correct: false,
			},
			{
				id: "b",
				text: "Mindkettő észak felé halad",
				correct: false,
			},
			{
				id: "c",
				text: "A szél északról fúj, az áramlás észak felé tart",
				correct: true,
			},
			{
				id: "d",
				text: "A szél észak felé fúj, az áramlás északról jön",
				correct: false,
			},
		],
		explanation:
			"A szelet arról az irányról nevezzük el, ahonnan fúj, az áramlást arról, amerre halad. Így ugyanaz az égtáj 180°-kal eltérő irányt jelöl.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-024",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Mi az irányszög?",
		options: [
			{
				id: "a",
				text: "Az észak és egy objektum iránya közötti szög, az óramutató járásával megegyezően mérve",
				correct: true,
			},
			{
				id: "b",
				text: "A hajóorr és a hajófar közötti szög",
				correct: false,
			},
			{
				id: "c",
				text: "Az objektum tengerszint feletti magassága",
				correct: false,
			},
			{
				id: "d",
				text: "A valódi és az iránytű szerinti útirány különbsége",
				correct: false,
			},
		],
		explanation:
			"Az irányszög az objektum (világítótorony, földnyelv vagy templom) iránya északtól mérve. Az útirány a hajóorrod iránya.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-025",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"090°-os útirányban (kelet felé) haladsz, észak felől erős szél fúj. Mi történik, ha nem korrigálsz?",
		options: [
			{
				id: "a",
				text: "A szél dél felé sodor",
				correct: true,
			},
			{
				id: "b",
				text: "A szél észak felé sodor",
				correct: false,
			},
			{
				id: "c",
				text: "Csak lassulsz",
				correct: false,
			},
			{
				id: "d",
				text: "Csak gyorsulsz",
				correct: false,
			},
		],
		explanation:
			"Az oldalról érkező szél oldalra tolja a kishajót abba az irányba, amerre a szél fúj. Az északi szél délre fúj, így az útirány vonalától délre sodor.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-026",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Az A pontból a B pontba 045°-os útirányban haladsz. Milyen útirányon térsz vissza B-ből A-ba?",
		options: [
			{
				id: "a",
				text: "135°",
				correct: false,
			},
			{
				id: "b",
				text: "225°",
				correct: true,
			},
			{
				id: "c",
				text: "315°",
				correct: false,
			},
			{
				id: "d",
				text: "045°",
				correct: false,
			},
		],
		explanation:
			"Az ellenirány az eredetitől 180°-kal tér el: 45 + 180 = 225°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-027",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Mi a mágneses elhajlás?",
		options: [
			{
				id: "a",
				text: "A Föld mágnesessége miatti iránytűeltérés, a valódi és a mágneses észak közti különbség",
				correct: true,
			},
			{
				id: "b",
				text: "A kishajón lévő vas és elektromos berendezések okozta iránytűeltérés",
				correct: false,
			},
			{
				id: "c",
				text: "A kishajó ringásából adódó hiba",
				correct: false,
			},
			{
				id: "d",
				text: "Az útirány és az irányszög közötti különbség",
				correct: false,
			},
		],
		explanation:
			"A mágneses elhajlást a Föld mágnesessége okozza. A mágneses és a valódi (földrajzi) észak eltér. A térképen a tájolórózsa mellett szerepel az értéke.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-028",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Mi okozza az iránytű deviációját?",
		options: [
			{
				id: "a",
				text: "A Föld mágneses tere",
				correct: false,
			},
			{
				id: "b",
				text: "A kishajó saját mágnesessége (motor, vas, elektromos berendezések)",
				correct: true,
			},
			{
				id: "c",
				text: "A tengeri áramlások",
				correct: false,
			},
			{
				id: "d",
				text: "Az iránytűház folyadékának hőmérséklete",
				correct: false,
			},
		],
		explanation:
			"A deviáció a hajó mágneses anyagai és elektromos áramai okozta eltérés. Az útiránnyal változik, ezért a hajóhoz deviációs táblázatot készítenek.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-029",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt:
			"A térképen a valódi útirány 090°. A mágneses elhajlás +3° (keleti), a deviáció ezen az útirányon -2° (nyugati). Milyen iránytű szerinti útirányt tartasz?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "variation-deviation",
				trueCourse: 90,
				variation: 3,
				deviation: -2,
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "085°",
				correct: false,
			},
			{
				id: "b",
				text: "089°",
				correct: true,
			},
			{
				id: "c",
				text: "091°",
				correct: false,
			},
			{
				id: "d",
				text: "095°",
				correct: false,
			},
		],
		explanation:
			"A valódi útirányból vond ki a mágneses elhajlást: 90 - 3 = 87° (mágneses). Ebből vond ki a deviációt: 87 - (-2) = 89° (iránytű szerinti).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-030",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "true-false",
		prompt: "Az iránytű deviációja minden útirányon azonos.",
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
			"Ahogy a hajó fordul, mágneses anyagainak helyzete változik az iránytű tűjéhez képest. Így a deviáció is változik, ezért a táblázat minden útirányhoz külön értéket ad.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-031",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "multi",
		prompt: "Melyik tárgyat ne hagyd a mágneses iránytű mellett?",
		options: [
			{
				id: "a",
				text: "Mobiltelefon",
				correct: true,
			},
			{
				id: "b",
				text: "Acélszerszám (kulcs, csavarhúzó)",
				correct: true,
			},
			{
				id: "c",
				text: "Műanyag vizespalack",
				correct: false,
			},
			{
				id: "d",
				text: "Pamut törülköző",
				correct: false,
			},
		],
		explanation:
			"A vas, a mágnes és az elektronika (például a mobil hangszórója) kitéríti a tűt, és plusz deviációt okoz. A műanyag és a textil nem hat az iránytűre.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-032",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Egyszerre megmérted két ismert, térképen szereplő objektum irányszögét. Hol vagy?",
		options: [
			{
				id: "a",
				text: "A két irányvonal metszéspontjában",
				correct: true,
			},
			{
				id: "b",
				text: "Félúton a két objektum között",
				correct: false,
			},
			{
				id: "c",
				text: "A közelebbi objektumnál",
				correct: false,
			},
			{
				id: "d",
				text: "Az útirány vonalán, egy mérföldre a parttól",
				correct: false,
			},
		],
		explanation:
			"Mindkét irányvonalon rajta vagy. A kishajó csak a metszéspontban lehet egyszerre mindkét vonalon.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-033",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Egy világítótorony 10:00-kor 45°-os orrszögben, 10:30-kor pontosan oldalt (90°) látható. 8 csomóval haladsz. Milyen messze vagy a toronytól 10:30-kor?",
		options: [
			{
				id: "a",
				text: "2 tengeri mérföld",
				correct: false,
			},
			{
				id: "b",
				text: "4 tengeri mérföld",
				correct: true,
			},
			{
				id: "c",
				text: "8 tengeri mérföld",
				correct: false,
			},
			{
				id: "d",
				text: "Radar nélkül nem megállapítható",
				correct: false,
			},
		],
		explanation:
			"A 45°-os és 90°-os szabály szerint a két észlelés között megtett út az objektum oldalirányú távolsága. Fél óra alatt 8 csomóval 4 mérföldet teszel meg.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-034",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt: "Miből határozod meg a számított helyzeted?",
		options: [
			{
				id: "a",
				text: "Két egyidejű irányszögből",
				correct: false,
			},
			{
				id: "b",
				text: "Az útirányból, a sebességből és az utolsó biztos helyzet óta eltelt időből",
				correct: true,
			},
			{
				id: "c",
				text: "Kizárólag GPS-készülékkel",
				correct: false,
			},
			{
				id: "d",
				text: "A mélységmérőn leolvasott mélységből",
				correct: false,
			},
		],
		explanation:
			"A számított helyzethez az utolsó biztos ponttól berajzolod az útirányt és a távolságot (sebesség × idő). Ha a szelet és az áramlást is figyelembe veszed, megkapod a becsült helyzeted.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-035",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "true-false",
		prompt:
			"A mágneses iránytűvel mért irányszöget korrekció nélkül berajzolhatod a térképre.",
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
			"A térkép a valódi északhoz igazodik. Az iránytű irányszögét előbb korrigáld a deviációval és a mágneses elhajlással, majd rajzold be.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-036",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt: "Hogyan állapítja meg a visszhangos mélységmérő a mélységet?",
		options: [
			{
				id: "a",
				text: "A kishajó alján méri a víznyomást",
				correct: false,
			},
			{
				id: "b",
				text: "Ultrahangimpulzust küld, és megméri, mennyi idő alatt verődik vissza a fenékről",
				correct: true,
			},
			{
				id: "c",
				text: "Műholdról olvassa le a mélységet",
				correct: false,
			},
			{
				id: "d",
				text: "Kötélre erősített súlyt enged le",
				correct: false,
			},
		],
		explanation:
			"A készülék megméri, mennyi idő alatt jut el az impulzus a fenékig és vissza. Az időt megfelezi, majd megszorozza a hang vízben mért sebességével (kb. 1500 m/s). A tőkesúly vagy az érzékelő alatti mélységet mutatja.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-037",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt:
			"Az orr felől 2 csomós áramlás érkezik. A sebességmérő 6 csomós vízhez viszonyított sebességet mutat. Milyen fenékhez viszonyított sebességet jelez a GPS?",
		options: [
			{
				id: "a",
				text: "4 csomó",
				correct: true,
			},
			{
				id: "b",
				text: "6 csomó",
				correct: false,
			},
			{
				id: "c",
				text: "8 csomó",
				correct: false,
			},
			{
				id: "d",
				text: "2 csomó",
				correct: false,
			},
		],
		explanation:
			"Az áramlás szemből fékez: 6 - 2 = 4 csomó a fenékhez képest. A vízhez viszonyító sebességmérő nem érzékeli az áramlást, a GPS adata viszont tükrözi.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-038",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"Melyik kiadványban keresed a kikötő és a horgonyzóhely leírását, a behajózás útmutatóját és a tankolási lehetőséget?",
		options: [
			{
				id: "a",
				text: "A hajózási kézikönyvben (Peljar)",
				correct: true,
			},
			{
				id: "b",
				text: "Az árapálytáblázatokban (Tablice morskih mijena)",
				correct: false,
			},
			{
				id: "c",
				text: "A rádiószolgálati kézikönyvben (Radio-služba)",
				correct: false,
			},
			{
				id: "d",
				text: "A tengeri térképek katalógusában (Katalog pomorskih karata)",
				correct: false,
			},
		],
		explanation:
			"A Peljar (Peljar Jadranskog mora vagy Peljar za male brodove) bemutatja a kikötőket, öblöket, csatornákat és horgonyzóhelyeket, hajózási és ellátási útmutatóval.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-039",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"Hol találod meg egy világítótorony fényének magasságát, hatótávolságát, színét és szektorait?",
		options: [
			{
				id: "a",
				text: "A fények és ködjelzések jegyzékében (Popis svjetala i signala za maglu)",
				correct: true,
			},
			{
				id: "b",
				text: "A tengerészeti értesítésekben (Oglasi za pomorce)",
				correct: false,
			},
			{
				id: "c",
				text: "A rádiószolgálati kézikönyvben (Radio-služba)",
				correct: false,
			},
			{
				id: "d",
				text: "Az árapálytáblázatokban (Tablice morskih mijena)",
				correct: false,
			},
		],
		explanation:
			"A fények és ködjelzések jegyzéke minden fény számát, helyzetét, magasságát, színét, periódusát, hatótávolságát, szektorait és az esetleges ködjelzését közli.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-040",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt: "Mire valók a tengerészeti értesítések (Oglasi za pomorce, OZP)?",
		options: [
			{
				id: "a",
				text: "Kishajók eladására és bérbeadására",
				correct: false,
			},
			{
				id: "b",
				text: "A térképek és kézikönyvek javítására, például egy új vagy megszüntetett fény vagy új bója jelzésére",
				correct: true,
			},
			{
				id: "c",
				text: "Az Adria időjárás-előrejelzésére",
				correct: false,
			},
			{
				id: "d",
				text: "A kikötőkapitányságok vizsgaidőpontjainak felsorolására",
				correct: false,
			},
		],
		explanation:
			"Az OZP havonta jelenik meg, és a változásokat jelzi: új vagy megszüntetett fények, vezetékek, bóják és hullámtörők. A javítások ideiglenesek vagy állandóak lehetnek.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-041",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Mit jelentenek a tengeri térkép vízfelületén lévő számok?",
		options: [
			{
				id: "a",
				text: "A tenger mélységét",
				correct: true,
			},
			{
				id: "b",
				text: "A hullámok magasságát",
				correct: false,
			},
			{
				id: "c",
				text: "A távolságot tengeri mérföldben",
				correct: false,
			},
			{
				id: "d",
				text: "A tengeráramlás erősségét",
				correct: false,
			},
		],
		explanation:
			"A tengeri számok mélységet, a szárazföldi számok magasságot jelölnek. A mélységértékek melletti betűk gyakran a fenék anyagát jelzik.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-042",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Milyen egységben szerepelnek a mélységek a térképen, és hol ellenőrizheted?",
		options: [
			{
				id: "a",
				text: "Méterben, a térkép fejlécében szerepel",
				correct: true,
			},
			{
				id: "b",
				text: "Tengeri mérföldben, a térkép fejlécében szerepel",
				correct: false,
			},
			{
				id: "c",
				text: "Méterben, minden szám mellett szerepel",
				correct: false,
			},
			{
				id: "d",
				text: "Lábban, a szélességi skálán szerepel",
				correct: false,
			},
		],
		explanation:
			"A mélységadatok méterben vannak, a mértékegységet a térkép fejléce, a cím melletti szöveg adja meg. A mélységadatok leolvasása előtt mindig ellenőrizd a fejlécet.",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
