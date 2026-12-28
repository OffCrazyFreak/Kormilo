import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "sigurnost-prva-pomoc-001",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt: "Hány mentőmellény kell egy magánhasználatú csónakra?",
		options: [
			{
				id: "a",
				text: "Egy minden fedélzeten tartózkodó embernek, a gyerekeknek is",
				correct: true,
			},
			{
				id: "b",
				text: "Egy a csónakvezetőnek",
				correct: false,
			},
			{
				id: "c",
				text: "Kettő, a fedélzeten tartózkodók számától függetlenül",
				correct: false,
			},
			{
				id: "d",
				text: "Csak a gyerekeknek",
				correct: false,
			},
		],
		explanation:
			"Hajózás közben a fedélzeten tartózkodó minden felnőttnek és gyereknek megfelelő méretű mentőmellényt kell biztosítani.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), felszerelési táblázat",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-002",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "true-false",
		prompt:
			"Vízálló elemlámpa minden hajózási körzetben kötelező, a kikötőben is.",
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
			"A vízálló elemlámpa a IV. körzettől az I. körzetig mindenütt szerepel a felszerelési listán.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), felszerelési táblázat",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-003",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Melyik hajózási körzettől kötelező GNSS-vevő, iránytű és távcső a magánhasználatú csónakokon?",
		options: [
			{
				id: "a",
				text: "A III. körzettől felfelé",
				correct: true,
			},
			{
				id: "b",
				text: "Már a IV. körzetben",
				correct: false,
			},
			{
				id: "c",
				text: "Csak az I. körzetben",
				correct: false,
			},
			{
				id: "d",
				text: "Sehol, ez ajánlás",
				correct: false,
			},
		],
		explanation:
			"A navigációs felszerelés (GNSS, megvilágított iránytű, távcső és naprakész térképek) a III. vagy annál távolabbi körzetben kötelező.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), felszerelési táblázat",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-004",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Mely hajózási körzetekben kell ejtőernyős rakéta és kézi fáklya a magánhasználatú csónakra?",
		options: [
			{
				id: "a",
				text: "A II. és I. körzetben",
				correct: true,
			},
			{
				id: "b",
				text: "Minden körzetben",
				correct: false,
			},
			{
				id: "c",
				text: "Csak a IV. körzetben",
				correct: false,
			},
			{
				id: "d",
				text: "A IIIc körzettől felfelé",
				correct: false,
			},
		],
		explanation:
			"Pirotechnikai jelzőeszköz (rakéta, fáklya, füstjelző) csak a II. és I. hajózási körzetben kötelező.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), felszerelési táblázat",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-005",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Mire való a biztonsági csuklópánt a vízi robogón vagy a gyors gumicsónakon?",
		options: [
			{
				id: "a",
				text: "Leállítja a motort, ha a vezető leesik a járműről",
				correct: true,
			},
			{
				id: "b",
				text: "Sötétedéskor bekapcsolja a lámpát",
				correct: false,
			},
			{
				id: "c",
				text: "Segélyhívást küld",
				correct: false,
			},
			{
				id: "d",
				text: "Méri a jármű sebességét",
				correct: false,
			},
		],
		explanation:
			"A csuklópánt zsinórral kapcsolódik a motor leállítókapcsolójához. Ha a vezető leesik, a zsinór kihúzza a kapcsolót, a motor leáll, így a jármű nem száguld tovább vezető nélkül.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-006",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "multi",
		prompt: "Mit kell viselniük a vízi robogón utazóknak?",
		options: [
			{
				id: "a",
				text: "Mentőmellényt",
				correct: true,
			},
			{
				id: "b",
				text: "Védősisakot",
				correct: true,
			},
			{
				id: "c",
				text: "Búvárruhát",
				correct: false,
			},
			{
				id: "d",
				text: "Kézi fáklyát",
				correct: false,
			},
		],
		explanation:
			"A vízi robogón mindenki mentőmellényt és védősisakot visel, a vezető pedig a biztonsági csuklópántot is rögzíti magára.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-007",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Melyik a közös mentőeszköz az alábbiak közül?",
		options: [
			{
				id: "a",
				text: "Mentőtutaj",
				correct: true,
			},
			{
				id: "b",
				text: "Mentőmellényt",
				correct: false,
			},
			{
				id: "c",
				text: "Mentőgyűrű",
				correct: false,
			},
			{
				id: "d",
				text: "Mentőruha",
				correct: false,
			},
		],
		explanation:
			"A mentőtutaj és a mentőcsónak egyszerre több embernek nyújt segítséget, ezért közös mentőeszközök. A mellény, a gyűrű és a ruha egyéni mentőeszköz.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-008",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Hogyan fújod fel a felfújható mentőmellényt?",
		options: [
			{
				id: "a",
				text: "Meghúzod a gázpatront megnyitó kart, és ha kell, szájon át fújsz bele",
				correct: true,
			},
			{
				id: "b",
				text: "Csak a csónak fedélzetén lévő pumpával",
				correct: false,
			},
			{
				id: "c",
				text: "Állandóan fel van fújva, nincs vele teendő",
				correct: false,
			},
		],
		explanation:
			"A kar megnyitja a CO2-patront, és a mellény felfújódik. Ha leereszt, a csövön át fújj bele levegőt.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-009",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt:
			"Mely körzetekben kell a mentőmellényre síp és automatikusan bekapcsoló fényjelző?",
		options: [
			{
				id: "a",
				text: "A II. és I. körzetben, valamint éjszaka a 20 csomónál gyorsabb csónakokon",
				correct: true,
			},
			{
				id: "b",
				text: "Csak a kikötőkben",
				correct: false,
			},
			{
				id: "c",
				text: "Sehol, ez kiegészítő felszerelés",
				correct: false,
			},
			{
				id: "d",
				text: "Csak a vitorlásokon",
				correct: false,
			},
		],
		explanation:
			"A szabályzat síppal és automatikusan bekapcsoló fényjelzővel ellátott mentőmellényt ír elő a II. és I. körzetben, illetve közelebb a parthoz, ha egy 20 csomónál gyorsabb csónak éjszaka hajózik.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), felszerelési táblázat",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-010",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Éjszaka egy vörös rakétát látsz, amely ejtőernyővel lassan ereszkedik. Mit jelent?",
		options: [
			{
				id: "a",
				text: "Vészjelzés, valakinek segítségre van szüksége",
				correct: true,
			},
			{
				id: "b",
				text: "Tűzijáték egy közeli kikötőben",
				correct: false,
			},
			{
				id: "c",
				text: "Halászok jelölik a hálóikat",
				correct: false,
			},
			{
				id: "d",
				text: "Viharjelzés",
				correct: false,
			},
		],
		explanation:
			"A vörös ejtőernyős rakéta nemzetközi vészjelzés. Jelentsd a 16-os VHF-csatornán vagy a 195-ös számon, és segíts, ha megteheted anélkül, hogy veszélybe kerülnél.",
		ruleRef: "COLREG, IV. melléklet",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-011",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Milyen az SOS fény- vagy hangjelzése?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "sos",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Három rövid, három hosszú, három rövid",
				correct: true,
			},
			{
				id: "b",
				text: "Három hosszú, három rövid, három hosszú",
				correct: false,
			},
			{
				id: "c",
				text: "Öt rövid",
				correct: false,
			},
			{
				id: "d",
				text: "Kétpercenként egy hosszú",
				correct: false,
			},
		],
		explanation:
			'A Morse-ábécében az SOS három pont, három vonás, három pont. Öt rövid jelentése: "nem értem a szándékodat". A kétpercenkénti hosszú jel ködjelzés.',
		ruleRef: "COLREG, IV. melléklet",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-012",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Milyen színű a vészjelzésre szolgáló füst?",
		options: [
			{
				id: "a",
				text: "Narancssárga",
				correct: true,
			},
			{
				id: "b",
				text: "Zöld",
				correct: false,
			},
			{
				id: "c",
				text: "Kék",
				correct: false,
			},
			{
				id: "d",
				text: "Fehér",
				correct: false,
			},
		],
		explanation:
			"A vészjelző füstpatron narancssárga füstöt bocsát ki, amely nappal hajóról és a levegőből is jól látható.",
		ruleRef: "COLREG, IV. melléklet",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-013",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Valaki egy csónakon lassan, ismételten emelgeti és leengedi oldalra nyújtott karjait. Mit jelez?",
		options: [
			{
				id: "a",
				text: "Segítségre van szüksége, ez vészjelzés",
				correct: true,
			},
			{
				id: "b",
				text: "Üdvözöl",
				correct: false,
			},
			{
				id: "c",
				text: "Azt mutatja, hogy kerüld ki",
				correct: false,
			},
			{
				id: "d",
				text: "Arra kér, hogy a búvárok miatt lassíts",
				correct: false,
			},
		],
		explanation:
			"Az oldalra nyújtott karok lassú emelgetése és leengedése hivatalos vészjelzés. Nem üdvözlő integetés.",
		ruleRef: "COLREG, IV. melléklet",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-014",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "multi",
		prompt: "Melyek az alábbiak közül vészjelzések?",
		options: [
			{
				id: "a",
				text: "Vörös kézi fáklya",
				correct: true,
			},
			{
				id: "b",
				text: "Folyamatos kürtjel",
				correct: true,
			},
			{
				id: "c",
				text: "Egy hosszú hangjelzés",
				correct: false,
			},
			{
				id: "d",
				text: "Nagyjából percenként leadott lövések",
				correct: true,
			},
		],
		explanation:
			"A fáklya, a folytonos hang és a percenkénti lövés vészjelzés. Egy hosszú hangjelzés figyelmeztetés, például amikor beláthatatlan kanyarhoz közelítesz.",
		ruleRef: "COLREG, IV. melléklet",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-015",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt: "A vészjelzésre használt tüzet benzinnel is meggyújthatod.",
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
			"A benzin robbanásszerűen lobban be, és az egész csónak lángra kaphat. Jelzőtűzhöz olyasmit használj, ami ég és sűrű füstöt ad. Soha ne használj benzint.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-016",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Hogyan adsz le beszéddel vészjelzést a rádión?",
		options: [
			{
				id: "a",
				text: "Háromszor kimondod, hogy MAYDAY a 16-os VHF-csatornán",
				correct: true,
			},
			{
				id: "b",
				text: "Egyszer kimondod, hogy SECURITE bármelyik csatornán",
				correct: false,
			},
			{
				id: "c",
				text: "PAN PAN a 70-es csatornán",
				correct: false,
			},
			{
				id: "d",
				text: "HELP a 10-es csatornán",
				correct: false,
			},
		],
		explanation:
			"Vészhelyzetben háromszor mondd ki a MAYDAY szót a 16-os csatornán. A PAN PAN sürgősségi jelzés, a SECURITE biztonsági közleményt jelez.",
		ruleRef: "COLREG, IV. melléklet",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-017",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"Akkor is leadhatsz vészjelzést, ha nyugodt tengeren csak az üzemanyagod fogyott el, és senki nincs veszélyben.",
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
			"A vészjelzés súlyos életveszélyre való. Ha műszaki hiba vagy üres tartály miatt álltál meg, és nincs közvetlen veszély, más módon kérj segítséget, például sürgősségi hívással (PAN PAN) vagy telefonon.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-018",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "Milyen telefonszámon éred el az MRCC Rijeka központot?",
		options: [
			{
				id: "a",
				text: "195",
				correct: true,
			},
			{
				id: "b",
				text: "9155",
				correct: false,
			},
			{
				id: "c",
				text: "192",
				correct: false,
			},
			{
				id: "d",
				text: "1987",
				correct: false,
			},
		],
		explanation: "Az MRCC Rijeka a 195-ös számon érhető el.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-019",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "multi",
		prompt: "Hogyan hívhatod a kutató-mentő szolgálatot a tengeren?",
		options: [
			{
				id: "a",
				text: "Telefonon a 195-ös számon",
				correct: true,
			},
			{
				id: "b",
				text: "Telefonon a 112-es számon",
				correct: true,
			},
			{
				id: "c",
				text: "A 16-os VHF-csatornán",
				correct: true,
			},
			{
				id: "d",
				text: "Közösségi oldalon küldött üzenettel",
				correct: false,
			},
		],
		explanation:
			"A 195-ös (MRCC Rijeka) vagy a 112-es telefonszámon, illetve a 16-os VHF-csatornán kérhetsz segítséget. Vészhelyzetet nem lehet közösségi oldalon bejelenteni.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-020",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "Melyek a tengeri kutató-mentő szolgálat alközpontjai?",
		options: [
			{
				id: "a",
				text: "A kikötőkapitányságok",
				correct: true,
			},
			{
				id: "b",
				text: "A jachtkikötők",
				correct: false,
			},
			{
				id: "c",
				text: "A rendőrőrsök",
				correct: false,
			},
			{
				id: "d",
				text: "A turisztikai egyesületek",
				correct: false,
			},
		],
		explanation:
			"Az országos központ az MRCC Rijeka. A nyolc kikötőkapitányság az alközpont, kirendeltségeik pedig part menti megfigyelőegységek.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-021",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "true-false",
		prompt:
			"Ha olajfoltot veszel észre a tengeren, a pontos helyével együtt jelentsd.",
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
			"A hajózás minden résztvevője köteles az észlelt szennyezést vagy veszélyt mielőbb jelenteni a pontos hely megadásával, majd megvárni az utasításokat.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-022",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt: "Kisebb tűz ütött ki a csónakon. Mit teszel először?",
		options: [
			{
				id: "a",
				text: "Azonnal nekilátsz az oltásnak, először hordozható tűzoltó készülékkel",
				correct: true,
			},
			{
				id: "b",
				text: "Vársz, hátha magától kialszik",
				correct: false,
			},
			{
				id: "c",
				text: "Azonnal a tengerbe ugrasz",
				correct: false,
			},
			{
				id: "d",
				text: "Gázt adsz, hogy a szél elfújja a lángot",
				correct: false,
			},
		],
		explanation:
			"A csónakon azonnal kezdd oltani a tüzet, amíg kicsi. Vess be minden eszközt, a hordozható tűzoltó készüléket mindenképpen használd. A gyorsulással járó légáram csak felszítja a tüzet.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-023",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt:
			"Általában melyik hordozható tűzoltó készülék a legjobb egy kis csónakra?",
		options: [
			{
				id: "a",
				text: "Porral oltó készülék",
				correct: true,
			},
			{
				id: "b",
				text: "Vízzel oltó készülék",
				correct: false,
			},
			{
				id: "c",
				text: "Egy vödör tengervíz",
				correct: false,
			},
		],
		explanation:
			"A porral oltó készülék üzemanyag-, olaj- és elektromos tüzekhez is használható, ezért kis csónakon többnyire ez a legjobb választás.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-024",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "true-false",
		prompt: "Az égő benzint a legjobb vízzel oltani.",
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
			"A benzin a víz felszínén úszik, így a víz szétteríti, és a tűz továbbterjed. Oltsd porral, habbal vagy fojtással.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-025",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Tengervíz jut a csónakba. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Minden elérhető eszközzel eltávolítod a vizet, és ideiglenesen lezárod a nyílást",
				correct: true,
			},
			{
				id: "b",
				text: "Azonnal elhagyod a csónakot",
				correct: false,
			},
			{
				id: "c",
				text: "Gyorsítasz, hogy a víz a tatnál kifolyjon",
				correct: false,
			},
			{
				id: "d",
				text: "Megvárod, amíg magától megszűnik a vízbetörés",
				correct: false,
			},
		],
		explanation:
			"Először próbáld megmenteni a csónakot. Távolítsd el a vizet szivattyúval és merítőedénnyel, majd zárd el a lyukat. Csak akkor hagyd el a csónakot, ha ez nem sikerül, és a vezető elrendeli.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-026",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "multi",
		prompt: "Megfeneklett a csónak. Mit állapítasz meg először?",
		options: [
			{
				id: "a",
				text: "Milyen a fenék",
				correct: true,
			},
			{
				id: "b",
				text: "Jut-e víz a csónakba",
				correct: true,
			},
			{
				id: "c",
				text: "Mekkora a kár, és a hajótest mekkora része fekszik fel a fenékre",
				correct: true,
			},
			{
				id: "d",
				text: "Mennyi üzemanyag fogyott az úton",
				correct: false,
			},
		],
		explanation:
			"A fenék, a károk és az esetleges vízbetörés felmérése után dönts arról, hogy lehúzhatod-e a csónakot a sekély részről, vagy biztonságosabb maradni és segítséget kérni.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-027",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"Süllyed a csónak, és nem tudod megmenteni. Mit igyekszik tenni a vezető?",
		options: [
			{
				id: "a",
				text: "Kivinni a hajóútból, és alkalmas helyen megfeneklettetni, ügyelve az emberekre",
				correct: true,
			},
			{
				id: "b",
				text: "A hajóút közepén hagyni, hogy mások lássák",
				correct: false,
			},
			{
				id: "c",
				text: "Felgyorsítani a nyílt tenger felé",
				correct: false,
			},
		],
		explanation:
			"A hajóútban elsüllyedt csónak veszélyeztet másokat. Ha lehet, alkalmas helyen fenekeltesd meg. Az emberek mentése elsőbbséget élvez.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-028",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"A csónakod összeütközött egy másikkal. Mikor hagyhatod el az ütközés helyszínét?",
		options: [
			{
				id: "a",
				text: "Miután meggyőződtél róla, hogy a másik csónakon mindenki biztonságban van, és adatot cseréltetek",
				correct: true,
			},
			{
				id: "b",
				text: "Azonnal, ha a csónakod nem sérült meg",
				correct: false,
			},
			{
				id: "c",
				text: "Amikor megérkezik a rendőrség, a másik csónak állapotától függetlenül",
				correct: false,
			},
			{
				id: "d",
				text: "Amikor a másik csónak előbb elmegy",
				correct: false,
			},
		],
		explanation:
			"Csak akkor mehetsz el, ha meggyőződtél róla, hogy a másik járművön mindenki biztonságban van. Segíts, amennyire tudsz, és mindenképp cserélj adatot a másik jármű vezetőjével.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-029",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Jár díj a mentésért?",
		options: [
			{
				id: "a",
				text: "Személymentésért nem jár, vagyontárgy mentéséért méltányos díj jár",
				correct: true,
			},
			{
				id: "b",
				text: "Mindig jár, személyek és vagyontárgyak mentéséért is",
				correct: false,
			},
			{
				id: "c",
				text: "Soha nem jár",
				correct: false,
			},
			{
				id: "d",
				text: "Csak személymentésért jár",
				correct: false,
			},
		],
		explanation:
			"Az emberek mentése kötelesség, és nem jár érte díj. A megmentett vagyontárgyért méltányos díj jár, legfeljebb a vagyontárgy értékéig.",
		ruleRef: "Pomorski zakonik",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-030",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Ha mentőmellényben a hideg tengerbe kerülsz, hogyan őrzöd meg a legjobban a testhődet?",
		options: [
			{
				id: "a",
				text: "Magadon hagyod a ruhát, mozdulatlan maradsz, és a mellkasodhoz húzod a térded",
				correct: true,
			},
			{
				id: "b",
				text: "Leveszed a ruhát, hogy könnyebben ússz",
				correct: false,
			},
			{
				id: "c",
				text: "Gyorsan úszol, hogy felmelegedj",
				correct: false,
			},
			{
				id: "d",
				text: "Leveszed a mellényt, hogy könnyebben mozogj",
				correct: false,
			},
		],
		explanation:
			"A vízben végzett mozgás gyorsabban lehűti a tested. A ruha és az összegömbölyödött testhelyzet segít megőrizni a hőt. A mellény erőlködés nélkül a felszínen tart.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-031",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "true-false",
		prompt:
			"Ha a csónak felborult, de a felszínen maradt, jobb mellette maradni, mint a távoli part felé úszni.",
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
			"A mentők könnyebben észreveszik a csónakot, mint egy fejet a tengeren. Úszás közben energiát és hőt veszítesz. Maradj a csónak mellett, és kapaszkodj bele.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-032",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt:
			"Mivel igazolhatod a B kategóriás kishajó-vezetői vizsgán, hogy felmentést kérhetsz az elsősegélyvizsga alól?",
		options: [
			{
				id: "a",
				text: "A sikeres elsősegélyvizsgáról szóló írásos igazolással",
				correct: true,
			},
			{
				id: "b",
				text: "Személyi igazolvánnyal",
				correct: false,
			},
			{
				id: "c",
				text: "Úszótanfolyamról szóló igazolással",
				correct: false,
			},
			{
				id: "d",
				text: "Semmivel, mindenkinek vizsgáznia kell elsősegélyből",
				correct: false,
			},
		],
		explanation:
			"Ha írásban igazolod a bizottságnak, hogy más szervnél már sikeres elsősegélyvizsgát tettél, nem kell megismételned. Kérdezd meg a hivatalt, elfogadják-e a jogosítványod másolatát.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 és módosításai), 63. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-033",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt: "Milyen jellegű sérülést okozhat az akkumulátorsav?",
		options: [
			{
				id: "a",
				text: "Vegyi",
				correct: true,
			},
			{
				id: "b",
				text: "Mechanikai",
				correct: false,
			},
			{
				id: "c",
				text: "Hőhatás okozta",
				correct: false,
			},
		],
		explanation:
			"A kishajón hőhatás (kipufogócsonk, tűz), mechanikai hatás (esés, ütődés) és vegyi anyag (sav, égéstermékek) okozhat sérülést.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-034",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Egy felnőtt nem reagál és nem lélegzik normálisan. Milyen arányban végzed az újraélesztést?",
		options: [
			{
				id: "a",
				text: "30 mellkaskompresszió, majd 2 befúvás",
				correct: true,
			},
			{
				id: "b",
				text: "5 mellkaskompresszió, majd 1 befúvás",
				correct: false,
			},
			{
				id: "c",
				text: "15 befúvás, majd 2 mellkaskompresszió",
				correct: false,
			},
			{
				id: "d",
				text: "Csak befúvás, mellkaskompresszió nélkül",
				correct: false,
			},
		],
		explanation:
			"A felnőttek újraélesztésére vonatkozó irányelvek szerint 30 nyomást végzel a mellkas közepén, majd 2 befúvást. Ezt ismétled, amíg megérkezik a segítség.",
		ruleRef: "Az Európai Újraélesztési Tanács (ERC) irányelvei",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-035",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"A tengerből kimentett ember eszméletlen, de normálisan lélegzik. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Stabil oldalfekvésbe fordítod, és folyamatosan figyeled a légzését",
				correct: true,
			},
			{
				id: "b",
				text: "Elkezded a mellkaskompressziókat",
				correct: false,
			},
			{
				id: "c",
				text: "Felülteted és vizet adsz neki",
				correct: false,
			},
			{
				id: "d",
				text: "A hátán hagyod, és segítségért mész",
				correct: false,
			},
		],
		explanation:
			"A stabil oldalfekvés nyitva tartja a légutakat. Figyeled a légzését, és ha már nem lélegzik normálisan, elkezded az újraélesztést.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-036",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "multi",
		prompt: "Mit teszel, ha valaki kihűlt, de eszméleténél van?",
		options: [
			{
				id: "a",
				text: "Leveszed a nedves ruháit, és takaróba burkolod",
				correct: true,
			},
			{
				id: "b",
				text: "Meleg, édes italt adsz neki",
				correct: true,
			},
			{
				id: "c",
				text: "Alkoholt adsz neki, hogy felmelegedjen",
				correct: false,
			},
			{
				id: "d",
				text: "Erősen dörzsölöd a karját és a lábát",
				correct: false,
			},
		],
		explanation:
			"A kihűlt embert lassan melegítsd fel. Tartsd szárazon, takard be, és adj neki meleg italt, ha tud nyelni. Az alkohol és a dörzsölés kitágítja az ereket, így gyorsabban veszít hőt.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-037",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"A legénység egyik tagja egész nap a napon volt. Fáj a feje, kipirult és zavart. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Árnyékba viszed, nedves törülközővel hűtöd és segítséget hívsz",
				correct: true,
			},
			{
				id: "b",
				text: "Betakarod, hogy felmelegedjen",
				correct: false,
			},
			{
				id: "c",
				text: "Hagyod, hogy a napon pihenjen",
				correct: false,
			},
			{
				id: "d",
				text: "Alkoholt adsz neki, hogy megnyugodjon",
				correct: false,
			},
		],
		explanation:
			"Ezek a hőguta jelei. Azonnal hívd a 112-t (a tengeren a 195-öt is), vidd árnyékba, és hűtsd, amíg megérkezik a segítség.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-038",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt: "Hogyan kezded az újraélesztést vízbe fulladás után?",
		options: [
			{
				id: "a",
				text: "5 befúvással, majd 30 mellkaskompresszióval és 2 befúvással",
				correct: true,
			},
			{
				id: "b",
				text: "Fejjel lefelé fordítod az illetőt, hogy kifolyjon a víz",
				correct: false,
			},
			{
				id: "c",
				text: "Megvárod, amíg magától kiköhögi a vizet",
				correct: false,
			},
		],
		explanation:
			"Vízbe fulladásnál az oxigénhiány a fő probléma, ezért az irányelvek szerint 5 befúvással kezdd. Ne vesztegesd az időt a víz eltávolítására.",
		ruleRef: "Az Európai Újraélesztési Tanács (ERC) irányelvei",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
