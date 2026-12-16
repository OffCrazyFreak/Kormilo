import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "colreg",
		area: "izbjegavanje-sudara",
		term: "COLREG",
		aka: [
			"A tengeri összeütközések elkerülésére szolgáló nemzetközi szabályok",
			"az összeütközések elkerülésének szabályai",
		],
		definition:
			"A tengeri összeütközések elkerülésére szolgáló nemzetközi szabályok. Minden tengeri vízi járműre érvényesek, a vízibiciklitől a tartályhajóig.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "osmatranje",
		area: "izbjegavanje-sudara",
		term: "figyelőszolgálat",
		definition:
			"Folyamatosan figyeld a környezeted látással, hallással és minden elérhető eszközzel, például radarral és VHF-rádióval. A kisebb vízi járművek összeütközését legtöbbször az okozza, hogy valaki nem figyel.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "sigurna-brzina",
		area: "izbjegavanje-sudara",
		term: "biztonságos sebesség",
		definition:
			"Olyan sebesség, amelynél időben ki tudsz térni vagy meg tudsz állni. A látási viszonyoktól, a forgalomtól, a széltől, a tengertől és a hajódtól függ.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "rizik-sudara",
		area: "izbjegavanje-sudara",
		term: "összeütközés veszélye",
		definition:
			"Annak a veszélye, hogy két vízi jármű összeütközik. Fennáll, ha a másik jármű iránya felőled nézve nem változik, és az egyre közelebb ér. Ha bizonytalan vagy, tekintsd úgy, hogy fennáll a veszély.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "stalni-smjer-prema-plovilu",
		area: "izbjegavanje-sudara",
		term: "állandó irányszög",
		definition:
			"A másik vízi jármű iránya közeledés közben felőled nézve változatlan. Ez azt jelzi, hogy az útirányok ugyanabba a pontba vezetnek, így fennáll az összeütközés veszélye.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "manevar-za-izbjegavanje-sudara",
		area: "izbjegavanje-sudara",
		term: "kitérő manőver",
		definition:
			"Olyan manőver, amellyel elkerülöd az összeütközést. Időben és egyértelműen cselekedj: változtass annyit az irányodon, hogy a másik fél rögtön észrevegye. Szükség esetén lassíts vagy állj meg.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "uski-kanal",
		area: "izbjegavanje-sudara",
		term: "szűk csatorna",
		definition:
			"Keskeny hajózható átjáró, ahol a jobb szélhez igazodsz. A 20 m-nél rövidebb vízi járművek, a vitorlások és a halászhajók nem akadályozhatják azt a hajót, amely csak a csatornában tud biztonságosan haladni.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "plovni-put",
		area: "izbjegavanje-sudara",
		term: "hajózóút",
		definition:
			"Az az út, amelyen a nagy hajók közlekednek. Kishajóval tartsd magad távol tőle, különösen ködben.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "sheme-odvojene-plovidbe",
		area: "izbjegavanje-sudara",
		term: "forgalomelválasztási rendszer",
		aka: ["TSS"],
		definition:
			"A nagy hajók forgalmi sávjai hasonlóan működnek, mint az autópálya sávjai. A sáv irányába haladj, és a derékszöghöz a lehető legközelebbi útirányban keresztezd. A 20 m-nél rövidebb vízi járművek és a vitorlások nem akadályozhatják a hajókat.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		term: "szembetalálkozás",
		definition:
			"Két gépi meghajtású vízi jármű egymással szemben vagy közel szemben halad. Mindkettő jobbra tér ki. Úgy haladnak el egymás mellett, hogy a másik a bal oldalukra essen. Egyiknek sincs elsőbbsége.",
		lesson: "susret-u-protukursu",
	},
	{
		id: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		term: "keresztező útirányok",
		definition:
			"Két gépi meghajtású vízi jármű útiránya keresztezi egymást. Az tér ki, amelyik a jobb oldalán látja a másikat. A másik tartja az útirányát és a sebességét.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "pretjecanje",
		area: "izbjegavanje-sudara",
		term: "előzés",
		definition:
			"Hátulról közelíted meg a másik vízi járművet olyan irányból, amely több mint 22,5°-kal a keresztiránya mögött van. Az előző jármű mindig kitér, és nem halad át a másik orra előtt.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-pretjece",
		area: "izbjegavanje-sudara",
		term: "előző vízi jármű",
		definition:
			"Olyan vízi jármű, amely a másikat hátulról, annak keresztiránya mögött több mint 22,5°-os szögből közelíti meg. Akkor is neki kell kitérnie, ha gépi meghajtású, vitorlás vagy másféle jármű.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-se-uklanja",
		area: "izbjegavanje-sudara",
		term: "kitérésre kötelezett vízi jármű",
		aka: ["kitérő jármű"],
		definition:
			"Az a vízi jármű, amelynek az összeütközés elkerülése érdekében ki kell térnie. Időben és egyértelműen cselekszik: irányt változtat, lassít vagy megáll, és nem halad át a másik orra előtt. Keresztező útirányoknál általában jobbra tér ki, és a másik fara mögött halad el.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "plovilo-koje-zadrzava-kurs-i-brzinu",
		area: "izbjegavanje-sudara",
		term: "útirány és sebesség tartására kötelezett vízi jármű",
		aka: ["elsőbbséggel rendelkező vízi jármű"],
		definition:
			"Az a vízi jármű, amely tartja az útirányát és a sebességét, közben pedig figyeli a másik járművet. Ha a másik nem tér ki, öt rövid jelzést ad, és manőverezhet. Ha a másik egyedül már nem tudja elkerülni az összeütközést, manővereznie kell.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "prednost",
		area: "izbjegavanje-sudara",
		term: "elsőbbség",
		definition:
			"Az a helyzet, amikor az egyik jármű tartja az útirányát és a sebességét, a másik pedig kitér. Ha a másik nem tér ki, neked is cselekedned kell az összeütközés elkerülésére.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "privjetrina",
		area: "izbjegavanje-sudara",
		term: "szél felőli oldal",
		definition:
			"A vitorlásnak az az oldala, ahonnan a szél fúj, vagyis a nagyvitorlával szemközti oldal. Ha mindkét vitorlásnak ugyanarról az oldalról fúj a szél, a szél felőli hajó tér ki.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "zavjetrina",
		area: "izbjegavanje-sudara",
		term: "szél alatti oldal",
		definition:
			"A vitorlásnak a széllel szemközti oldala, ahol a nagyvitorla áll. Ha mindkét vitorlásnak ugyanarról az oldalról fúj a szél, a széltől távolabbi hajó tartja az útirányát, a szél felőli hajó kitér.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "vjetar-s-lijeve-strane",
		area: "izbjegavanje-sudara",
		term: "balról fújó szél",
		aka: ["szél a bal oldal felől", "balról érkező szél"],
		definition:
			"A vitorlás balról kapja a szelet, ha a nagyvitorlája a jobb oldalán áll. Ha két vitorlás ellentétes oldalról kapja a szelet, a balról szelet kapó vitorlás tér ki a jobbról szelet kapó elől.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "presijecanje-kursa-ispred-pramca",
		area: "izbjegavanje-sudara",
		term: "az útirány keresztezése a hajóorra előtt",
		aka: ["elhaladás az orr előtt"],
		definition:
			"Áthaladás egy másik vízi jármű orra előtt. A kitérő vagy az előző jármű ezt nem teheti meg. A másik fara mögött halad el.",
		lesson: "pretjecanje",
	},
	{
		id: "radarski-kontakt",
		area: "izbjegavanje-sudara",
		term: "radarészlelés",
		definition:
			"Olyan vízi jármű észlelése, amelyet ködben csak a radaron látsz. Ha a keresztirányod előtt van, ne térj ki balra, kivéve, ha előzöd. Ha oldalt vagy a keresztirány mögött van, ne fordulj felé.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "plovidba-u-magli",
		area: "izbjegavanje-sudara",
		term: "hajózás ködben",
		aka: ["hajózás korlátozott látási viszonyok között", "elsőbbség ködben"],
		definition:
			"Ha a vízi járművek nem látják egymást, egyiknek sincs elsőbbsége. Mindegyik a látási viszonyokhoz igazodó biztonságos sebességgel halad, készenlétben tartja a motorját és ködjelzéseket ad.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "najmanja-brzina-za-upravljanje",
		area: "izbjegavanje-sudara",
		term: "legkisebb kormányozható sebesség",
		definition:
			"Az a legalacsonyabb sebesség, amely mellett még kormányozni tudod a vízi járművet. Erre lassíts ködben, ha a keresztirányod előtt hangjelzést hallasz, és szükség esetén állj meg.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		term: "elsőbbségi sorrend",
		definition:
			"A kitérési kötelezettség sorrendje: manőverezésre képtelen vízi jármű és a manőverezésében korlátozott vízi jármű, halászhajó, vitorlás, gépi meghajtású vízi jármű. Minden jármű kitér a sorrendben előtte állók elől.",
		lesson: "redoslijed-prednosti",
	},
];

export default translation;
