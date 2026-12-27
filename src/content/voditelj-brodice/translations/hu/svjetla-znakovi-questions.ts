import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "svjetla-znakovi-001",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "A látóhatár mekkora szakaszát világítja meg az árbócfény?",
		options: [
			{
				id: "a",
				text: "112,5 fok",
				correct: false,
			},
			{
				id: "b",
				text: "135 fok",
				correct: false,
			},
			{
				id: "c",
				text: "225 fok",
				correct: true,
			},
			{
				id: "d",
				text: "360 fok",
				correct: false,
			},
		],
		explanation:
			"A fehér árbócfény 225 fokban világít: előre, az orr irányában és mindkét oldalon 22,5 fokkal a keresztirány mögé. A két oldalfény együtt ugyanekkora szöget fed.",
		ruleRef: "COLREG, 21. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-002",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Milyen színű a vízi jármű jobb oldalfénye?",
		options: [
			{
				id: "a",
				text: "Zöld",
				correct: true,
			},
			{
				id: "b",
				text: "Piros",
				correct: false,
			},
			{
				id: "c",
				text: "Fehér",
				correct: false,
			},
			{
				id: "d",
				text: "Sárga",
				correct: false,
			},
		],
		explanation:
			"Jobbra zöld, balra piros. Mindegyik oldalfény 112,5 fokban világít az orrtól kissé a keresztirány mögé.",
		ruleRef: "COLREG, 21. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-003",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "A látóhatár mekkora szakaszát világítja meg a farfény?",
		options: [
			{
				id: "a",
				text: "112,5 fok",
				correct: false,
			},
			{
				id: "b",
				text: "135 fok",
				correct: true,
			},
			{
				id: "c",
				text: "180 fok",
				correct: false,
			},
			{
				id: "d",
				text: "225 fok",
				correct: false,
			},
		],
		explanation:
			"A fehér farfény 135 fokban világít hátrafelé. Az árbócfénnyel (225 fok) együtt teljes, 360 fokos kört fed le.",
		ruleRef: "COLREG, 21. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-004",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "true-false",
		prompt: "A navigációs fényeket csak éjjel kell felkapcsolni, nappal soha.",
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
			"Napnyugtától napkeltéig, valamint nappal is fel kell kapcsolni a fényeket, ha korlátozott a látótávolság, például ködben vagy heves esőben.",
		ruleRef: "COLREG, 20. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-005",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt: "Milyen a vontatófény?",
		options: [
			{
				id: "a",
				text: "Sárga, 135 fokban világít, a farfény fölött van",
				correct: true,
			},
			{
				id: "b",
				text: "Fehér, 225 fokban világít, az árbócon van",
				correct: false,
			},
			{
				id: "c",
				text: "Körben látható sárga fény az árbóc csúcsán",
				correct: false,
			},
			{
				id: "d",
				text: "Piros, 135 fokban világít, a farfény alatt van",
				correct: false,
			},
		],
		explanation:
			"A vontatófény a farfénnyel azonos szögben világít, de sárga és közvetlenül fölötte van. Így hátulról rögtön látszik, hogy a jármű vontat valamit.",
		ruleRef: "COLREG, 21. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-006",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Éjjel egymás mellett piros és zöld fényt látsz magad előtt, fölöttük fehéret. Mit jelent ez?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "bow",
			},
		},
		options: [
			{
				id: "a",
				text: "A jármű egyenesen feléd tart",
				correct: true,
			},
			{
				id: "b",
				text: "A jármű farát látod, távolodik tőled",
				correct: false,
			},
			{
				id: "c",
				text: "A jármű horgonyon áll",
				correct: false,
			},
			{
				id: "d",
				text: "A jármű oldalról, balról jobbra halad el",
				correct: false,
			},
		],
		explanation:
			"Mindkét oldalfényt egyszerre csak a hajóorr felől láthatod. A fölöttük lévő fehér egy gépi meghajtású vízi jármű árbócfénye, így a jármű veled szemben jön.",
		ruleRef: "COLREG, 14. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-007",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "common",
		type: "single",
		prompt:
			"Magad előtt csak zöld fényt látsz, fölötte fehér árbócfénnyel. Hogyan mozog a vízi jármű?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "starboard",
			},
		},
		options: [
			{
				id: "a",
				text: "Egyenesen feléd tart",
				correct: false,
			},
			{
				id: "b",
				text: "A jobb oldalát látod, balról jobbra halad",
				correct: true,
			},
			{
				id: "c",
				text: "A bal oldalát látod, jobbról balra halad",
				correct: false,
			},
			{
				id: "d",
				text: "Távolodik tőled, a fara feléd néz",
				correct: false,
			},
		],
		explanation:
			"A zöld fény a jobb oldalon van, tehát a jármű jobb oldalát látod. Ha a jobb oldalát látod, az orra jobbra mutat felőled nézve, tehát balról jobbra halad.",
		ruleRef: "COLREG, 21. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-008",
		area: "svjetla-znakovi",
		lesson: "vrste-i-sektori-svjetala",
		level: "B",
		type: "single",
		prompt:
			"Mekkora az árbócfény előírt legkisebb hatótávolsága egy legalább 50 m hosszú hajón?",
		options: [
			{
				id: "a",
				text: "2 tengeri mérföld",
				correct: false,
			},
			{
				id: "b",
				text: "3 tengeri mérföld",
				correct: false,
			},
			{
				id: "c",
				text: "6 tengeri mérföld",
				correct: true,
			},
			{
				id: "d",
				text: "12 tengeri mérföld",
				correct: false,
			},
		],
		explanation:
			"Egy legalább 50 m hosszú hajó árbócfénye 6 mérföldről, oldalfényei, farfénye és körfényei 3 mérföldről kell hogy látsszanak. A kisebb járművek előírt hatótávolsága rövidebb.",
		ruleRef: "COLREG, 22. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-009",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Milyen egyszerűsített fényjelzést használhat egy 7 m-nél rövidebb, legfeljebb 7 csomós végsebességű motoros kishajó?",
		options: [
			{
				id: "a",
				text: "Körben látható fehér fény, és ha lehetséges, oldalfények",
				correct: true,
			},
			{
				id: "b",
				text: "Árbócfény, oldalfények és farfény",
				correct: false,
			},
			{
				id: "c",
				text: "Csak oldalfények",
				correct: false,
			},
			{
				id: "d",
				text: "Semmilyen fény nem kötelező",
				correct: false,
			},
		],
		explanation:
			"A 7 m-nél rövidebb, legfeljebb 7 csomós végsebességű motoros kishajó mutathat körben látható fehér fényt. Ha lehetséges, oldalfényeket is kell mutatnia.",
		ruleRef: "NN 52/2025, 26. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-010",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Egy 10 m hosszú motoros kishajó éjjel halad. Milyen fényt mutathat az árbócfény és a farfény helyett?",
		options: [
			{
				id: "a",
				text: "Egy körben látható fehér fényt, az oldalfények mellett",
				correct: true,
			},
			{
				id: "b",
				text: "Két körben látható fehér fényt egymás fölött",
				correct: false,
			},
			{
				id: "c",
				text: "Csak a piros és zöld oldalfényt",
				correct: false,
			},
			{
				id: "d",
				text: "Körben látható sárga fényt",
				correct: false,
			},
		],
		explanation:
			"A 12 m-nél rövidebb gépi meghajtású vízi jármű árbócfényét és farfényét egy körben látható fehér fény helyettesítheti. Az oldalfényeknek továbbra is világítaniuk kell.",
		ruleRef: "NN 52/2025, 26. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-011",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Legalább milyen fényeket kell mutatnia egy 30 m hosszú géphajónak menetben?",
		options: [
			{
				id: "a",
				text: "Árbócfény, oldalfények és farfény",
				correct: true,
			},
			{
				id: "b",
				text: "Két árbócfényt, oldalfényeket és farfényt",
				correct: false,
			},
			{
				id: "c",
				text: "Csak körben látható fehér fényt",
				correct: false,
			},
			{
				id: "d",
				text: "Oldalfényeket és sárga vontatófényt",
				correct: false,
			},
		],
		explanation:
			"Egy 30 m hosszú géphajónak egy árbócfényt, mindkét oldalfényt és egy farfényt kell mutatnia. Második árbócfény is használható.",
		ruleRef: "NN 52/2025, 26. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-012",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt:
			"A legalább 50 m hosszú hajó két árbócfényt visel. Hogyan helyezkednek el?",
		options: [
			{
				id: "a",
				text: "Az első alacsonyabban, a hátsó magasabban",
				correct: true,
			},
			{
				id: "b",
				text: "Az első magasabban, a hátsó alacsonyabban",
				correct: false,
			},
			{
				id: "c",
				text: "A kettő ugyanolyan magasan, egymás mellett",
				correct: false,
			},
			{
				id: "d",
				text: "Az egyik az orrnál, a másik a farban, a fedélzet alatt",
				correct: false,
			},
		],
		explanation:
			"A hátsó árbócfény magasabban van az elsőnél. Ha a két fényt pontosan egymás fölött látod, a hajó egyenesen feléd tart. Ha szétválnak, látod, merre fordul.",
		ruleRef: "NN 52/2025, 26. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-013",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "single",
		prompt: "A vízi járművet pontosan hátulról nézed. Melyik fényét látod?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "stern",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Csak a fehér farfényt",
				correct: true,
			},
			{
				id: "b",
				text: "A farfényt és mindkét oldalfényt",
				correct: false,
			},
			{
				id: "c",
				text: "Az árbócfényt és a farfényt",
				correct: false,
			},
			{
				id: "d",
				text: "A piros és zöld fényt",
				correct: false,
			},
		],
		explanation:
			"Az oldalfények és az árbócfény nem világítanak hátrafelé. Hátulról csak a farfény látszik. Ha a jármű vontat, a fölötte lévő sárga fényt is látod.",
		ruleRef: "COLREG, 21. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-014",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "true-false",
		prompt:
			"A 7 m-nél rövidebb kishajó, amely 20 csomóval is képes haladni, éjjel mutathat csak egy körben látható fehér fényt.",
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
			"A 7 m-nél rövidebb, legfeljebb 7 csomós végsebességű motoros kishajó mutathat körben látható fehér fényt. Ha lehetséges, oldalfényeket is kell mutatnia. A 20 csomóra képes kishajónak oldalfényeket is kell mutatnia.",
		ruleRef: "NN 52/2025, 26. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-015",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "common",
		type: "multi",
		prompt:
			"Egy 80 m hosszú motoros hajó egyenesen feléd tart. Melyik fényeit látod? (Jelölj meg minden helyes választ.)",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-over-50m",
				view: "bow",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Két fehér árbócfényt, pontosan egymás fölött",
				correct: true,
			},
			{
				id: "b",
				text: "A piros oldalfényt",
				correct: true,
			},
			{
				id: "c",
				text: "A zöld oldalfényt",
				correct: true,
			},
			{
				id: "d",
				text: "A fehér farfényt",
				correct: false,
			},
		],
		explanation:
			"Elölről mindkét árbócfényt látod egymás fölött és mindkét oldalfényt. A farfény csak hátrafelé világít.",
		ruleRef: "COLREG, 21. és 23. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-016",
		area: "svjetla-znakovi",
		lesson: "svjetla-motornih-plovila",
		level: "B",
		type: "single",
		prompt:
			"Milyen kiegészítő fényt mutat a légpárnás jármű, ha vízkiszorítás nélkül halad?",
		options: [
			{
				id: "a",
				text: "Körben látható, villogó sárga fényt",
				correct: true,
			},
			{
				id: "b",
				text: "Körben látható, villogó kék fényt",
				correct: false,
			},
			{
				id: "c",
				text: "Két körben látható piros fényt",
				correct: false,
			},
			{
				id: "d",
				text: "Körben látható zöld fényt az orrnál",
				correct: false,
			},
		],
		explanation:
			"A légpárnás jármű a gépi meghajtású vízi jármű szokásos fényein kívül körben látható, villogó sárga fényt mutat. A 23(b) szabály írja elő, ha a jármű vízkiszorítás nélkül halad.",
		ruleRef: "COLREG, 23. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-017",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Egy 12 m hosszú vitorlás éjszaka csak vitorlával halad. Milyen fényeket mutat?",
		options: [
			{
				id: "a",
				text: "Oldalfényeket és farfényt, vagy helyettük háromszínű lámpát az árbóc csúcsán",
				correct: true,
			},
			{
				id: "b",
				text: "Árbócfény, oldalfények és farfény",
				correct: false,
			},
			{
				id: "c",
				text: "Csak körben látható fehér fényt",
				correct: false,
			},
			{
				id: "d",
				text: "Körben látható piros fényt a fehér fölött",
				correct: false,
			},
		],
		explanation:
			"A vitorlával haladó vitorlásnak nincs fehér árbócfénye. A 20 m-nél rövidebb vitorlás az oldalfényeket és a farfényt az árbóc csúcsán lévő háromszínű lámpával helyettesítheti.",
		ruleRef: "COLREG, 25. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-018",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Milyen hosszúsághatár alatt használhat a vitorlás háromszínű lámpát az árbóc csúcsán?",
		options: [
			{
				id: "a",
				text: "7 m-nél rövidebb",
				correct: false,
			},
			{
				id: "b",
				text: "12 m-nél rövidebb",
				correct: false,
			},
			{
				id: "c",
				text: "20 m-nél rövidebb",
				correct: true,
			},
			{
				id: "d",
				text: "50 m-nél rövidebb",
				correct: false,
			},
		],
		explanation:
			"Háromszínű lámpát a 20 m-nél rövidebb vitorlások használhatnak. Amíg világít, a külön oldalfények és a farfény legyenek lekapcsolva.",
		ruleRef: "COLREG, 25. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-019",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "true-false",
		prompt:
			"Ha a vitorlást a motor hajtja, felhúzott vitorlákkal is gépi meghajtású vízi járműnek számít.",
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
			"Amint a motor hajtja a járművet, gépi meghajtásúnak számít, függetlenül a vitorláktól. Éjjel a gépi meghajtású jármű fényeit, nappal lefelé mutató kúpot visel.",
		ruleRef: "COLREG, 3. és 25. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-020",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Mi kell egy 4 m hosszú evezős csónakra éjjel, ha nem mutatja a vitorlás fényeit?",
		options: [
			{
				id: "a",
				text: "Készenlétben tartott fehér lámpa, amelyet időben felkapcsolhat",
				correct: true,
			},
			{
				id: "b",
				text: "Háromszínű lámpa az árbóc csúcsán",
				correct: false,
			},
			{
				id: "c",
				text: "Két körben látható piros fényt",
				correct: false,
			},
			{
				id: "d",
				text: "Semmi, az evezős csónakokra nem vonatkoznak a szabályok",
				correct: false,
			},
		],
		explanation:
			"Az evezős csónak viselheti a vitorlások fényeit. Ha nincsenek ilyen fényei, legyen készenlétben fehér lámpa. Kapcsold fel időben az összeütközés elkerülésére.",
		ruleRef: "COLREG, 25. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-021",
		area: "svjetla-znakovi",
		lesson: "svjetla-jedrilica-i-vesla",
		level: "common",
		type: "single",
		prompt:
			"Egy vitorláson piros és zöld oldalfényt látsz, az árbóc elülső oldalán pedig fehér fényt. Mit jelent?",
		options: [
			{
				id: "a",
				text: "A vitorlás motorral halad, és gépi meghajtású vízi járműnek számít",
				correct: true,
			},
			{
				id: "b",
				text: "A vitorlás horgonyon áll",
				correct: false,
			},
			{
				id: "c",
				text: "A vitorlás csak vitorlával halad",
				correct: false,
			},
			{
				id: "d",
				text: "A vitorlás manőverezésre képtelen",
				correct: false,
			},
		],
		explanation:
			"Fehér árbócfényt csak gépi meghajtású vízi jármű visel. Ha egy vitorlás bekapcsolja, akkor motorral halad és a gépi meghajtású jármű szabályai szerint közlekedik.",
		ruleRef: "COLREG, 23. és 25. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-022",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Milyen fényt mutat egy 20 m hosszú horgonyzó kishajó?",
		options: [
			{
				id: "a",
				text: "Egy körben látható fehér fényt az orrnál",
				correct: true,
			},
			{
				id: "b",
				text: "Oldalfényeket és farfényt",
				correct: false,
			},
			{
				id: "c",
				text: "Két körben látható piros fényt",
				correct: false,
			},
			{
				id: "d",
				text: "Az árbócfényt és a farfényt",
				correct: false,
			},
		],
		explanation:
			"Az 50 m-nél rövidebb horgonyzó jármű a legjobban látható helyen egy körben látható fehér fényt mutat. Az oldalfényeit lekapcsolja, mert nincs menetben.",
		ruleRef: "COLREG, 30. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-023",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Két körben látható piros fényt látsz egymás fölött. Mit jelez a vízi jármű?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "not-under-command",
				view: "beam",
			},
		},
		options: [
			{
				id: "a",
				text: "Manőverezésre képtelen",
				correct: true,
			},
			{
				id: "b",
				text: "Merülése miatt korlátozott",
				correct: false,
			},
			{
				id: "c",
				text: "Halászik",
				correct: false,
			},
			{
				id: "d",
				text: "Szolgálatban lévő révkalauzhajó",
				correct: false,
			},
		],
		explanation:
			"A két körben látható piros fény azt jelzi, hogy a vízi jármű nem tud kitérni, például a kormány vagy a motor hibája miatt. Térj ki előle.",
		ruleRef: "COLREG, 27. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-024",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Mit jelent három egymás fölötti körfény: piros, fehér, piros?",
		options: [
			{
				id: "a",
				text: "Manőverezésében korlátozott vízi járművet",
				correct: true,
			},
			{
				id: "b",
				text: "Aknamentesítő vízi járművet",
				correct: false,
			},
			{
				id: "c",
				text: "Zátonyra futott vízi járművet",
				correct: false,
			},
			{
				id: "d",
				text: "Hosszú vontatmányt húzó vontatót",
				correct: false,
			},
		],
		explanation:
			"Piros, fehér, piros körfényt a munkája miatt nehezen forduló jármű mutat. Ilyen például a kotróhajó, a kábelfektető hajó vagy a menet közben másik hajót ellátó hajó.",
		ruleRef: "COLREG, 27. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-025",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Mit mutat a vonóhálóval halászó jármű?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "trawler",
				view: "beam",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Körben látható zöld fényt a körben látható fehér fölött",
				correct: true,
			},
			{
				id: "b",
				text: "Körben látható piros fényt a körben látható fehér fölött",
				correct: false,
			},
			{
				id: "c",
				text: "Körben látható fehér fényt a körben látható piros fölött",
				correct: false,
			},
			{
				id: "d",
				text: "Két körben látható zöld fényt",
				correct: false,
			},
		],
		explanation:
			"A vonóhálós halászhajó a fehér fölött zöld fényt mutat. Amikor a vízhez képest halad, az oldalfényeket és a farfényt is felkapcsolja.",
		ruleRef: "NN 52/25, 29. cikk, 2. bekezdés (COLREG, 26. szabály)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-026",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Körben látható piros fényt látsz körben látható fehér fölött. Milyen vízi jármű ez?",
		options: [
			{
				id: "a",
				text: "Éppen halászó hajó, amely nem használ vonóhálót",
				correct: true,
			},
			{
				id: "b",
				text: "Szolgálatban lévő révkalauzhajó",
				correct: false,
			},
			{
				id: "c",
				text: "Vonóhálós halászhajó",
				correct: false,
			},
			{
				id: "d",
				text: "50 m-nél hosszabb horgonyzó hajó",
				correct: false,
			},
		],
		explanation:
			"A fehér fölött piros fényt az éppen más módszerrel, például állóhálóval vagy horogsorral halászó vízi jármű mutatja. A révkalauzhajó fordított sorrendben, a piros fölött mutat fehéret.",
		ruleRef: "NN 52/25, 29. cikk, 3. bekezdés (COLREG, 26. szabály)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-027",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Milyen fényeket visel a szolgálatban lévő révkalauzhajó?",
		options: [
			{
				id: "a",
				text: "Körben látható fehér fényt a körben látható piros fölött",
				correct: true,
			},
			{
				id: "b",
				text: "Körben látható piros fényt a körben látható fehér fölött",
				correct: false,
			},
			{
				id: "c",
				text: "Körben látható zöld fényt a körben látható fehér fölött",
				correct: false,
			},
			{
				id: "d",
				text: "Három körben látható fehér fényt egymás fölött",
				correct: false,
			},
		],
		explanation:
			"A révkalauzhajó fénye felül fehér, alul piros. Menetben az oldalfényeket és a farfényt is mutatja, horgonyon a horgonyfényt is.",
		ruleRef: "COLREG, 29. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-028",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Mit jelez három, egymás fölötti, körben látható piros fény?",
		options: [
			{
				id: "a",
				text: "Merülése miatt korlátozott vízi járművet",
				correct: true,
			},
			{
				id: "b",
				text: "Zátonyra futott vízi járművet",
				correct: false,
			},
			{
				id: "c",
				text: "Manőverezésre képtelen vízi járművet",
				correct: false,
			},
			{
				id: "d",
				text: "Aknamentesítő vízi járművet",
				correct: false,
			},
		],
		explanation:
			"Három piros fényt olyan nagy hajó mutat, amelynek a merülése miatt szűk hajózóutat kell követnie. Ne akadályozd az áthaladását.",
		ruleRef: "COLREG, 28. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-029",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"Egy vontató 200 m-nél hosszabb vontatmányt húz. Hány árbócfénye van egymás fölött?",
		options: [
			{
				id: "a",
				text: "Egy",
				correct: false,
			},
			{
				id: "b",
				text: "Kettő",
				correct: false,
			},
			{
				id: "c",
				text: "Három",
				correct: true,
			},
			{
				id: "d",
				text: "Négy",
				correct: false,
			},
		],
		explanation:
			"A vontató két árbócfényt mutat egymás fölött, illetve hármat, ha a vontatmány 200 m-nél hosszabb. A hosszt a vontató farától az utolsó vontatott tárgy faráig mérik. Ezenkívül oldalfényeket, farfényt és sárga vontatófényt mutat.",
		ruleRef: "COLREG, 24. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-030",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt: "Milyen fényeket mutat egy 40 m hosszú, zátonyra futott hajó?",
		options: [
			{
				id: "a",
				text: "A horgonyzó hajó körben látható fehér fényét és két egymás fölötti, körben látható piros fényt",
				correct: true,
			},
			{
				id: "b",
				text: "Csak két egymás fölötti, körben látható piros fényt",
				correct: false,
			},
			{
				id: "c",
				text: "Három egymás fölötti, körben látható piros fényt",
				correct: false,
			},
			{
				id: "d",
				text: "Oldalfényeket, farfényt és két körben látható piros fényt",
				correct: false,
			},
		],
		explanation:
			"A zátonyra futott hajó nem halad és nem tud kitérni. Megmutatja a horgonyzó hajó fényét és mellette a két körben látható piros fényt, mint a manőverezésre képtelen jármű. A 12 m-nél rövidebb, zátonyra futott hajónak nem kell mutatnia a két kiegészítő piros körfényt vagy a három gömböt.",
		ruleRef: "NN 52/2025, 33. cikk",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-031",
		area: "svjetla-znakovi",
		lesson: "svjetla-posebnih-plovila",
		level: "common",
		type: "single",
		prompt:
			"A hajó három körben látható zöld fényt mutat (egyet az árbóc csúcsán és kettőt oldalt). Milyen közel mehetsz hozzá?",
		options: [
			{
				id: "a",
				text: "Legalább 1000 m-re maradj",
				correct: true,
			},
			{
				id: "b",
				text: "Legalább 100 m-re maradj",
				correct: false,
			},
			{
				id: "c",
				text: "Legalább 50 m-re maradj",
				correct: false,
			},
			{
				id: "d",
				text: "Az oldaláig mehetsz, ha VHF-en megkérdezed",
				correct: false,
			},
		],
		explanation:
			"A három zöld fényt az aknamentesítő hajó mutatja. Veszélyes 1000 m-nél közelebb menni hozzá.",
		ruleRef: "COLREG, 27. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-032",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Nappal egy hajót látsz, az orr közelében egy fekete gömbbel. Mit jelent ez?",
		media: {
			visual: "day-shapes",
			props: {
				state: "anchored",
			},
		},
		options: [
			{
				id: "a",
				text: "A hajó horgonyon áll",
				correct: true,
			},
			{
				id: "b",
				text: "A hajó zátonyra futott",
				correct: false,
			},
			{
				id: "c",
				text: "A hajó manőverezésre képtelen",
				correct: false,
			},
			{
				id: "d",
				text: "A hajó halászik",
				correct: false,
			},
		],
		explanation:
			"Nappal az egy gömb ugyanazt jelenti, mint éjjel a horgonyzó hajó körben látható fehér fénye.",
		ruleRef: "COLREG, 30. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-033",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Mit jelent három fekete gömb egymás fölött?",
		media: {
			visual: "day-shapes",
			props: {
				state: "aground",
			},
		},
		options: [
			{
				id: "a",
				text: "A hajó zátonyra futott",
				correct: true,
			},
			{
				id: "b",
				text: "A hajó horgonyon áll",
				correct: false,
			},
			{
				id: "c",
				text: "A hajó merülése miatt korlátozott",
				correct: false,
			},
			{
				id: "d",
				text: "A hajó manőverezésre képtelen",
				correct: false,
			},
		],
		explanation:
			"Egy gömb horgonyzást, két gömb manőverezésre képtelen járművet, három egymás fölötti gömb zátonyra futást jelent. A 12 m-nél rövidebb, zátonyra futott hajónak nem kell mutatnia a két kiegészítő piros körfényt vagy a három gömböt.",
		ruleRef: "NN 52/2025, 33. cikk",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-034",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Milyen nappali jelet visel a vitorlás, ha vitorlával és motorral is halad?",
		media: {
			visual: "day-shapes",
			props: {
				state: "motor-sailing",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Lefelé mutató fekete kúpot",
				correct: true,
			},
			{
				id: "b",
				text: "Felfelé mutató fekete kúpot",
				correct: false,
			},
			{
				id: "c",
				text: "Fekete gömböt",
				correct: false,
			},
			{
				id: "d",
				text: "Fekete hengert",
				correct: false,
			},
		],
		explanation:
			"A lefelé mutató kúp motorral haladó vitorlást jelöl. A gépi meghajtású vízi jármű szabályai vonatkoznak rá.",
		ruleRef: "COLREG, 25. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-035",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Mit jelent az egymás fölötti két fekete kúp, csúcsukkal összeillesztve?",
		options: [
			{
				id: "a",
				text: "A jármű éppen halászik",
				correct: true,
			},
			{
				id: "b",
				text: "A jármű 200 m-nél hosszabb vontatmányt húz",
				correct: false,
			},
			{
				id: "c",
				text: "A jármű merülése miatt korlátozott",
				correct: false,
			},
			{
				id: "d",
				text: "A jármű horgonyon áll",
				correct: false,
			},
		],
		explanation:
			"A csúcsukkal összeillesztett, homokóra formájú kúpok halászatot jelölnek.",
		ruleRef: "NN 52/25, 29. cikk, 2. és 3. bekezdés (COLREG, 26. szabály)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-036",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt: "Milyen nappali jelet mutat a merülése miatt korlátozott hajó?",
		options: [
			{
				id: "a",
				text: "Fekete hengert",
				correct: true,
			},
			{
				id: "b",
				text: "Három fekete gömböt",
				correct: false,
			},
			{
				id: "c",
				text: "Egy gömböt, egy kettős kúpot és egy gömböt",
				correct: false,
			},
			{
				id: "d",
				text: "Felfelé mutató kúpot",
				correct: false,
			},
		],
		explanation:
			"A henger nappal a merülése miatt korlátozott hajó három piros fényének felel meg.",
		ruleRef: "COLREG, 28. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-037",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "single",
		prompt:
			"Mit jelent egymás fölött a gömb, a talpukkal összeillesztett kettős kúp és a gömb?",
		media: {
			visual: "day-shapes",
			props: {
				state: "restricted-manoeuvrability",
			},
		},
		options: [
			{
				id: "a",
				text: "Manőverezésében korlátozott vízi járművet",
				correct: true,
			},
			{
				id: "b",
				text: "Zátonyra futott vízi járművet",
				correct: false,
			},
			{
				id: "c",
				text: "Aknamentesítő vízi járművet",
				correct: false,
			},
			{
				id: "d",
				text: "Vontatott tárgyat",
				correct: false,
			},
		],
		explanation:
			"A gömb, rombusz, gömb elrendezés a piros, fehér, piros éjszakai fényeknek felel meg. A gömb piros, a rombusz fehér fényt jelöl.",
		ruleRef: "COLREG, 27. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-038",
		area: "svjetla-znakovi",
		lesson: "dnevni-znakovi",
		level: "common",
		type: "true-false",
		prompt:
			"A nappali jelek feketék, és a legjobban látható helyen viselik őket.",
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
			"Minden nappali jel (gömb, kúp, henger, kettős kúp) fekete. Fekete színben látszanak nappal a legjobban az ég és a tenger előtt.",
		ruleRef: "COLREG, I. melléklet",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-039",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Egy általad látott vízi jármű egy rövid hangjelzést ad. Mit jelez?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "short",
			},
		},
		options: [
			{
				id: "a",
				text: "Jobbra változtatom az útirányomat",
				correct: true,
			},
			{
				id: "b",
				text: "Balra változtatom az útirányomat",
				correct: false,
			},
			{
				id: "c",
				text: "Hátramenetben járatom a hajtást",
				correct: false,
			},
			{
				id: "d",
				text: "Nem értem a szándékodat",
				correct: false,
			},
		],
		explanation:
			"Egy rövid jobbra, két rövid balra, három rövid hátramenetet jelent.",
		ruleRef: "COLREG, 34. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-040",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Mit jelent három rövid hangjelzés?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "short-short-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Hátramenetben járatom a hajtást",
				correct: true,
			},
			{
				id: "b",
				text: "Balra változtatom az útirányomat",
				correct: false,
			},
			{
				id: "c",
				text: "Egy helyben állok",
				correct: false,
			},
			{
				id: "d",
				text: "Segítséget kérek",
				correct: false,
			},
		],
		explanation:
			"Három rövid jelzés azt jelenti, hogy a jármű hátramenetben járatja a hajtását, vagyis lassít vagy hátrafelé halad.",
		ruleRef: "COLREG, 34. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-041",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Mit jelent öt vagy több rövid, gyors hangjelzés?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "five-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Nem értem a szándékodat, vagy kétlem, hogy eleget teszel az összeütközés elkerülésére",
				correct: true,
			},
			{
				id: "b",
				text: "Beleegyezem, hogy megelőzz",
				correct: false,
			},
			{
				id: "c",
				text: "Horgonyon állok",
				correct: false,
			},
			{
				id: "d",
				text: "Balra változtatom az útirányomat",
				correct: false,
			},
		],
		explanation:
			"Az öt rövid jelzés kétséget és figyelmeztetést fejez ki. Akkor adja a jármű, ha nem érti a másik szándékát, vagy úgy látja, hogy nem tér ki eléggé.",
		ruleRef: "COLREG, 34. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-042",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Szűk csatornában a mögötted lévő jármű két hosszú és két rövid jelzést ad. Mit kér?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "long-long-short-short",
			},
		},
		options: [
			{
				id: "a",
				text: "A bal oldaladon szeretne megelőzni",
				correct: true,
			},
			{
				id: "b",
				text: "A jobb oldaladon szeretne megelőzni",
				correct: false,
			},
			{
				id: "c",
				text: "Beleegyezik, hogy megelőzd",
				correct: false,
			},
			{
				id: "d",
				text: "Meghibásodott, és segítségre szorul",
				correct: false,
			},
		],
		explanation:
			"Két hosszú és egy rövid jelzés a jobb oldali, két hosszú és két rövid a bal oldali előzés szándékát jelzi. A rövid jelzések száma megfelel a fordulás jelzéseinek: egy jobbra, kettő balra.",
		ruleRef: "COLREG, 34. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-043",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"Hogyan jelzi az elöl haladó vízi jármű, hogy beleegyezik az előzésbe a szűk csatornában?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "long-short-long-short",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Hosszú, rövid, hosszú, rövid",
				correct: true,
			},
			{
				id: "b",
				text: "Egy hosszú",
				correct: false,
			},
			{
				id: "c",
				text: "Öt rövid",
				correct: false,
			},
			{
				id: "d",
				text: "Két rövid",
				correct: false,
			},
		],
		explanation:
			"A beleegyezés jele hosszú, rövid, hosszú, rövid. Ha nincs válasz, vagy öt rövid a válasz, ne előzz.",
		ruleRef: "COLREG, 34. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-044",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt: "Körülbelül meddig tart a hosszú hangjelzés?",
		options: [
			{
				id: "a",
				text: "1 másodperc",
				correct: false,
			},
			{
				id: "b",
				text: "2-3 másodperc",
				correct: false,
			},
			{
				id: "c",
				text: "4-6 másodperc",
				correct: true,
			},
			{
				id: "d",
				text: "10 másodperc",
				correct: false,
			},
		],
		explanation:
			"A rövid jelzés kb. 1 másodpercig, a hosszú 4-6 másodpercig tart.",
		ruleRef: "COLREG, 32. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-045",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-manevru",
		level: "common",
		type: "single",
		prompt:
			"A csatorna kanyarjához vagy földnyelvhez közelítesz, amely mögé nem látsz. Milyen jelzést adsz?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "long",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Egy hosszút, a túloldali jármű is egy hosszúval válaszol",
				correct: true,
			},
			{
				id: "b",
				text: "Öt rövid",
				correct: false,
			},
			{
				id: "c",
				text: "Egy rövidet",
				correct: false,
			},
			{
				id: "d",
				text: "Semmilyet, csak akkor jelzünk, ha a járművek látják egymást",
				correct: false,
			},
		],
		explanation:
			"Az egy hosszú jelzés figyelmezteti a kanyar mögött lévő járműveket, hogy közeledsz. Aki a másik oldalon hallja, szintén egy hosszúval válaszol.",
		ruleRef: "COLREG, 34. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-046",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Milyen jelzést ad ködben a vízhez képest haladó gépi meghajtású vízi jármű?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "fog-power-making-way",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Egy hosszút, legfeljebb 2 perces időközönként",
				correct: true,
			},
			{
				id: "b",
				text: "Két hosszút percenként",
				correct: false,
			},
			{
				id: "c",
				text: "Egy hosszút és két rövidet 5 percenként",
				correct: false,
			},
			{
				id: "d",
				text: "5 másodperc harangozást percenként",
				correct: false,
			},
		],
		explanation:
			"A vízhez képest haladó gépi meghajtású vízi jármű egy hosszú jelzést ad. Két jelzés között legfeljebb 2 perc telhet el.",
		ruleRef: "COLREG, 35. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "svjetla-znakovi-047",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Ködben két hosszú jelzést hallasz. Ki adja?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "fog-power-stopped",
			},
		},
		options: [
			{
				id: "a",
				text: "Menetben lévő gépi meghajtású vízi jármű, amely a vízhez képest áll",
				correct: true,
			},
			{
				id: "b",
				text: "Horgonyzó vízi jármű",
				correct: false,
			},
			{
				id: "c",
				text: "Vitorlás",
				correct: false,
			},
			{
				id: "d",
				text: "A vízhez képest haladó gépi meghajtású vízi jármű",
				correct: false,
			},
		],
		explanation:
			"Két hosszú jelzést olyan gépi meghajtású vízi jármű ad, amelyik menetben van (nem horgonyoz és nincs kikötve), de egy helyben áll, például leállított motorral.",
		ruleRef: "COLREG, 35. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-048",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt: "Hogyan jelez ködben a horgonyzó jármű?",
		options: [
			{
				id: "a",
				text: "Nagyjából 5 másodpercig gyorsan harangozik, legalább percenként egyszer",
				correct: true,
			},
			{
				id: "b",
				text: "2 percenként egy hosszú jelzéssel",
				correct: false,
			},
			{
				id: "c",
				text: "30 másodpercenként öt rövid jelzéssel",
				correct: false,
			},
			{
				id: "d",
				text: "Sehogy, a horgonyzó jármű senkit nem akadályoz",
				correct: false,
			},
		],
		explanation:
			"A horgonyzó jármű az orrán nagyjából 5 másodpercig harangozik. A jelzések között legfeljebb 1 perc telhet el. A legalább 100 m hosszú hajó közvetlenül utána a farán a gongot is megszólaltatja.",
		ruleRef: "COLREG, 35. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "svjetla-znakovi-049",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "single",
		prompt:
			"Miben különbözik ködben a zátonyra futott jármű jelzése a horgonyzóétól?",
		options: [
			{
				id: "a",
				text: "A gyors harangozás előtt és után három külön harangütést ad",
				correct: true,
			},
			{
				id: "b",
				text: "Kétszer annyi ideig harangozik",
				correct: false,
			},
			{
				id: "c",
				text: "Harang helyett öt rövid kürtjelzést ad",
				correct: false,
			},
			{
				id: "d",
				text: "Mindkettő ugyanazt a jelzést adja",
				correct: false,
			},
		],
		explanation:
			"A zátonyra futott vízi jármű ugyanúgy harangozik, mint a horgonyzó, de előtte és utána három jól elkülöníthető harangütést ad.",
		ruleRef: "COLREG, 35. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-050",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "common",
		type: "multi",
		prompt:
			"Ki ad ködben egy hosszú és két rövid jelzést? (Jelölj meg minden helyes választ.)",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "fog-long-short-short",
			},
		},
		options: [
			{
				id: "a",
				text: "Menetben lévő vitorlás",
				correct: true,
			},
			{
				id: "b",
				text: "Halászó vízi jármű",
				correct: true,
			},
			{
				id: "c",
				text: "A vízhez képest haladó motoros jacht",
				correct: false,
			},
			{
				id: "d",
				text: "Manőverezésre képtelen vízi járművet",
				correct: true,
			},
		],
		explanation:
			"Egy hosszú és két rövid jelzést a nehezebben kitérő hajók adnak: vitorlás, halászhajó, vontató, manőverezésre képtelen, manőverezésében korlátozott és merülése miatt korlátozott jármű. Egy szokásos motoros jacht egyetlen hosszút ad.",
		ruleRef: "COLREG, 35. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "svjetla-znakovi-051",
		area: "svjetla-znakovi",
		lesson: "zvucni-signali-u-magli",
		level: "B",
		type: "single",
		prompt:
			"Mit írnak elő a szabályok a 12 m-nél rövidebb vízi járműnek ködben?",
		options: [
			{
				id: "a",
				text: "Az előírt jelzések helyett adhat más hatásos hangjelzést, legalább 2 percenként",
				correct: true,
			},
			{
				id: "b",
				text: "Nem kell hangjelzést adnia",
				correct: false,
			},
			{
				id: "c",
				text: "Kell harang és gong is",
				correct: false,
			},
			{
				id: "d",
				text: "Ködben csak kísérettel haladhat",
				correct: false,
			},
		],
		explanation:
			"A kis járműveken gyakran nincs erős kürt vagy harang. Más eszközt, például sípot vagy kézi kürtöt is használhatnak, de legalább 2 percenként jelezniük kell.",
		ruleRef: "COLREG, 35. szabály",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
