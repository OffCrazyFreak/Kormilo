import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "obavezna-oprema",
		area: "sigurnost-prva-pomoc",
		term: "kötelező felszerelés",
		aka: ["előírt felszerelés", "a csónak felszerelése"],
		definition:
			"Azoknak a felszereléseknek a listája, amelyeknek a csónakon kell lenniük. A pontos lista a csónak rendeltetésétől és a hajózási körzettől függ. Minél távolabb hajózol a parttól, annál hosszabb a lista.",
		lesson: "oprema-brodice",
	},
	{
		id: "prsluk-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "mentőmellény",
		aka: ["mentőmellények"],
		definition:
			"Egyéni mentőeszköz, amely a víz felszínén tart. Jóváhagyott típusú és megfelelő méretű mellény kell. A II. és I. körzetben síp és fényjelző is kell rá.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "prsluk-na-napuhavanje",
		area: "sigurnost-prva-pomoc",
		term: "felfújható mentőmellény",
		aka: ["felfújódó mellény"],
		definition:
			"A mellény szén-dioxiddal (CO2) telik meg, amikor meghúzod az indítókart. Sok típus a vízben magától is felfújódik. Ha leereszt, a csövön át fújj bele levegőt.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "kolut-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "mentőgyűrű",
		aka: ["mentőkarika", "mentőöv"],
		definition:
			"Egyéni mentőeszköz, amelyet a vízbe esett embernek dobsz. Úgy dobd, hogy mellé essen, ne rá. Ha kötél van rajta, fogd meg a szabad végét.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "odijelo-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "mentőruha",
		aka: ["túlélőruha"],
		definition:
			"Egyéni mentőeszköz, amely segít életben maradni a tengerben, ahol a tested sokkal gyorsabban hűl ki, mint a levegőn.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "termozastitna-sredstva",
		area: "sigurnost-prva-pomoc",
		term: "hővédő eszközök",
		aka: ["hővédelem", "hővédő fólia"],
		definition:
			"A test kihűlését gátló egyéni eszközök, például a hővédő fólia. A kihűlt embert tekerd fóliába vagy takaróba, és takard be a fejét.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "zvizdaljka",
		area: "sigurnost-prva-pomoc",
		term: "síp",
		aka: ["jelzősíp"],
		definition:
			"A mentőmellényen lévő kis síppal felhívhatod magadra a figyelmet. A II. és I. körzetben síp és automatikusan bekapcsoló fényjelző is kell a mellényre.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "splav-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "mentőtutaj",
		aka: ["tutaj"],
		definition:
			"Közös mentőeszköz, amely lehet merev vagy felfújható. A magánhasználatú csónakra a II. és I. körzetben mentőtutaj vagy segédcsónak kell.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "napustanje-brodice",
		area: "sigurnost-prva-pomoc",
		term: "a csónak elhagyása",
		aka: ["elhagyni a csónakot"],
		definition:
			"A csónakvezető csak végső esetben rendeli el, amikor a legénység már minden mást megpróbált. Előtte mindenki felveszi a mentőmellényét, a legénység pedig vészjelzést ad le és magához vesz mindent, ami úszik.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pogibelj",
		area: "sigurnost-prva-pomoc",
		term: "vészhelyzet",
		aka: ["életveszély"],
		definition:
			"Olyan helyzet, amelyben emberéletek súlyos veszélyben vannak. A csónak süllyed, ég vagy megfeneklett, esetleg valaki a tengerbe esett. Ilyenkor adj le vészjelzést.",
		lesson: "signali-pogibelji",
	},
	{
		id: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		term: "vészjelzések",
		aka: ["vészjelzés", "vészjelek"],
		definition:
			"Jelzések, amelyekkel életveszélyt jelzel. Ilyen a MAYDAY a 16-os csatornán, a vörös rakéta vagy fáklya, a narancssárga füst, az SOS és a karok emelgetése. Tréfából ne használd őket.",
		lesson: "signali-pogibelji",
	},
	{
		id: "sar",
		area: "sigurnost-prva-pomoc",
		term: "SAR",
		aka: ["kutatás és mentés", "kutató-mentő szolgálat", "Search and Rescue"],
		definition:
			"Tengeri kutató-mentő szolgálat. Horvátországban az MRCC Rijeka irányítja, alá tartoznak a kikötőkapitányságok és más mentőegységek.",
		lesson: "sar-sluzba",
	},
	{
		id: "mrcc-rijeka",
		area: "sigurnost-prva-pomoc",
		term: "MRCC Rijeka",
		aka: ["MRCC", "tengeri mentési központ"],
		definition:
			"A tengeri kutatási és mentési műveleteket irányító és összehangoló országos központ. A 195-ös számon hívhatod. A 112-es szám és a 16-os VHF-csatorna is elérhető.",
		lesson: "sar-sluzba",
	},
	{
		id: "195",
		area: "sigurnost-prva-pomoc",
		term: "195",
		aka: ["a tengeri mentés telefonszáma"],
		definition:
			"Az MRCC Rijeka tengeri mentési központ telefonszáma. Hívd, ha bajba kerültél a tengeren. A 112-es szám és a 16-os VHF-csatorna is elérhető.",
		lesson: "sar-sluzba",
	},
	{
		id: "112",
		area: "sigurnost-prva-pomoc",
		term: "112",
		aka: ["segélyhívó szám"],
		definition:
			"Általános segélyhívó szám. Hívd, ha valaki nem reagál vagy nem lélegzik. A tengeren hívd az MRCC-t is a 195-ös számon.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "kutija-prve-pomoci",
		area: "sigurnost-prva-pomoc",
		term: "elsősegélydoboz",
		aka: ["elsősegélyszekrény"],
		definition:
			"Elsősegélynyújtáshoz szükséges anyagokat tartalmazó doboz, a IIIc körzettől felfelé kötelező. Az I. és II. körzetben szekrény kell. Száraz és mindenki által ismert helyen tartsd, és ellenőrizd a lejárati időket.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "aparat-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "tűzoltó készülék",
		aka: ["tűzoltó palack"],
		definition:
			"Hordozható eszköz tűzoltásra. Először ezt vedd elő. A készüléken szerepel, milyen tüzekhez használható és meddig érvényes. Lejárat után vidd szervizbe.",
		lesson: "pozar",
	},
	{
		id: "sredstva-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "oltóanyagok",
		aka: ["oltópor", "oltóhab", "CO2"],
		definition:
			"Szabványos oltóanyag a por, a hab és a CO2. Kis csónakhoz többnyire a por a legjobb. Kéznél lévő oltóeszköz lehet a homok és a takaró. Égő üzemanyagot és olajat ne olts vízzel.",
		lesson: "pozar",
	},
	{
		id: "prodor-vode",
		area: "sigurnost-prva-pomoc",
		term: "vízbetörés",
		aka: ["víz bejutása"],
		definition:
			"A csónakba áramló víz. Szivattyúval vagy merítőedénnyel távolítsd el. A lyukat ideiglenesen zárd el dugóval, ronggyal vagy párnával, majd ellenőrizd a szelepeket és nyílásokat.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "nasukavanje",
		area: "sigurnost-prva-pomoc",
		term: "megfeneklés",
		aka: ["megfenekleni"],
		definition:
			"Amikor a csónak fennakad a fenéken. Ne próbálj azonnal teljes gázzal hátramenni. Előbb állapítsd meg, milyen a fenék, mekkora a kár és jut-e be víz.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pomorska-nesreca",
		area: "sigurnost-prva-pomoc",
		term: "tengeri baleset",
		aka: ["baleset a tengeren"],
		definition:
			"Súlyosabb tengeri esemény, például tűz, robbanás, ütközés vagy megfeneklés. Azonnal jelentsd a kikötőkapitányságnak. A továbbhajózás előtt rendkívüli szemle szükséges.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pomorska-nezgoda",
		area: "sigurnost-prva-pomoc",
		term: "tengeri rendkívüli esemény",
		aka: ["kisebb tengeri baleset"],
		definition:
			"Enyhébb tengeri esemény, például a hajócsavar sérülése, ha a csónak saját erejéből bejut a kikötőbe. Jelentsd a kikötőkapitányságnak az esemény vagy az arról való tudomásszerzés után legkésőbb 12 órával.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pothladenost",
		area: "sigurnost-prva-pomoc",
		term: "kihűlés",
		aka: ["hipotermia", "a test lehűlése"],
		definition:
			"Veszélyes hővesztés, különösen a tengerben. Először reszketés, majd zavartság és álmosság jelentkezik. A vízben azonnal vedd fel a mentőmellényt, hagyd magadon a ruhádat, és takard be a fejed.",
		lesson: "prezivljavanje-u-moru",
	},
	{
		id: "ozivljavanje",
		area: "sigurnost-prva-pomoc",
		term: "újraélesztés",
		aka: ["reanimáció", "CPR", "RCP"],
		definition:
			"Ha valaki nem reagál és nem lélegzik normálisan, hívd a 112-t. Végezz 30 mellkasi nyomást, majd 2 befúvást, és folytasd, amíg meg nem érkezik a segítség. Vízbe fulladásnál kezdj 5 befúvással.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "aed",
		area: "sigurnost-prva-pomoc",
		term: "AED",
		aka: ["defibrillátor", "automata külső defibrillátor"],
		definition:
			"Az automata külső defibrillátor az újraélesztést segítő eszköz. Ha van a közelben, kapcsold be, és kövesd a hangutasításait.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "bocni-polozaj",
		area: "sigurnost-prva-pomoc",
		term: "oldalfekvés",
		aka: ["stabil helyzet", "stabil oldalfekvés"],
		definition:
			"Így fektesd oldalra azt, aki nem reagál, de normálisan lélegzik. Utána folyamatosan figyeld. Ha már nem lélegzik normálisan, kezdd meg az újraélesztést.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "toplinski-udar",
		area: "sigurnost-prva-pomoc",
		term: "hőguta",
		aka: ["napszúrás"],
		definition:
			"A test veszélyes túlmelegedése a hőségben. Azonnal hívd a 112-t, a tengeren pedig a 195-öt is. Vidd az érintettet árnyékba, és hűtsd nedves törülközővel vagy tengervízzel, amíg megérkezik a segítség.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "opekline",
		area: "sigurnost-prva-pomoc",
		term: "égési sérülések",
		aka: ["égési sérülés"],
		definition:
			"Hő okozta sérülés, például a motor kipufogócsonkjától. Hosszan hűtsd langyos vagy hideg vízzel. Ne használj jeget. Fedd le tiszta gézzel.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "marpol",
		area: "sigurnost-prva-pomoc",
		term: "MARPOL",
		aka: ["egyezmény a tengerszennyezésről"],
		definition:
			"A hajókról történő tengerszennyezés megelőzéséről szóló nemzetközi egyezmény. Az alapszabály szerint olaj, üzemanyag és szemét nem kerülhet a tengerbe.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadno-ulje",
		area: "sigurnost-prva-pomoc",
		term: "fáradt olaj",
		aka: ["használt olaj"],
		definition:
			"A motorból leengedett használt olaj a szűrőkkel együtt. A beépített motoros csónakon kötelező fáradtolaj-tároló edénybe gyűjtsd, és a parton add le.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadne-vode",
		area: "sigurnost-prva-pomoc",
		term: "szennyvíz",
		aka: ["feketevíz", "háztartási szennyvíz"],
		definition:
			"A csónakon keletkező háztartási szennyvíz, például a vécéből. Tartályban gyűjtsd, és a kikötői vagy jachtkikötői ürítőállomáson engedd le. A tengerbe tilos kiengedni.",
		lesson: "zastita-mora",
	},
	{
		id: "izljev-ulja",
		area: "sigurnost-prva-pomoc",
		term: "olajkiömlés",
		aka: ["olajszivárgás"],
		definition:
			"A tengerbe szivárgó olaj vagy üzemanyag. Szüntesd meg a szivárgást, határold körül a foltot, itasd fel nedvszívó anyaggal, és azonnal szólj a kikötőkapitányságnak vagy hívd a 195-öt.",
		lesson: "zastita-mora",
	},
	{
		id: "alkohol-u-krvi",
		area: "sigurnost-prva-pomoc",
		term: "véralkoholszint",
		aka: ["alkoholos befolyásoltság", "ezrelék"],
		definition:
			"A csónakvezető, a parancsnok és a legénység véralkoholszintje legfeljebb 0,5 g/kg lehet (Pomorski zakonik, 134. cikk). A csónakvezetőt legfeljebb 8 napra eltilthatják a vezetéstől.",
		lesson: "nezgode-i-nadzor",
	},
];

export default translation;
