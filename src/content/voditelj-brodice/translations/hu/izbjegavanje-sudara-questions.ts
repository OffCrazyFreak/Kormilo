import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "izbjegavanje-sudara-001",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Hogyan ismered fel legegyszerűbben az összeütközés veszélyét, ha egy vízi jármű közeledik?",
		media: {
			visual: "collision-situations",
			props: {
				focus: "constant-bearing",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Egyre közelebb ér, de az irány, amelyben látod (irányszög), változatlan",
				correct: true,
			},
			{
				id: "b",
				text: "A jármű nagyobb a tiédnél",
				correct: false,
			},
			{
				id: "c",
				text: "A jármű gyorsan a farad irányába mozdul",
				correct: false,
			},
			{
				id: "d",
				text: "A jármű oldalfényei világítanak",
				correct: false,
			},
		],
		explanation:
			"Ha a vízi jármű mindig ugyanabban az irányban látszik, miközben csökken a távolság, az útirányotok egy ponthoz vezet. Ilyenkor fennáll az összeütközés veszélye.",
		ruleRef: "COLREG, 7. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-002",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"A vízi jármű tőled jobbra van, az orrodhoz képest mért szöge gyorsan csökken (az orrod felé mozdul). Mit jelent ez?",
		options: [
			{
				id: "a",
				text: "Az orrod előtt fog elhaladni",
				correct: true,
			},
			{
				id: "b",
				text: "A farad mögött fog elhaladni",
				correct: false,
			},
			{
				id: "c",
				text: "Biztosan összeütköztök",
				correct: false,
			},
			{
				id: "d",
				text: "A vízi jármű egy helyben áll",
				correct: false,
			},
		],
		explanation:
			"Ha az orrszög gyorsan csökken, a másik jármű az orrod felé mozdul, és előtted halad el. Ha gyorsan nő, a farad mögött megy el. Ha változatlan, fennáll az összeütközés veszélye.",
		ruleRef: "COLREG, 7. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-003",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Az összeütközés elkerüléséhez egymás után több kis irányváltoztatást kell végezni, hogy a többieket ne zavarjuk meg.",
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
			"A másik jármű nem veszi észre az apró változtatásokat. Időben és annyit változtass, hogy rögtön látszódjon. Kerüld a sorozatos apró változtatásokat.",
		ruleRef: "COLREG, 8. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-004",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt: "Mi a biztonságos sebesség?",
		options: [
			{
				id: "a",
				text: "Olyan sebesség, amelynél időben el tudod kerülni az összeütközést, és a körülményekhez igazodó távolságon belül meg tudsz állni",
				correct: true,
			},
			{
				id: "b",
				text: "Mindig legfeljebb 5 csomó",
				correct: false,
			},
			{
				id: "c",
				text: "A motorral elérhető legnagyobb sebesség",
				correct: false,
			},
			{
				id: "d",
				text: "A kikötőkapitányság által az egész Adriára előírt sebesség",
				correct: false,
			},
		],
		explanation:
			"A biztonságos sebesség a látási viszonyoktól, a forgalomtól, a széltől, a tengertől és a járművedtől függ. Elegendő időt és helyet kell hagynia az összeütközés elkerüléséhez.",
		ruleRef: "COLREG, 6. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-005",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "multi",
		prompt:
			"Mitől függ a biztonságos sebesség? (Jelölj meg minden helyes választ.)",
		options: [
			{
				id: "a",
				text: "A látási viszonyoktól",
				correct: true,
			},
			{
				id: "b",
				text: "A forgalom sűrűségétől",
				correct: true,
			},
			{
				id: "c",
				text: "A hajótest színétől",
				correct: false,
			},
			{
				id: "d",
				text: "A széltől, a tengertől és az áramlástól",
				correct: true,
			},
		],
		explanation:
			"A biztonságos sebesség megválasztásakor mérlegeld a látási viszonyokat, a forgalmat, a szelet, a tenger állapotát és az áramlást, valamint azt, milyen gyorsan tudsz megállni vagy irányt váltani.",
		ruleRef: "COLREG, 6. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-006",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt: "Figyelőszolgálat közben elég körülnézni, hallgatózni nem kell.",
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
			"Szemmel, füllel és minden rendelkezésedre álló eszközzel, például radarral figyelsz. Ködben gyakran többet észlelsz hallással, mint látással.",
		ruleRef: "COLREG, 5. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-007",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"Bizonytalan vagy, hogy fennáll-e az összeütközés veszélye. Mit teszel?",
		options: [
			{
				id: "a",
				text: "Úgy veszed, hogy fennáll a veszély, és ennek megfelelően cselekszel",
				correct: true,
			},
			{
				id: "b",
				text: "Vársz, amíg kiderül",
				correct: false,
			},
			{
				id: "c",
				text: "Felgyorsítasz, hogy minél hamarabb elhaladj",
				correct: false,
			},
			{
				id: "d",
				text: "A másik járműre bízod a döntést",
				correct: false,
			},
		],
		explanation:
			"Bizonytalanság esetén a szabály szerint úgy kell venni, hogy fennáll a veszély. Jobb időben feleslegesen kitérni, mint elkésni.",
		ruleRef: "COLREG, 7. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-008",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Két gépi meghajtású vízi jármű orral egymás felé tart. Mit tesznek?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "head-on",
			},
		},
		options: [
			{
				id: "a",
				text: "Mindkettő jobbra változtatja az útirányát",
				correct: true,
			},
			{
				id: "b",
				text: "Mindkettő balra változtatja az útirányát",
				correct: false,
			},
			{
				id: "c",
				text: "A kisebb jármű kitér, a nagyobb tartja az útirányát",
				correct: false,
			},
			{
				id: "d",
				text: "A lassabb megáll",
				correct: false,
			},
		],
		explanation:
			"Szembetalálkozáskor egyiknek sincs elsőbbsége. Mindkét jármű jobbra tér ki, így bal oldalukkal haladnak el egymás mellett.",
		ruleRef: "COLREG, 14. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-009",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Éjjel pontosan magad előtt piros és zöld oldalfényt látsz, fölöttük fehér árbócfénnyel. Gépi meghajtású vízi járművet vezetsz. Mit teszel?",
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
				text: "Időben és egyértelműen jobbra térsz ki",
				correct: true,
			},
			{
				id: "b",
				text: "Tartod az útirányodat, mert elsőbbséged van",
				correct: false,
			},
			{
				id: "c",
				text: "Balra térsz ki",
				correct: false,
			},
			{
				id: "d",
				text: "Lekapcsolod a fényeidet, hogy jobban lásson",
				correct: false,
			},
		],
		explanation:
			"A másik jármű mindkét oldalfényét és az árbócfényét látod, tehát feléd tart. Szembetalálkozáskor térj ki jobbra.",
		ruleRef: "COLREG, 14. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-010",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt: "Milyen irányváltoztatással kerülöd el az összeütközést?",
		options: [
			{
				id: "a",
				text: "Időben és olyan mértékben változtatsz, hogy a másik jármű azonnal észrevegye",
				correct: true,
			},
			{
				id: "b",
				text: "A lehető legkisebb mértékben, hogy kevés időt veszíts",
				correct: false,
			},
			{
				id: "c",
				text: "Az utolsó pillanatban, hogy a másik járműnek ne legyen ideje reagálni",
				correct: false,
			},
			{
				id: "d",
				text: "Fokozatosan, percenként egy fokkal",
				correct: false,
			},
		],
		explanation:
			"A másik járműnek világosan látnia kell, mit teszel. Már korán, egy jól látható, határozott manőverrel válts irányt.",
		ruleRef: "COLREG, 8. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-011",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "true-false",
		prompt:
			"Két gépi meghajtású vízi jármű szembetalálkozásakor balra térhetsz ki, ha úgy könnyebb.",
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
			"Ha az egyik balra, a másik jobbra fordul, ismét egymás felé tartanak. Ezért mindkettő jobbra tér ki.",
		ruleRef: "COLREG, 14. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-012",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Két gépi meghajtású vízi jármű útiránya keresztezi egymást, és fennáll az összeütközés veszélye. Ki tér ki?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "crossing",
			},
		},
		options: [
			{
				id: "a",
				text: "Az, amelyik a jobb oldalán látja a másikat",
				correct: true,
			},
			{
				id: "b",
				text: "Az, amelyik a bal oldalán látja a másikat",
				correct: false,
			},
			{
				id: "c",
				text: "A kisebb jármű",
				correct: false,
			},
			{
				id: "d",
				text: "A gyorsabb jármű",
				correct: false,
			},
		],
		explanation:
			"Az a jármű tér ki, amelyik a másikat a jobb oldalán látja. A másik a bal oldalán látja az elsőt, ezért tartja az útirányát és a sebességét.",
		ruleRef: "COLREG, 15. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-013",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Motoros kishajót vezetsz. Balról egy másik gépi meghajtású vízi jármű közeledik, és az útirányotok keresztezi egymást. Mit teszel?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "crossing",
				own: "stand-on",
			},
		},
		options: [
			{
				id: "a",
				text: "Tartod az útirányodat és a sebességedet, és figyelmesen követed a másikat",
				correct: true,
			},
			{
				id: "b",
				text: "Azonnal balra térsz ki",
				correct: false,
			},
			{
				id: "c",
				text: "Azonnal megállsz",
				correct: false,
			},
			{
				id: "d",
				text: "Felgyorsítasz, hogy előtte haladj el",
				correct: false,
			},
		],
		explanation:
			"Elsőbbséged van, így kiszámítható maradsz: tartod az útirányodat és a sebességedet. Közben figyeled a másikat, és reagálhatsz, ha nem tér ki.",
		ruleRef: "COLREG, 17. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-014",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt: "Hogyan térsz ki a legjobban a jobbról közeledő vízi jármű elől?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "crossing",
				own: "give-way",
			},
		},
		options: [
			{
				id: "a",
				text: "Jobbra térsz ki, és elhaladsz a fara mögött",
				correct: true,
			},
			{
				id: "b",
				text: "Felgyorsítasz, és elhaladsz az orra előtt",
				correct: false,
			},
			{
				id: "c",
				text: "Balra fordulsz, hogy egymás mellett haladjatok",
				correct: false,
			},
			{
				id: "d",
				text: "Öt rövid jelzést adsz, és továbbmész",
				correct: false,
			},
		],
		explanation:
			"A kitérésre kötelezett vízi jármű kerülje az elhaladást a másik orra előtt. Térj ki jobbra a fara mögé, vagy lassíts, és engedd elhaladni.",
		ruleRef: "COLREG, 15. és 16. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-015",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Éjjel jobbra piros oldalfényt és árbócfényt látsz. A fények iránya felőled nézve változatlan. Mindkét vízi jármű gépi meghajtású. Ki tér ki?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "port",
			},
		},
		options: [
			{
				id: "a",
				text: "Te",
				correct: true,
			},
			{
				id: "b",
				text: "A másik vízi jármű",
				correct: false,
			},
			{
				id: "c",
				text: "Senki, mindketten tartják az útirányukat",
				correct: false,
			},
			{
				id: "d",
				text: "Mindketten balra térnek ki",
				correct: false,
			},
		],
		explanation:
			"A másik vízi jármű piros, bal oldali fényét látod a jobb oldaladon. Neked kell kitérned. Ebben a helyzetben könnyű megjegyezni: piros fényt látsz, te térsz ki.",
		ruleRef: "COLREG, 15. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-016",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"Elsőbbséged van, de a kitérésre kötelezett vízi jármű nem tesz semmit, és közeledik. Mit teszel először?",
		options: [
			{
				id: "a",
				text: "Legalább öt rövid hangjelzést adsz",
				correct: true,
			},
			{
				id: "b",
				text: "Balra, a másik felé fordulsz",
				correct: false,
			},
			{
				id: "c",
				text: "Felgyorsítasz, hogy előtte haladj el",
				correct: false,
			},
			{
				id: "d",
				text: "Tartod az irányt és a sebességet, hiszen elsőbbséged van",
				correct: false,
			},
		],
		explanation:
			"Az öt rövid jelzés figyelmeztet, hogy nem érted a másik szándékát. Ha továbbra sem reagál, te is manőverezhetsz. Ha a másik egyedül már nem tudja elkerülni az összeütközést, neked is manőverezned kell.",
		ruleRef: "COLREG, 17. és 34. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-017",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "multi",
		prompt:
			"Az elsőbbséggel rendelkező vízi jármű látja, hogy a másik nem tér ki. Mi a helyes? (Jelölj meg minden helyes választ.)",
		options: [
			{
				id: "a",
				text: "Legalább öt rövid jelzést adni",
				correct: true,
			},
			{
				id: "b",
				text: "Manőverezni, ha a másik egyedül már nem tudja elkerülni az összeütközést",
				correct: true,
			},
			{
				id: "c",
				text: "Balra fordulni a tőle balra lévő jármű felé",
				correct: false,
			},
			{
				id: "d",
				text: "Felgyorsítani, és a másik orra előtt elhaladni",
				correct: false,
			},
		],
		explanation:
			"Az elsőbbséggel rendelkező jármű figyelmeztet, végszükségben pedig maga is manőverezik az összeütközés elkerülésére. A tőle balra lévő jármű felé nem fordulhat balra, mert egyenesen az útjába kerülne.",
		ruleRef: "COLREG, 17. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-018",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Mikor előzöl egy másik vízi járművet?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "overtaking",
			},
		},
		options: [
			{
				id: "a",
				text: "Ha a másik keresztiránya mögött több mint 22,5°-os szögből közelíted meg",
				correct: true,
			},
			{
				id: "b",
				text: "Ha gyorsabb vagy nála, függetlenül a megközelítés irányától",
				correct: false,
			},
			{
				id: "c",
				text: "Ha pontosan oldalról közelíted meg",
				correct: false,
			},
			{
				id: "d",
				text: "Csak szűk csatornában",
				correct: false,
			},
		],
		explanation:
			"A másik farfényének szektorából, a keresztiránya mögött több mint 22,5°-ból közelítve előzöl. Ilyenkor éjszaka csak a farfényét látod.",
		ruleRef: "COLREG, 13. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-019",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Ki tér ki előzéskor?",
		options: [
			{
				id: "a",
				text: "Az előző vízi jármű",
				correct: true,
			},
			{
				id: "b",
				text: "A megelőzött vízi jármű",
				correct: false,
			},
			{
				id: "c",
				text: "A kisebb jármű",
				correct: false,
			},
			{
				id: "d",
				text: "Mindig a gépi meghajtású vízi jármű",
				correct: false,
			},
		],
		explanation:
			"Mindig az előző tér ki, a vízi jármű típusától függetlenül. Az elöl haladó tartja az útirányát és a sebességét.",
		ruleRef: "COLREG, 13. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-020",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "true-false",
		prompt:
			"A motoros kishajót előző vitorlásnak elsőbbsége van, mert vitorlával közlekedik.",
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
			"Előzéskor az előzési szabály az irányadó. A vitorlás ugyanúgy köteles kitérni előzés közben, mint bármely más jármű.",
		ruleRef: "COLREG, 13. és 18. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-021",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Éjjel csak egy fehér farfényt látsz magad előtt, és lassan közeledsz hozzá. Milyen helyzetben vagy?",
		media: {
			visual: "ship-lights-viewer",
			props: {
				vessel: "power-12-50m",
				view: "stern",
			},
		},
		options: [
			{
				id: "a",
				text: "Előzöd, és te térsz ki",
				correct: true,
			},
			{
				id: "b",
				text: "Szembetalálkozás, mindkét jármű jobbra tér ki",
				correct: false,
			},
			{
				id: "c",
				text: "Keresztező útirányok, neked van elsőbbséged",
				correct: false,
			},
			{
				id: "d",
				text: "Horgonyzó vízi jármű, így nincs szabály",
				correct: false,
			},
		],
		explanation:
			"Ha csak a farfényt látod, hátulról nézed. Ha közeledsz hozzá, te előzöl, és neked kell kitérned. A körben látható fehér fényt mutató horgonyzó jármű hasonlóan nézhet ki, ezért figyeld, hogyan változik a távolság.",
		ruleRef: "COLREG, 13. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-022",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"Nyílt tengeren egy lassabb vízi járművet előzöl. Melyik oldalán mehetsz el?",
		options: [
			{
				id: "a",
				text: "Bármelyik oldalán, de nem keresztezheted az útirányát az orra előtt",
				correct: true,
			},
			{
				id: "b",
				text: "Csak a bal oldalán",
				correct: false,
			},
			{
				id: "c",
				text: "Csak a jobb oldalán",
				correct: false,
			},
			{
				id: "d",
				text: "Egyiken sem, a nyílt tengeren tilos előzni",
				correct: false,
			},
		],
		explanation:
			"A nyílt tengeren a forgalom alapján válaszd ki az oldalt. Tarts biztonságos távolságot, és ne haladj el az orra előtt, amíg az előzést teljesen be nem fejezted.",
		ruleRef: "COLREG, 13. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-023",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt: "Két vitorlás különböző oldalról kapja a szelet. Melyik tér ki?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "sail-opposite-tacks",
			},
		},
		options: [
			{
				id: "a",
				text: "Amelyik balról kapja a szelet",
				correct: true,
			},
			{
				id: "b",
				text: "Amelyik jobbról kapja a szelet",
				correct: false,
			},
			{
				id: "c",
				text: "A kisebbik",
				correct: false,
			},
			{
				id: "d",
				text: "A part közelében haladó",
				correct: false,
			},
		],
		explanation:
			"Ha különböző oldalról jön a szél, a balról szelet kapó vitorlás tér ki.",
		ruleRef: "COLREG, 12. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-024",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Két vitorlás ugyanarról az oldalról kapja a szelet. Melyik tér ki?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "sail-same-tack",
			},
		},
		options: [
			{
				id: "a",
				text: "A szél felőli oldalon lévő",
				correct: true,
			},
			{
				id: "b",
				text: "A szél alatti oldalon lévő",
				correct: false,
			},
			{
				id: "c",
				text: "A gyorsabbik",
				correct: false,
			},
			{
				id: "d",
				text: "Egyik sem, mindkettő tartja az útirányát",
				correct: false,
			},
		],
		explanation:
			"A szél felőli vitorlást előbb éri a szél, és könnyebben manőverezik, ezért kitér. A szél alatti vitorlásnak elsőbbsége van.",
		ruleRef: "COLREG, 12. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-025",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt: "Hogyan állapítod meg, melyik a vitorlás szél felőli oldala?",
		options: [
			{
				id: "a",
				text: "A nagyvitorlával szemközti oldal",
				correct: true,
			},
			{
				id: "b",
				text: "Mindig a jobb oldal",
				correct: false,
			},
			{
				id: "c",
				text: "Az az oldal, amelyiken a nagyvitorla áll",
				correct: false,
			},
			{
				id: "d",
				text: "A part felé néző oldal",
				correct: false,
			},
		],
		explanation:
			"A szél a nagyvitorlát az érkezési irányával szemközti oldalra fújja. Ezért a szél felőli oldal a nagyvitorlával szemközti oldal.",
		ruleRef: "COLREG, 12. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-026",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Egy motoros kishajó és egy vitorlával haladó vitorlás útiránya keresztezi egymást. Ki tér ki?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "power-vs-sail",
			},
		},
		options: [
			{
				id: "a",
				text: "A motoros kishajó",
				correct: true,
			},
			{
				id: "b",
				text: "A vitorlás",
				correct: false,
			},
			{
				id: "c",
				text: "A jármű, amelyik jobbról látja a másikat",
				correct: false,
			},
			{
				id: "d",
				text: "A kisebb jármű",
				correct: false,
			},
		],
		explanation:
			"A gépi meghajtású vízi jármű kitér a vitorlával haladó vitorlás elől. Előzéskor az előző tér ki. Szűk csatornában a vitorlás nem akadályozhatja a nagy hajót.",
		ruleRef: "COLREG, 18. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-027",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Egy vitorlával haladó vitorlás és egy hálóval halászó hajó közelít egymáshoz. Ki tér ki?",
		options: [
			{
				id: "a",
				text: "A vitorlás",
				correct: true,
			},
			{
				id: "b",
				text: "A halászhajó",
				correct: false,
			},
			{
				id: "c",
				text: "Mindketten jobbra térnek ki",
				correct: false,
			},
			{
				id: "d",
				text: "A gyorsabb jármű",
				correct: false,
			},
		],
		explanation:
			"A halászhajó a háló miatt nehezen manőverezik, ezért a vitorlás tér ki előle.",
		ruleRef: "COLREG, 18. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-028",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Egy motoros jacht és egy két körben látható piros fényt mutató hajó találkozik. Ki tér ki?",
		options: [
			{
				id: "a",
				text: "A motoros jacht",
				correct: true,
			},
			{
				id: "b",
				text: "A két piros fényt mutató hajó",
				correct: false,
			},
			{
				id: "c",
				text: "A bal oldalon lévő vízi jármű",
				correct: false,
			},
			{
				id: "d",
				text: "Mindketten balra térnek ki",
				correct: false,
			},
		],
		explanation:
			"A két piros fény azt jelzi, hogy a hajó manőverezésre képtelen. Nem tud kitérni, ezért mindenki más tér ki előle.",
		ruleRef: "COLREG, 18. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-029",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Egy vontató piros, fehér, piros fényt mutat, mert a vontatmány miatt nehezen tud kitérni. Egy vitorlás közelít felé. Ki tér ki?",
		options: [
			{
				id: "a",
				text: "A vitorlás",
				correct: true,
			},
			{
				id: "b",
				text: "A vontató",
				correct: false,
			},
			{
				id: "c",
				text: "Mindketten jobbra térnek ki",
				correct: false,
			},
			{
				id: "d",
				text: "A gyorsabb jármű",
				correct: false,
			},
		],
		explanation:
			"A manőverezésében korlátozott járműnek a vitorlással szemben is elsőbbsége van. A vontató akkor korlátozott a manőverezésben, ha a vontatmány jelentősen korlátozza az irányváltoztatását (3(g)(vi) szabály). Más esetben gépi meghajtású járműnek számít, és a vitorlásé az elsőbbség.",
		ruleRef: "COLREG, 18. és 27. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-030",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"Mi a sorrend attól a járműtől kezdve, amelyik elől mindenki kitér, addig, amelyik a legtöbbször köteles kitérni?",
		options: [
			{
				id: "a",
				text: "Manőverezésre képtelen vízi jármű és a manőverezésében korlátozott vízi jármű, halászhajó, vitorlás, gépi meghajtású vízi jármű",
				correct: true,
			},
			{
				id: "b",
				text: "Gépi meghajtású vízi jármű, vitorlás, halászhajó, manőverezésre képtelen vízi jármű",
				correct: false,
			},
			{
				id: "c",
				text: "Vitorlás, gépi meghajtású vízi jármű, halászhajó, manőverezésre képtelen vízi jármű",
				correct: false,
			},
			{
				id: "d",
				text: "Halászhajó, vitorlás, manőverezésre képtelen vízi jármű, gépi meghajtású vízi jármű",
				correct: false,
			},
		],
		explanation:
			"Minél nehezebben manőverezik a vízi jármű, annál előrébb van a sorrendben. A gépi meghajtású vízi jármű tud a legkönnyebben kitérni, ezért az összes előtte álló elől kitér. A merülése miatt korlátozott vízi járművet tilos akadályozni.",
		ruleRef: "COLREG, 18. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-031",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt: "A szűk csatorna melyik oldalán haladsz?",
		media: {
			visual: "collision-situations",
			props: {
				situation: "narrow-channel",
			},
		},
		options: [
			{
				id: "a",
				text: "A jobb széléhez olyan közel, amennyire biztonságos",
				correct: true,
			},
			{
				id: "b",
				text: "A csatorna közepén",
				correct: false,
			},
			{
				id: "c",
				text: "A bal széléhez a lehető legközelebb",
				correct: false,
			},
			{
				id: "d",
				text: "Mindegy, a széltől függ",
				correct: false,
			},
		],
		explanation:
			"Szűk csatornában tarts a jobb szélhez olyan közel, amennyire biztonságos és lehetséges. Így a két irányból érkező járműveknek saját oldaluk marad.",
		ruleRef: "COLREG, 9. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-032",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"8 m hosszú kishajóval haladsz egy szűk csatornában. Szemből egy nagy hajó érkezik, amely csak a csatornán belül tud hajózni. Melyik állítás igaz?",
		options: [
			{
				id: "a",
				text: "Ne akadályozd az áthaladását, térj ki időben",
				correct: true,
			},
			{
				id: "b",
				text: "Neki kell kitérnie, mert nagyobb",
				correct: false,
			},
			{
				id: "c",
				text: "Mindketten megálltok a csatorna közepén",
				correct: false,
			},
			{
				id: "d",
				text: "Annak van elsőbbsége, amelyik előbb ért a csatornába",
				correct: false,
			},
		],
		explanation:
			"A 20 m-nél rövidebb vízi járművek és a vitorlások nem akadályozhatják azt a hajót, amely csak a csatornán belül tud biztonságosan haladni.",
		ruleRef: "COLREG, 9. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-033",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "B",
		type: "single",
		prompt:
			"Át kell kelned egy forgalomelválasztási rendszeren. Hogyan teszed?",
		options: [
			{
				id: "a",
				text: "A forgalom irányára a lehető leginkább merőlegesen",
				correct: true,
			},
			{
				id: "b",
				text: "Hegyesszögben, hogy minél tovább haladj a forgalommal",
				correct: false,
			},
			{
				id: "c",
				text: "Az elválasztó övezet mellett haladsz, amíg szabad helyet találsz",
				correct: false,
			},
			{
				id: "d",
				text: "A rendszeren tilos átkelni",
				correct: false,
			},
		],
		explanation:
			"A forgalom irányát a lehető leginkább derékszögben keresztezd. Így a lehető legrövidebb ideig vagy a sávban, és a többiek jól látnak.",
		ruleRef: "COLREG, 10. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-034",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"Két 8 m-es kishajó találkozik egy kikötő bejáratánál. Az egyik befelé, a másik kifelé tart. Melyiknek van elsőbbsége?",
		options: [
			{
				id: "a",
				text: "A kifelé tartó járműnek van elsőbbsége",
				correct: true,
			},
			{
				id: "b",
				text: "A befelé tartó járműnek van elsőbbsége",
				correct: false,
			},
			{
				id: "c",
				text: "A kisebb járműnek van elsőbbsége",
				correct: false,
			},
			{
				id: "d",
				text: "Mindkettő megáll és a révkalauzra vár",
				correct: false,
			},
		],
		explanation:
			"A horvát tengeri hajózásbiztonsági szabályzat 46. cikkének 2. bekezdése szerint a befelé tartó jármű nem akadályozhatja a kifelé tartót. Ha az egyik jármű 20 m-nél hosszabb, a másik pedig legfeljebb 20 m-es, az 1. bekezdés érvényes: a kisebb kitér a nagyobb elől a kikötőben és a bejáratától 1 NM-en belül, függetlenül attól, hogy melyik tart kifelé.",
		ruleRef:
			"Tengeri hajózásbiztonsági szabályzat, 46. cikk, 1. és 2. bekezdés (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-035",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "true-false",
		prompt: "Szűk csatornában bármikor horgonyozhatsz, ha nyugodt a tenger.",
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
			"Szűk csatornában kerüld a horgonyzást, amikor a körülmények megengedik, mert a horgonyzó jármű mások útját állja.",
		ruleRef: "COLREG, 9. szabály",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-036",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"Ködben a radar előtted jobbra, a keresztirányod előtt közeledő vízi járművet mutat. Melyik manővert kerüld?",
		options: [
			{
				id: "a",
				text: "Balra fordulás",
				correct: true,
			},
			{
				id: "b",
				text: "Jobbra fordulás",
				correct: false,
			},
			{
				id: "c",
				text: "Lassítás",
				correct: false,
			},
			{
				id: "d",
				text: "Ködjelzés adása",
				correct: false,
			},
		],
		explanation:
			"Ha a vízi járművet csak radarral észleled, és a keresztirányod előtt van, ne fordulj balra, kivéve, ha előzöd. A balra fordulás egyenesen elé vihet.",
		ruleRef: "COLREG, 19. szabály",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-037",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"Ködben magad előtt ködjelzést hallasz, de a járművet nem látod. Mit teszel?",
		options: [
			{
				id: "a",
				text: "A legkisebb kormányozható sebességre lassítasz, és szükség esetén megállsz",
				correct: true,
			},
			{
				id: "b",
				text: "Felgyorsítasz, hogy gyorsan átérj a területen",
				correct: false,
			},
			{
				id: "c",
				text: "Élesen balra fordulsz",
				correct: false,
			},
			{
				id: "d",
				text: "Ugyanazzal a sebességgel mész tovább, és erősebben jelzel",
				correct: false,
			},
		],
		explanation:
			"A másik helyzetét és haladási irányát nem ismered. Lassíts a legkisebb kormányozható sebességre, szükség esetén állj meg teljesen, és haladj óvatosan, amíg a veszély el nem múlik.",
		ruleRef: "COLREG, 19. szabály",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-038",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "true-false",
		prompt:
			"Ha a vízi járművek ködben nem látják egymást, egyiknek sincs elsőbbsége. Mindegyiknek tennie kell az összeütközés elkerüléséért.",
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
			"A keresztezés, a szembetalálkozás, az előzés és a vitorlások elsőbbségi szabályai akkor érvényesek, ha a vízi járművek látják egymást. Ködben minden jármű maga méri fel a veszélyt, és időben cselekszik.",
		ruleRef: "COLREG, 19. szabály",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
