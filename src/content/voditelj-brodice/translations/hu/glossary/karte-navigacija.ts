import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "pomorska-karta",
		area: "karte-navigacija",
		term: "tengeri térkép",
		definition:
			"A tenger felülnézeti képe a parttal, mélységekkel, veszélyekkel, fényekkel és jelzésekkel. A horvát térképeket a spliti HHI adja ki Mercator-vetületben.",
		lesson: "pomorska-karta",
	},
	{
		id: "mjerilo",
		area: "karte-navigacija",
		term: "méretarány",
		definition:
			"A térképen mért és a valós méret aránya. 1:200 000 méretaránynál a térképen 1 mm a valóságban 200 m. Minél kisebb a kettőspont utáni szám, annál nagyobb a méretarány.",
		lesson: "pomorska-karta",
	},
	{
		id: "plan-luke",
		area: "karte-navigacija",
		term: "kikötőtérkép",
		aka: ["részlettérkép", "V pl"],
		definition:
			"A legnagyobb méretarányú térkép, például 1:10 000. Minden mólót és sekély részt látsz rajta. A V pl rövidítés azt jelenti, hogy az adott helyről van részletesebb térkép.",
		lesson: "pomorska-karta",
	},
	{
		id: "oglasi-za-pomorce",
		area: "karte-navigacija",
		term: "Oglasi za pomorce (tengerészeti értesítések)",
		aka: ["OZP"],
		definition:
			"A HHI havi kiadványa a térképek és kézikönyvek javításairól. Jelzi például az új vagy megszüntetett fényeket, az új bójákat, kábeleket és hullámtörőket. A térkép a javítások nélkül megbízhatatlan.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "peljar-knjiga",
		area: "karte-navigacija",
		term: "hajózási kézikönyv",
		aka: ["Peljar Jadranskog mora (adriai hajózási kézikönyv)"],
		definition:
			"A HHI kézikönyve kikötőkről, öblökről, csatornákról és horgonyzóhelyekről, behajózási utasításokkal és a szelek, áramlások, ellátási lehetőségek leírásával. A part menti hajózás útmutatója.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "popis-svjetala-i-signala-za-maglu",
		area: "karte-navigacija",
		term: "Popis svjetala i signala za maglu (fények és ködjelzések jegyzéke)",
		aka: ["fényjegyzék"],
		definition:
			"A HHI kézikönyve megadja minden fény számát, helyzetét, magasságát, színét, periódusát, hatótávolságát, szektorait és ködjelzését.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "tablice-morskih-mijena",
		area: "karte-navigacija",
		term: "Tablice morskih mijena (árapálytáblázatok)",
		definition:
			"A HHI kézikönyve megadja a dagály és az apály idejét és magasságát.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "radio-sluzba",
		area: "karte-navigacija",
		term: "Radio-služba (rádiószolgálat)",
		definition:
			"A HHI kézikönyve a parti rádióállomásokkal, csatornákkal és a VHF-forgalmazáshoz szükséges útmutatással.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "vrsta-dna",
		area: "karte-navigacija",
		term: "a fenék anyaga",
		definition:
			"A tengerfenék anyaga, például iszap, homok vagy kő. A térképen a mélység mellett betűk jelölik. Horgonyzáshoz az iszap és a homok a legjobb, a kő a legrosszabb.",
		lesson: "pomorska-karta",
	},
	{
		id: "mulj",
		area: "karte-navigacija",
		term: "iszap",
		definition:
			"Puha, iszapos tengerfenék. A horvát térképeken az M betű jelöli. A homok mellett ez a legjobb fenék horgonyzáshoz.",
		lesson: "pomorska-karta",
	},
	{
		id: "pijesak",
		area: "karte-navigacija",
		term: "homok",
		definition:
			"Homokos fenék, a horvát térképeken P betűvel. A nemzetközi térképeken P a kavics, S a homok. Az iszap mellett ez a legjobb fenék horgonyzáshoz.",
		lesson: "pomorska-karta",
	},
	{
		id: "sljunak",
		area: "karte-navigacija",
		term: "kavics",
		definition:
			"Apró, lekerekített kövekből álló fenék. A horvát térképeken a Š betű jelöli.",
		lesson: "pomorska-karta",
	},
	{
		id: "kamen",
		area: "karte-navigacija",
		term: "kő",
		definition:
			"Köves fenék, a térképen K betűvel. Ez a legrosszabb fenék horgonyzáshoz.",
		lesson: "pomorska-karta",
	},
	{
		id: "skoljke",
		area: "karte-navigacija",
		term: "kagylók",
		definition:
			"Kagylókkal borított fenék. A horvát térképeken a mélység mellett a Šk betűk jelölik.",
		lesson: "pomorska-karta",
	},
	{
		id: "hrid",
		area: "karte-navigacija",
		term: "kiemelkedő szikla",
		definition:
			"A tengerből kiálló szikla. A hajózási térképen a szikla jeléhez tartozik.",
		lesson: "pomorska-karta",
	},
	{
		id: "opasna-podvodna-stijena",
		area: "karte-navigacija",
		term: "veszélyes víz alatti szikla",
		definition:
			"A felszín alatti, ismeretlen mélységű, hajózásra veszélyes szikla. A térképen pontozott körben kereszt jelöli.",
		lesson: "pomorska-karta",
	},
	{
		id: "geografska-sirina",
		area: "karte-navigacija",
		term: "földrajzi szélesség",
		definition:
			"Az Egyenlítőtől északra vagy délre mért szög, 0°-tól 90°-ig, N vagy S jelöléssel. Az Adrián mindig N. A helyzet megadásakor ez áll elöl.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "geografska-duzina",
		area: "karte-navigacija",
		term: "földrajzi hosszúság",
		definition:
			"A Greenwichtől keletre vagy nyugatra mért szög, 0°-tól 180°-ig, E vagy W jelöléssel. Az Adrián mindig E. A skáláját ne használd távolságméréshez.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "nauticka-milja",
		area: "karte-navigacija",
		term: "tengeri mérföld",
		aka: ["NM", "mérföld"],
		definition:
			"Tengeri távolságmérték. 1 tengeri mérföld 1852 m, ami egy perc földrajzi szélességnek felel meg. Tíz kábelhosszra oszlik. A távolságot a szélességi skálán olvasd le.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kabel-mjera",
		area: "karte-navigacija",
		term: "kábelhossz (mértékegység)",
		definition:
			"Egy tengeri mérföld tizede, kb. 185 m. Ez távolságmérték, az elektromos vagy tenger alatti kábeltől függetlenül. A térképen a távolságot mérföldben és kábelhosszban olvasod le.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "cvor",
		area: "karte-navigacija",
		term: "csomó",
		aka: ["kn"],
		definition:
			"Sebességmérték: óránként egy tengeri mérföld. 5 csomóval 4 óra alatt 20 NM-t teszel meg. A kötélre kötött csomó más fogalom.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "brzina-kroz-vodu",
		area: "karte-navigacija",
		term: "vízhez viszonyított sebesség",
		definition:
			"A kishajó sebessége a környező vízhez képest. A sebességmérő (log) a hajótest mellett eláramló vízből méri. Az áramlás hatása nem jelenik meg benne.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "brzina-preko-dna",
		area: "karte-navigacija",
		term: "fenékhez viszonyított sebesség",
		definition:
			"A kishajó sebessége a tengerfenékhez képest a GPS szerint. Magában foglalja az áramlás hatását. Az érkezési időt ezzel számold.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "dubinomjer",
		area: "karte-navigacija",
		term: "mélységmérő",
		aka: ["visszhangos mélységmérő"],
		definition:
			"Olyan eszköz, amely ultrahangimpulzust küld a fenék felé, és megméri a visszhang idejét. A mélység ennek az időnek a fele szorozva a vízben terjedő hang kb. 1500 m/s-os sebességével.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "tipka-mob",
		area: "karte-navigacija",
		term: "MOB gomb",
		definition:
			"A GPS gombja, ha a készüléken van ilyen. Megjelöli azt a helyet, ahol valaki a tengerbe esett. Ember a vízben manőver során nyomd meg.",
		lesson: "covjek-u-moru",
	},
	{
		id: "sestar",
		area: "karte-navigacija",
		term: "körző",
		definition:
			"Kétágú eszköz térképi távolságméréshez. A körző hegyét tedd az indulási és a célpontra, majd a nyílását vidd át a szélességi skálára.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "dva-trokuta",
		area: "karte-navigacija",
		term: "két térképvonalzó",
		definition:
			"Két eszköz az útirány térképről való leolvasásához. Az egyik élét helyezd az útirány vonalára, a másik segítségével pedig csúsztasd el elfordítás nélkül, amíg az él a tájolórózsa középpontján át nem megy. A szöget a rózsa szélén olvasd le.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-kompasa",
		area: "karte-navigacija",
		term: "tájolórózsa",
		aka: ["rózsa", "iránytűrózsa"],
		definition:
			"Kör 0°-tól 360°-ig terjedő beosztással, a térképen és az iránytűben. A térképen ezen olvasod le az útirányt. Az iránytűben a lebegő rózsa 0°-a az iránytű szerinti észak felé mutat.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-vjetrova",
		area: "karte-navigacija",
		term: "szélrózsa",
		definition:
			"Az égtájakat mutató kör. Minden iránynál az onnan fújó szél neve szerepel, például NE felől a bura, SE felől a jugo.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "kurs",
		area: "karte-navigacija",
		term: "útirány",
		definition:
			"Az észak és a kishajó orra által bezárt szög, 0°-tól 360°-ig, az óramutató járásával megegyezően. Az iránytűvel tartod, a térképre berajzolod.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "pravi-kurs",
		area: "karte-navigacija",
		term: "valódi útirány",
		aka: ["Kp"],
		definition:
			"A valódi északtól mért útirány, amelyet a térképre rajzolsz. Ha kivonod belőle a mágneses elhajlást, megkapod a mágneses útirányt.",
		lesson: "magnetski-kompas",
	},
	{
		id: "magnetski-kurs",
		area: "karte-navigacija",
		term: "mágneses útirány",
		aka: ["Km"],
		definition:
			"A mágneses északtól mért útirány: a valódi útirány a mágneses elhajlás kivonása után. Ha ebből kivonod a deviációt, megkapod az iránytű szerinti útirányt.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kompasni-kurs",
		area: "karte-navigacija",
		term: "iránytű szerinti útirány",
		aka: ["Kk"],
		definition:
			"Az iránytűn követett útirány: a mágneses útirány a deviáció kivonása után. Az iránytűről a térképre átváltáskor összeadsz: Kp = Kk + deviáció + mágneses elhajlás.",
		lesson: "magnetski-kompas",
	},
	{
		id: "povratni-kurs",
		area: "karte-navigacija",
		term: "ellenirány",
		definition:
			"Az eredeti útiránnyal ellentétes, attól 180°-kal eltérő útirány. Adj hozzá vagy vonj le 180°-ot. A sziget felé 070°, visszafelé 250°.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "azimut",
		area: "karte-navigacija",
		term: "irányszög",
		definition:
			"Az észak és egy objektum, például egy világítótorony iránya közötti szög. Az óramutató járásával megegyezően 0°-tól 360°-ig mérjük. Iránytűvel vagy radarral mérheted meg.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "istovremeno-opazanje",
		area: "karte-navigacija",
		term: "egyidejű észlelés",
		aka: ["egyidejű irányszögek", "két irányszög"],
		definition:
			"Helyzetmeghatározás: egyszerre megméred két vagy több objektum irányszögét, és az objektumoktól induló vonalként berajzolod őket. A helyzeted a vonalak metszéspontja.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "pravilo-45-i-90",
		area: "karte-navigacija",
		term: "45°-os és 90°-os szabály",
		aka: ["először 45°-os, majd 90°-os orrszög"],
		definition:
			"Amikor az objektum először 45°-os orrszögben, később pontosan oldalt (90°) van, az objektum oldalt mért távolsága megegyezik a két észlelés közötti megtett úttal.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "zbrojena-pozicija",
		area: "karte-navigacija",
		term: "számított helyzet",
		definition:
			"Az utolsó biztos helyzetből, az útirányból és a megtett útból (sebesség × idő) számított helyzet. Tudnod kell kiszámítani, ha meghibásodik a GPS.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "procijenjena-pozicija",
		area: "karte-navigacija",
		term: "becsült helyzet",
		definition:
			"A szél és az áramlás hatásával korrigált számított helyzet. Mindkettő eltérítheti a kishajót az útirányától.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "varijacija",
		area: "karte-navigacija",
		term: "mágneses elhajlás",
		definition:
			"A Föld okozta iránytűhiba. A mágneses és a valódi észak eltér. Értéke a térképen a tájolórózsa mellett látható. A keleti pozitív, a nyugati negatív.",
		lesson: "magnetski-kompas",
	},
	{
		id: "devijacija",
		area: "karte-navigacija",
		term: "deviáció",
		definition:
			"A kishajó motorja, vas alkatrészei és elektromos berendezései által okozott iránytűhiba. Az útiránnyal változik. A keleti pozitív, a nyugati negatív.",
		lesson: "magnetski-kompas",
	},
	{
		id: "tablica-devijacije",
		area: "karte-navigacija",
		term: "deviációs táblázat",
		definition:
			"A táblázat a kishajó deviációját adja meg az egyes útirányoknál, mert a deviáció az útiránnyal változik. Az iránytű mellé tett mobil vagy vas okozta eltérést a táblázat nem veszi figyelembe.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kotao-kompasa",
		area: "karte-navigacija",
		term: "iránytűház",
		aka: ["ház"],
		definition:
			"Nem mágneses anyagból készült, folyadékkal (desztillált vízzel és alkohollal) megtöltött tartály. Benne lebeg a mágnesrudakkal ellátott iránytűrózsa.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kardanski-ovjes",
		area: "karte-navigacija",
		term: "kardánfelfüggesztés",
		definition:
			"Az iránytűház felfüggesztése. Ennek köszönhetően a rózsa a kishajó ringásakor is vízszintes marad.",
		lesson: "magnetski-kompas",
	},
	{
		id: "pramcanica",
		area: "karte-navigacija",
		term: "irányvonal",
		definition:
			"Az iránytűház rovátkája, amely alatt a rózsán leolvashatod az aktuális útirányt.",
		lesson: "magnetski-kompas",
	},
	{
		id: "zanos",
		area: "karte-navigacija",
		term: "elsodródás",
		definition:
			"A kishajó oldalirányú eltérése az útiránytól szél vagy áramlás miatt. Az oldalirányú szél vagy áramlás elsodor, az orr felől érkező lassít, a far felől érkező gyorsít.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "smjer-vjetra-i-struje",
		area: "karte-navigacija",
		term: "a szél és az áramlás iránya",
		definition:
			"A szelet arról az irányról nevezzük el, ahonnan fúj, az áramlást pedig arról, amerre halad. Az északi szél észak felől érkezik, az északi áramlás észak felé tart.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "strane-svijeta",
		area: "karte-navigacija",
		term: "égtájak",
		aka: ["fő irányok", "észak", "kelet", "dél", "nyugat"],
		definition:
			"A négy fő irány az óramutató járásával megegyezően: észak N (0°), kelet E (90°), dél S (180°) és nyugat W (270°). Négy negyedre osztják a kört.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "podmorski-kabel",
		area: "karte-navigacija",
		term: "tenger alatti kábel",
		definition:
			"Kábel (elektromos vagy telefonvezeték) a tengerfenéken. A térképen hullámos bíbor (magenta) vonal. Fölötte tilos horgonyozni és vonóhálóval halászni.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "podmorski-cjevovod",
		area: "karte-navigacija",
		term: "tenger alatti csővezeték",
		definition:
			"Víz-, gáz- vagy szennyvízvezeték a tengerfenéken. A térképen szaggatott magenta vonal felirattal, például Oil vagy Gas. Fölötte tilos horgonyozni.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "znak-zabrane-sidrenja",
		area: "karte-navigacija",
		term: "horgonyzási tilalom jele",
		definition:
			"A térképen áthúzott horgony szaggatott vonallal határolt területen. Ugyanezt jelenti a parton a fejjel lefelé fordított fekete horgony fehér táblán ott, ahol a kábel vagy a csővezeték a tengerbe lép.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "brzinomjer",
		area: "karte-navigacija",
		term: "sebességmérő",
		aka: ["log"],
		definition:
			"A hajótest mellett eláramló vizet mérő eszköz. A vízhez viszonyított sebességet mutatja.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "gps",
		area: "karte-navigacija",
		term: "GPS",
		aka: ["GNSS"],
		definition:
			"Nagyjából harminc műhold jelein alapuló rendszer, amely megadja a helyzetet, az időt és a fenékhez viszonyított sebességet. Meghibásodhat, ezért legyen nálad papírtérkép.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "radar",
		area: "karte-navigacija",
		term: "radar",
		definition:
			"Rádióhullámokat kibocsátó és a visszaverődő jeleket érzékelő eszköz. A partot és a járműveket, valamint az irányszögüket és távolságukat mutatja ködben és éjszaka is. Rossz látási viszonyok esetén a leghasznosabb.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "elektronicka-karta",
		area: "karte-navigacija",
		term: "elektronikus térkép",
		aka: ["ENC", "ECDIS"],
		definition:
			"Képernyőn megjelenő térkép, amely valós időben mutatja a helyzeted. A papírtérképhez hasonlóan rendszeresen frissítsd. Papírtérképet is tarts magadnál.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "merkatorova-projekcija",
		area: "karte-navigacija",
		term: "Mercator-vetület",
		definition:
			"Térképvetület, amelyen a hosszúsági és szélességi körök egyenesek, és derékszögben metszik egymást. Az állandó útirányt így egyenessel rajzolhatod be. A horvát tengeri térképek ezt a vetületet használják.",
		lesson: "pomorska-karta",
	},
];

export default translation;
