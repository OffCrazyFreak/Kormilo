import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "meteorologija-001",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik irányból fúj a bura?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "bura",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Északkelet felől (NE)",
				correct: true,
			},
			{
				id: "b",
				text: "Délkelet felől (SE)",
				correct: false,
			},
			{
				id: "c",
				text: "Északnyugat felől (NW)",
				correct: false,
			},
			{
				id: "d",
				text: "Délnyugat felől (SW)",
				correct: false,
			},
		],
		explanation:
			"A bura északkeletről, a szárazföld és a hegyek felől fúj a tenger felé.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-002",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik irányból fúj a jugo?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "jugo",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Délkelet felől (SE)",
				correct: true,
			},
			{
				id: "b",
				text: "Dél felől (S)",
				correct: false,
			},
			{
				id: "c",
				text: "Délnyugat felől (SW)",
				correct: false,
			},
			{
				id: "d",
				text: "Kelet felől (E)",
				correct: false,
			},
		],
		explanation:
			"A jugo (más néven šilok vagy široko) délkeletről, a nyílt tenger felől fúj az Adria hosszában.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-003",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik irányból fúj a maestral?",
		options: [
			{
				id: "a",
				text: "Északnyugat felől (NW)",
				correct: true,
			},
			{
				id: "b",
				text: "Északkelet felől (NE)",
				correct: false,
			},
			{
				id: "c",
				text: "Nyugat felől (W)",
				correct: false,
			},
			{
				id: "d",
				text: "Dél felől (S)",
				correct: false,
			},
		],
		explanation:
			"A maestral északnyugatról, a tenger felől a szárazföld felé fúj, többnyire nyáron, nappal.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-004",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik szél fúj délnyugatról (SW)?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "lebic",
				direction: "SW",
			},
		},
		options: [
			{
				id: "a",
				text: "Lebić",
				correct: true,
			},
			{
				id: "b",
				text: "Levanat",
				correct: false,
			},
			{
				id: "c",
				text: "Tramontana",
				correct: false,
			},
			{
				id: "d",
				text: "Maestral",
				correct: false,
			},
		],
		explanation:
			"A lebić (más néven garbin) délnyugatról fúj. A levanat keletről, a tramontana északról, a maestral északnyugatról érkezik.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-005",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik szél fúj északról (N)?",
		options: [
			{
				id: "a",
				text: "Tramontana",
				correct: true,
			},
			{
				id: "b",
				text: "Bura",
				correct: false,
			},
			{
				id: "c",
				text: "Oštro",
				correct: false,
			},
			{
				id: "d",
				text: "Ponente",
				correct: false,
			},
		],
		explanation:
			"A tramontana északról, a bura északkeletről, az oštro délről, a ponente nyugatról fúj.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-006",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik szél fúj délről (S)?",
		options: [
			{
				id: "a",
				text: "Oštro",
				correct: true,
			},
			{
				id: "b",
				text: "Jugo",
				correct: false,
			},
			{
				id: "c",
				text: "Lebić",
				correct: false,
			},
			{
				id: "d",
				text: "Levanat",
				correct: false,
			},
		],
		explanation:
			"Az oštro pontosan délről fúj. A jugo délkeletről, a lebić délnyugatról érkezik, ezért könnyű összekeverni őket.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-007",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "true-false",
		prompt: "A szelet arról az irányról nevezzük el, amerre fúj.",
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
			"A szelet arról az irányról nevezzük el, ahonnan érkezik. Az északkeleti szél (bura) északkelet felől jön, és délnyugat felé fúj.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-008",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Melyik irányból fúj a ponente (pulenat)?",
		options: [
			{
				id: "a",
				text: "Nyugat felől (W)",
				correct: true,
			},
			{
				id: "b",
				text: "Kelet felől (E)",
				correct: false,
			},
			{
				id: "c",
				text: "Északnyugat felől (NW)",
				correct: false,
			},
			{
				id: "d",
				text: "Délnyugat felől (SW)",
				correct: false,
			},
		],
		explanation:
			"A ponente vagy pulenat nyugatról fúj. A vele ellentétes irányból, keletről a levanat fúj.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-009",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Melyik az Adria legveszélyesebb szele?",
		options: [
			{
				id: "a",
				text: "Bura",
				correct: true,
			},
			{
				id: "b",
				text: "Maestral",
				correct: false,
			},
			{
				id: "c",
				text: "Ponente",
				correct: false,
			},
			{
				id: "d",
				text: "Oštro",
				correct: false,
			},
		],
		explanation:
			"A bura hirtelen érkezik, erős lökésekben fúj, és rövid idő alatt orkánerejűvé válhat. Ezért a kishajókra ez a legveszélyesebb szél.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-010",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Mi a közelgő bura legismertebb jele?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "bura",
				show: "signs",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Fehér felhősapka a part menti hegycsúcsokon",
				correct: true,
			},
			{
				id: "b",
				text: "Pára a délkeleti látóhatáron",
				correct: false,
			},
			{
				id: "c",
				text: "Hirtelen légnyomásesés",
				correct: false,
			},
			{
				id: "d",
				text: "Meleg és párás reggel",
				correct: false,
			},
		],
		explanation:
			"A Velebit, a Biokovo és más part menti hegyek fölött fehér felhősapka alakul ki. Ahogy nő, a bura erősödik. A pára és a légnyomásesés a jugo jele.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-011",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Milyen a bura?",
		options: [
			{
				id: "a",
				text: "Hideg, száraz és erős lökésekben (refule) fúj",
				correct: true,
			},
			{
				id: "b",
				text: "Meleg, nedves és egyenletesen fúj",
				correct: false,
			},
			{
				id: "c",
				text: "Gyenge, és csak éjjel fúj",
				correct: false,
			},
			{
				id: "d",
				text: "Tartós esőt és magas hullámokat hoz a nyílt tenger felől",
				correct: false,
			},
		],
		explanation:
			"A bura hideg, száraz szél a szárazföld felől. Erős lökésekben fúj, közöttük szinte elállhat, és vízpermetet ver fel.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-012",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Milyen a jugo?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "jugo",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Meleg és nedves, fokozatosan erősödik, esőt és magas hullámokat hoz",
				correct: true,
			},
			{
				id: "b",
				text: "Hideg és száraz, hirtelen lökésekben érkezik",
				correct: false,
			},
			{
				id: "c",
				text: "Gyenge nyári szél, csak délután fúj",
				correct: false,
			},
			{
				id: "d",
				text: "Rövid nyári zivatar mennydörgéssel",
				correct: false,
			},
		],
		explanation:
			"A jugo a tenger felől fúj, ezért meleg és nedves. Lassan erősödik, és hosszabb idő alatt magas, hosszú hullámokat kelt, felhőket és esőt hoz.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-013",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Mik a közelgő jugo jelei?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "jugo",
				show: "signs",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Csökken a légnyomás, délkeleten pára látszik, nő a páratartalom, és egyre több a felhő",
				correct: true,
			},
			{
				id: "b",
				text: "Nő a légnyomás, száraz és tiszta a levegő, a hegyeken fehér felhősapka van",
				correct: false,
			},
			{
				id: "c",
				text: "Derült reggel és déltájban a tenger felől fújó szél",
				correct: false,
			},
			{
				id: "d",
				text: "Hirtelen lehűlés és havazás a parton",
				correct: false,
			},
		],
		explanation:
			"A jugo előtt lassan csökken a légnyomás, elhomályosul a délkeleti látóhatár, nő a páratartalom, és gyűlnek a felhők. A tengerszint gyakran a szokásosnál magasabb.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-014",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "multi",
		prompt: "Mik a közelgő bura jelei? (Jelölj meg minden helyes választ.)",
		options: [
			{
				id: "a",
				text: "Fehér felhősapka a part menti hegyek fölött",
				correct: true,
			},
			{
				id: "b",
				text: "Száraz, nagyon tiszta levegő",
				correct: true,
			},
			{
				id: "c",
				text: "Nő a légnyomás",
				correct: true,
			},
			{
				id: "d",
				text: "Csökken a légnyomás, és délkeleten pára látszik",
				correct: false,
			},
		],
		explanation:
			"A bura előtt a levegő szárazabb és tisztább lesz, nő a légnyomás, és a hegyek fölött felhősapka alakul ki. A nyomásesés és a délkeleti pára jugót jelez.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-015",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Miért veszélyesebb a bura a kishajóra, mint a jugo?",
		options: [
			{
				id: "a",
				text: "Hirtelen érkezik és erős lökésekben fúj, így nincs idő védett helyre menni",
				correct: true,
			},
			{
				id: "b",
				text: "Mindig tovább tart a jugónál",
				correct: false,
			},
			{
				id: "c",
				text: "Sűrű ködöt hoz",
				correct: false,
			},
			{
				id: "d",
				text: "Csak éjjel fúj, amikor semmit sem lehet látni",
				correct: false,
			},
		],
		explanation:
			"A jugo fokozatosan erősödik, így van idő visszatérni a kikötőbe. A bura nyugodt tengeren is percek alatt veszélyes széllökéseket okozhat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-016",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "true-false",
		prompt:
			"A jugo általában fokozatosan erősödik, így van idő védett helyre menni.",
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
			"A jugo lassan alakul ki, és egyenletesen fúj. Van időd cselekedni, de ne várj sokáig, mert a hullámok órákon át nőnek.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-017",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "A tengeren vagy, és észreveszed a bura jeleit. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Azonnal elindulsz a legközelebbi védett kikötőbe vagy öbölbe",
				correct: true,
			},
			{
				id: "b",
				text: "Megvárod, hogy kiderüljön, milyen erős lesz",
				correct: false,
			},
			{
				id: "c",
				text: "A nyílt tengerre hajózol, hogy több helyed legyen",
				correct: false,
			},
			{
				id: "d",
				text: "Ledobod a horgonyt ott, ahol vagy, és vársz",
				correct: false,
			},
		],
		explanation:
			"A bura gyorsan megerősödik. Amint észreveszed a jeleit, menj a legközelebbi biztonságos kikötőbe vagy öbölbe.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-018",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Mikor fúj általában a maestral?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "maestral",
				show: "day-cycle",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Nyáron nappal. Délelőtt kezd fújni, kora délután a legerősebb, napnyugta felé gyengül",
				correct: true,
			},
			{
				id: "b",
				text: "Télen éjjel",
				correct: false,
			},
			{
				id: "c",
				text: "Éjjel és nappal, több napon át",
				correct: false,
			},
			{
				id: "d",
				text: "Csak vihar előtt",
				correct: false,
			},
		],
		explanation:
			"A maestral azért keletkezik, mert nappal a szárazföld gyorsabban melegszik, mint a tenger. Ezért nyári napokon fúj, estére pedig elül.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-019",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Mit jelez nyáron a rendszeres nappali maestral?",
		options: [
			{
				id: "a",
				text: "Tartósan szép időt",
				correct: true,
			},
			{
				id: "b",
				text: "Közeledik a bura",
				correct: false,
			},
			{
				id: "c",
				text: "Esőt hozó jugo érkezik",
				correct: false,
			},
			{
				id: "d",
				text: "Néhány órán belül nevera lesz",
				correct: false,
			},
		],
		explanation:
			"A maestral tartósan szép nyári időt kísér. Ha elmarad, vagy szokatlanul fúj, változhat az idő.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-020",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Mi a nevera?",
		options: [
			{
				id: "a",
				text: "Rövid, erős nyári zivatar mennydörgéssel, erős széllel és záporral",
				correct: true,
			},
			{
				id: "b",
				text: "Hetekig fújó téli szél",
				correct: false,
			},
			{
				id: "c",
				text: "A szárazföldről fújó gyenge éjszakai szél",
				correct: false,
			},
			{
				id: "d",
				text: "Nyáron a tenger fölött kialakuló köd",
				correct: false,
			},
		],
		explanation:
			"A nevera hirtelen, általában nyugat felől (NW és SW közül) érkezik, rövid ideig tart, erős szelet és záport hoz. Pontosan előre jelezni nehéz.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-021",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Mi jelzi a közelgő neverát?",
		options: [
			{
				id: "a",
				text: "Magas, sötét felhők nyugaton, mennydörgés és hirtelen széllökések",
				correct: true,
			},
			{
				id: "b",
				text: "Fehér felhősapka a Velebit fölött",
				correct: false,
			},
			{
				id: "c",
				text: "A légnyomás lassú emelkedése több napon át",
				correct: false,
			},
			{
				id: "d",
				text: "Rendszeres maestral déltájban",
				correct: false,
			},
		],
		explanation:
			"A neverát magas, alul sötét zivatarfelhő (cumulonimbus) hozza. Ha meglátod a felhőt vagy mennydörgést hallasz, indulj védett helyre.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-022",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt:
			"Miért kellemetlen a lebić a kikötőkben és az öblökben lévő kishajók számára?",
		options: [
			{
				id: "a",
				text: "A nyílt tenger felől fúj, és hullámokat kelt a délnyugatra nyitott kikötőkben és öblökben",
				correct: true,
			},
			{
				id: "b",
				text: "Hideg, és havat hoz",
				correct: false,
			},
			{
				id: "c",
				text: "Csak éjjel fúj, és senki sem számít rá",
				correct: false,
			},
			{
				id: "d",
				text: "A könnyű szellőnél sosem erősebb",
				correct: false,
			},
		],
		explanation:
			"A lebić délnyugat felől, a nyílt tengerről fúj. A délnyugatra nyitott kikötők és öblök általában védettek a burától és a jugótól, de ilyenkor hullámossá válik a vizük.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-023",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Mi a burin?",
		options: [
			{
				id: "a",
				text: "Gyenge éjszakai szél, amely szép nyári időben a szárazföld felől a tenger felé fúj",
				correct: true,
			},
			{
				id: "b",
				text: "A bura legerősebb lökése",
				correct: false,
			},
			{
				id: "c",
				text: "Nyári zivatar jégesővel",
				correct: false,
			},
			{
				id: "d",
				text: "Homokot hozó déli szél",
				correct: false,
			},
		],
		explanation:
			"A burin a maestral éjszakai párja. Éjszaka a szárazföld gyorsabban hűl le, mint a tenger, ezért gyenge szél fúj a szárazföld felől a tenger felé.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-024",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "Mivel és milyen mértékegységben mérjük a légnyomást?",
		options: [
			{
				id: "a",
				text: "Barométerrel, hektopascalban (hPa)",
				correct: true,
			},
			{
				id: "b",
				text: "Higrométerrel, százalékban",
				correct: false,
			},
			{
				id: "c",
				text: "Anemométerrel, csomóban",
				correct: false,
			},
			{
				id: "d",
				text: "Hőmérővel, Celsius-fokban",
				correct: false,
			},
		],
		explanation:
			"A légnyomást barométer (a hajón általában aneroid barométer) méri, hektopascalban. A higrométer a páratartalmat, az anemométer a szelet, a hőmérő a hőmérsékletet méri.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-025",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "Hogy hívjuk, ha a látótávolság 1 km-nél kisebb?",
		options: [
			{
				id: "a",
				text: "Köd",
				correct: true,
			},
			{
				id: "b",
				text: "Párásság",
				correct: false,
			},
			{
				id: "c",
				text: "Szitálás",
				correct: false,
			},
			{
				id: "d",
				text: "Pára a part fölött",
				correct: false,
			},
		],
		explanation:
			"1 km alatti látótávolságnál ködről, 1 és 10 km között párásságról beszélünk.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-026",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "true-false",
		prompt:
			"Ha a levegő lehűl, de vízgőztartalma változatlan, a relatív páratartalom nő.",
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
			"A hidegebb levegő kevesebb vízgőzt képes befogadni, így ugyanannyi vízgőz magasabb relatív páratartalmat jelent. Ezért képződik éjjel és kora reggel harmat és köd.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-027",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Milyen időt hoz általában az anticiklon?",
		options: [
			{
				id: "a",
				text: "Tartósan szép időt, magas vagy emelkedő légnyomással",
				correct: true,
			},
			{
				id: "b",
				text: "Rossz időt esővel és erős széllel",
				correct: false,
			},
			{
				id: "c",
				text: "Mindig sűrű ködöt",
				correct: false,
			},
			{
				id: "d",
				text: "Minden délután zivatart",
				correct: false,
			},
		],
		explanation:
			"Az anticiklon magas légnyomású terület, általában szép idővel. A ciklon alacsony légnyomású terület, felhőt, esőt és szelet hoz.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-028",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Hogyan áramlik a levegő a ciklon körül az északi féltekén?",
		options: [
			{
				id: "a",
				text: "Az óramutató járásával ellentétesen",
				correct: true,
			},
			{
				id: "b",
				text: "Az óramutató járásával megegyezően",
				correct: false,
			},
			{
				id: "c",
				text: "Egyenesen a központ felé, keringés nélkül",
				correct: false,
			},
			{
				id: "d",
				text: "Az évszaktól függ",
				correct: false,
			},
		],
		explanation:
			"A Föld forgása miatt az északi féltekén a ciklon körül az óramutató járásával ellentétesen, az anticiklon körül azzal megegyezően áramlik a levegő.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-029",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "A barométer rövid idő alatt nagyot esik. Mire számítasz?",
		options: [
			{
				id: "a",
				text: "Rosszabb időre és erősebb szélre",
				correct: true,
			},
			{
				id: "b",
				text: "Nyugodt, derült időre",
				correct: false,
			},
			{
				id: "c",
				text: "Semmire, a légnyomás nem függ össze az időjárással",
				correct: false,
			},
			{
				id: "d",
				text: "Csak alacsonyabb hőmérsékletre, szél nélkül",
				correct: false,
			},
		],
		explanation:
			"A légnyomás gyors esése közeledő ciklont vagy vihart jelez. Minél gyorsabban csökken a nyomás, annál erősebb szélre számíthatsz.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-030",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Melyik felhő hoz mennydörgést és neverát?",
		options: [
			{
				id: "a",
				text: "Cumulonimbus",
				correct: true,
			},
			{
				id: "b",
				text: "Cirrus",
				correct: false,
			},
			{
				id: "c",
				text: "Stratus",
				correct: false,
			},
			{
				id: "d",
				text: "A szép idő kis cumulusfelhője",
				correct: false,
			},
		],
		explanation:
			"A cumulonimbus magas zivatarfelhő, sötét alappal, gyakran üllő alakú tetővel. Mennydörgést, záport, néha jégesőt és erős széllökéseket hoz.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-031",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Milyen magasságig érnek az alacsony szintű felhők?",
		options: [
			{
				id: "a",
				text: "Kb. 2 km-ig",
				correct: true,
			},
			{
				id: "b",
				text: "Kb. 6 km-ig",
				correct: false,
			},
			{
				id: "c",
				text: "Kb. 500 m-ig",
				correct: false,
			},
			{
				id: "d",
				text: "Kb. 10 km-ig",
				correct: false,
			},
		],
		explanation:
			"Az alacsony szintű felhők kb. 2 km-ig, a középszintűek kb. 2-7 km, a magas szintűek kb. 5-13 km között vannak.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-032",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Hány fokozatú a Beaufort-skála?",
		media: {
			visual: "beaufort-scale",
			props: {
				mode: "explore",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "0-tól 12-ig",
				correct: true,
			},
			{
				id: "b",
				text: "1-től 10-ig",
				correct: false,
			},
			{
				id: "c",
				text: "0-tól 100-ig",
				correct: false,
			},
			{
				id: "d",
				text: "1-től 5-ig",
				correct: false,
			},
		],
		explanation:
			"A Beaufort-skála 13 fokozattal írja le a szélerősséget, 0-tól (szélcsend) 12-ig (orkán).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-033",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt:
			"Az előrejelzés 6-os Beaufort-fokú szelet jelez. Körülbelül milyen erős ez a szél?",
		media: {
			visual: "beaufort-scale",
			props: {
				value: 6,
			},
		},
		options: [
			{
				id: "a",
				text: "22-27 csomó",
				correct: true,
			},
			{
				id: "b",
				text: "7-10 csomó",
				correct: false,
			},
			{
				id: "c",
				text: "34-40 csomó",
				correct: false,
			},
			{
				id: "d",
				text: "6 csomó",
				correct: false,
			},
		],
		explanation:
			"A 6-os fok erős szél, 22-27 csomó. Minden Beaufort-fok egy csomóban megadott sebességtartományt fed.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-034",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Mi a maradék hullámzás?",
		options: [
			{
				id: "a",
				text: "A hullámok, amelyek a szél elállta után megmaradnak, vagy távoli viharból előre megérkeznek",
				correct: true,
			},
			{
				id: "b",
				text: "A hullámok, amelyeket az éppen ott fújó szél kelt",
				correct: false,
			},
			{
				id: "c",
				text: "Teljesen nyugodt, hullámmentes tenger",
				correct: false,
			},
			{
				id: "d",
				text: "Olyan tenger, ahol nincs áramlás",
				correct: false,
			},
		],
		explanation:
			"A szélhullámzást a helyben fújó szél kelti. A maradék hullámzás szél nélkül is megmaradó, hosszú, lekerekített hullámokból áll. A vihar után maradhat vissza, vagy előre jelezheti.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-035",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Mi a hullámmagasság?",
		options: [
			{
				id: "a",
				text: "A hullámvölgy alja és a hullámhegy teteje közötti függőleges távolság",
				correct: true,
			},
			{
				id: "b",
				text: "Két hullámhegy vízszintes távolsága",
				correct: false,
			},
			{
				id: "c",
				text: "Két hullámhegy áthaladása között eltelt idő ugyanazon a ponton",
				correct: false,
			},
			{
				id: "d",
				text: "A tenger mélysége a hullám alatt",
				correct: false,
			},
		],
		explanation:
			"A magasság a hullámvölgy és a hullámhegy függőleges távolsága, a hullámhossz két hullámhegy vízszintes távolsága, a periódus két hullámhegy ugyanazon a ponton való áthaladása között eltelt idő.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-036",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Milyen az árapály az Adrián?",
		options: [
			{
				id: "a",
				text: "Kicsi, a szintkülönbség legfeljebb nagyjából egy méter",
				correct: true,
			},
			{
				id: "b",
				text: "Nagyon nagy, akár 12 méter is lehet",
				correct: false,
			},
			{
				id: "c",
				text: "Az Adrián nincs árapály",
				correct: false,
			},
			{
				id: "d",
				text: "Hetente egy dagály van",
				correct: false,
			},
		],
		explanation:
			"Az Adrián a legmagasabb és a legalacsonyabb vízszint közötti különbség kicsi, északon nagyobb, mint délen. A vízszintet a légnyomás és a szél, különösen a jugo is befolyásolja.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-037",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Hogyan halad az Adria fő tengeráramlása?",
		options: [
			{
				id: "a",
				text: "A keleti (albán és horvát) part mellett északnyugat felé halad be, és az olasz part mellett távozik",
				correct: true,
			},
			{
				id: "b",
				text: "Az olasz part mentén jön be, és a horvát part mentén távozik",
				correct: false,
			},
			{
				id: "c",
				text: "Csak északról délre, a tenger közepén halad",
				correct: false,
			},
			{
				id: "d",
				text: "Az Adrián nincs állandó áramlás",
				correct: false,
			},
		],
		explanation:
			"Az áramlás az Otrantói-szoroson lép be, a keleti part mentén északnyugatra halad, majd az olasz part mentén tér vissza. Az óramutató járásával ellentétesen kering.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-038",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Ki készíti az adriai tengeri időjárás-előrejelzést?",
		options: [
			{
				id: "a",
				text: "A horvát állami hidrometeorológiai szolgálat (Državni hidrometeorološki zavod) spliti tengeri meteorológiai központja",
				correct: true,
			},
			{
				id: "b",
				text: "Minden kikötőkapitányság külön",
				correct: false,
			},
			{
				id: "c",
				text: "Horvát Hajónyilvántartás (Hrvatski registar brodova)",
				correct: false,
			},
			{
				id: "d",
				text: "Az idegenforgalmi minisztérium",
				correct: false,
			},
		],
		explanation:
			"A tengeri előrejelzést a DHMZ spliti tengeri meteorológiai központja készíti. A kikötőkapitányságok közzéteszik, a parti rádióállomások sugározzák.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-039",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Hogyan tájékozódsz az időjárás-előrejelzésről hajózás közben?",
		options: [
			{
				id: "a",
				text: "Parti VHF-rádióállomásokon, a közzétett időpontokban, horvátul és angolul",
				correct: true,
			},
			{
				id: "b",
				text: "Csak személyesen, a kikötőkapitányságon",
				correct: false,
			},
			{
				id: "c",
				text: "Az előrejelzést hetente egyszer sugározzák",
				correct: false,
			},
			{
				id: "d",
				text: "A VHF 16-os csatornáján folyamatosan",
				correct: false,
			},
		],
		explanation:
			"A parti rádióállomások (Rijeka, Split, Dubrovnik) a közzétett időpontokban a saját VHF-csatornájukon sugározzák az előrejelzést. A középső Adriára szóló felvétel a 67-es csatornán folyamatosan ismétlődik (a régebbi kézikönyvek nagyjából tízperces időközt adnak meg). A 16-os csatorna a hívások és a vészjelzések csatornája, ezért a hosszabb üzeneteket máshol adják.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-040",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "true-false",
		prompt:
			"Kihajózás előtt az időjárás-előrejelzést a kikötőkapitányság hirdetőtábláján is elolvashatod.",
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
			"A kikötőkapitányságok és kirendeltségeik a tengeri előrejelzést a hirdetőtáblán teszik közzé. Ma ugyanez az előrejelzés a meteo.hr oldalon is elérhető.",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
