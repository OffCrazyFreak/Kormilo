import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "balisaza",
		area: "plovne-oznake",
		term: "hajózási jelzőrendszer",
		definition:
			"Tengeri jelzések rendszere: bóják, oszlopok, fények és világítótornyok. Mutatják a hajózóutat, a veszélyeket és a tájékozódási pontokat.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala",
		area: "plovne-oznake",
		term: "IALA",
		definition:
			"A világítótorony-szolgálatok nemzetközi szervezete, amely összehangolja a tengeri jelzések szabályait. A világot két régióra, A-ra és B-re osztja.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-a",
		area: "plovne-oznake",
		term: "IALA A régió",
		definition:
			"A világnak az a része (Európa, Adria), ahol a hajózóút bal oldala piros, jobb oldala zöld. Az Adria az A régióban van.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-b",
		area: "plovne-oznake",
		term: "IALA B régió",
		definition:
			"A világnak az a része (Amerika, Japán, Korea, Fülöp-szigetek), ahol a színek felcserélődnek: balra zöld, jobbra piros. Az Adrián az A régió szabályai érvényesek.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plovna-oznaka",
		area: "plovne-oznake",
		term: "hajózási jelzés",
		aka: ["jelzés"],
		definition:
			"Tengeri jelzés (bója, oszlop, fény), amely a hajózóutat, egy veszélyt vagy egy tájékozódási pontot jelöl. Hat típusa van: oldaljel, égtájjel, elszigetelt veszély jele, biztonságos víz jele, különleges jel és új veszély jele.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plutaca",
		area: "plovne-oznake",
		term: "bója",
		definition:
			"A fenékhez horgonyzott úszó jelzés. A bójákon kívül oszlopra vagy rúdra helyezett jelek és világítótornyok is vannak.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "lateralna-oznaka",
		area: "plovne-oznake",
		term: "oldaljel",
		definition:
			"A csatorna, az átjáró vagy a kikötőbejárat bal vagy jobb oldalát mutató jel. Az oldalakat a jelölési irány szerint, a tenger felől a kikötő felé nézve értjük.",
		lesson: "lateralne-oznake",
	},
	{
		id: "lijeva-oznaka",
		area: "plovne-oznake",
		term: "bal oldali jel",
		aka: ["piros jel"],
		definition:
			"A hajózóút bal oldaljele: piros, a tetején piros hengerrel és piros fénnyel. Behajózáskor a bal oldaladon hagyod.",
		lesson: "lateralne-oznake",
	},
	{
		id: "desna-oznaka",
		area: "plovne-oznake",
		term: "jobb oldali jel",
		aka: ["zöld jel"],
		definition:
			"A hajózóút jobb oldaljele: zöld, a tetején felfelé mutató zöld kúppal és zöld fénnyel. Behajózáskor a jobb oldaladon hagyod.",
		lesson: "lateralne-oznake",
	},
	{
		id: "smjer-oznacavanja",
		area: "plovne-oznake",
		term: "jelölési irány",
		definition:
			"A tenger felől a kikötő felé mutató irány. Ez adja meg, melyik a bal, és melyik a jobb oldal: behajózáskor a piros balra van, kihajózáskor fordítva.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-valjak",
		area: "plovne-oznake",
		term: "henger (csúcsjel)",
		aka: ["cilinder"],
		definition:
			"Henger alakú csúcsjel. A piros henger a bal oldaljel tetején van.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-stozac",
		area: "plovne-oznake",
		term: "kúp (csúcsjel)",
		aka: ["kúp alakú jel"],
		definition:
			"Kúp alakú csúcsjel. A jobb oldaljelen felfelé mutató zöld kúp áll, az égtájjeleken pedig két fekete kúp van.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak",
		area: "plovne-oznake",
		term: "csúcsjel",
		definition:
			"A jelzés tetején látható forma (henger, kúp, gömb, X vagy kereszt), amely nappal mutatja a jelzés típusát.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "racvanje-kanala",
		area: "plovne-oznake",
		term: "csatornaelágazás",
		aka: ["főcsatorna"],
		definition:
			"Az a hely, ahol a csatorna kettéválik. Piros jel zöld sávval: a főcsatorna jobbra van. Zöld jel piros sávval: a főcsatorna balra van. A fény ritmusa Fl(2+1).",
		lesson: "lateralne-oznake",
	},
	{
		id: "kardinalna-oznaka",
		area: "plovne-oznake",
		term: "égtájjel",
		definition:
			"Veszély mellett álló fekete-sárga jel, amely megmutatja, melyik oldalon biztonságos a víz. Nevét az elhaladás oldaláról kapja, a tetején két fekete kúp van.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "sjeverna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "északi égtájjel",
		aka: ["északi jel"],
		definition:
			"Felül fekete, alul sárga, mindkét kúp felfelé mutat. Északra haladj el tőle. A fehér fény megszakítás nélkül gyorsan villan (Q vagy VQ).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "istocna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "keleti égtájjel",
		aka: ["keleti jel"],
		definition:
			"Fekete, sárga sáv, fekete. A kúpok talpa összeér. Keletre haladj el tőle. A fehér fény hármat villan, mint a 3-as az óralapon (VQ(3) 5s vagy Q(3) 10s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "juzna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "déli égtájjel",
		aka: ["déli jel"],
		definition:
			"Felül sárga, alul fekete, mindkét kúp lefelé mutat. Délre haladj el tőle. A fehér fény hat rövidet és egy hosszút villan, mint a 6-os az óralapon.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "zapadna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "nyugati égtájjel",
		aka: ["nyugati jel"],
		definition:
			"Sárga, fekete sáv, sárga. A kúpok csúcsa összeér. Nyugatra haladj el tőle. A fehér fény kilencet villan, mint a 9-es az óralapon (VQ(9) 10s vagy Q(9) 15s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "usamljena-opasnost",
		area: "plovne-oznake",
		term: "elszigetelt veszély",
		aka: ["két fekete gömb"],
		definition:
			"Kis, hajózható vízzel körülvett veszély jele. Fekete, piros sávokkal, a tetején két fekete gömbbel. A fehér fény ritmusa Fl(2). Tarts tőle távolságot.",
		lesson: "ostale-oznake",
	},
	{
		id: "sigurne-vode",
		area: "plovne-oznake",
		term: "biztonságos vizek",
		aka: ["biztonságos víz"],
		definition:
			"Függőleges piros-fehér sávos jel, a tetején piros gömbbel. A körülötte lévő víz biztonságosan hajózható. A fehér fény ritmusa Iso, Oc, 10 másodpercenként hosszú villanás vagy Mo(A).",
		lesson: "ostale-oznake",
	},
	{
		id: "posebna-oznaka",
		area: "plovne-oznake",
		term: "különleges jel",
		aka: ["sárga X"],
		definition:
			"Bármilyen alakú sárga jelzés, a tetején sárga X-szel. Különleges rendeltetésű területet jelöl. A sárga fény ritmusa megkülönböztethető a többi jelzés fehér fényétől.",
		lesson: "ostale-oznake",
	},
	{
		id: "nova-opasnost",
		area: "plovne-oznake",
		term: "új veszély",
		aka: ["sárga álló kereszt"],
		definition:
			"A térképeken még nem szereplő veszély jele, gyakran friss hajóroncsnál. Függőleges kék-sárga sávjai és a tetején sárga álló keresztje van. Nagy ívben kerüld el.",
		lesson: "ostale-oznake",
	},
	{
		id: "svjetionik",
		area: "plovne-oznake",
		term: "világítótorony",
		definition:
			"Torony fénnyel, amelyet éjszaka a színéről és a ritmusáról ismersz fel. Ha két világítótornyot összetévesztesz, tévesen határozhatod meg a helyzeted.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "karakteristika-svjetla",
		area: "plovne-oznake",
		term: "fényjellemző",
		aka: ["fényritmus", "ritmus"],
		definition:
			"A fény színe és ritmusa, amelyről éjjel felismered. A térképen a sorrend: szín, ritmus, periódus, magasság, hatótávolság.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zapis-svjetla",
		area: "plovne-oznake",
		term: "fényjelölés",
		definition:
			"Betűk és számok sora a térkép fényjele mellett. A B C Bl(2) 8s 14m 12-9M jelentése: fehér és piros fény, kettes villanáscsoportok 8 másodpercenként, 14 m magasan, 12 és 9 mérföldes hatótávolsággal.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "boje-svjetla",
		area: "plovne-oznake",
		term: "a fény színei a térképen",
		aka: ["B", "C", "Z", "Ž"],
		definition:
			"A horvát térképeken a fény melletti betűk jelentése: B fehér, C piros, Z zöld, Ž sárga. A B C például fehér és piros fényt jelöl különböző szektorokban.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "stalno-svjetlo",
		area: "plovne-oznake",
		term: "folyamatos fény",
		aka: ["F"],
		definition:
			"A fény megszakítás nélkül világít. A térképen az F betű jelöli.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bljesak",
		area: "plovne-oznake",
		term: "villanás",
		aka: ["Bl", "Fl"],
		definition:
			"A fény rövidebb ideig látható, mint a sötét szakasz, percenként 50-nél kevesebb villanással. A horvát térképeken Bl, nemzetközileg Fl. Például az Fl(4) négyes villanáscsoport.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "dugi-bljesak",
		area: "plovne-oznake",
		term: "hosszú villanás",
		aka: ["DBl", "LFl"],
		definition:
			"Legalább 2 másodpercig tartó villanás. A horvát térképeken DBl, nemzetközileg LFl. A déli égtájjel és a biztonságos víz jele is adhat hosszú villanást.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "prekidno-svjetlo",
		area: "plovne-oznake",
		term: "megszakított fény",
		aka: ["Pk", "Oc"],
		definition:
			"A világos szakasz hosszabb a sötét szakasznál. A horvát térképeken Pk, nemzetközileg Oc. Villanófénynél a sötét szakasz tart tovább.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "izofazno-svjetlo",
		area: "plovne-oznake",
		term: "egyenlő ütemű fény",
		aka: ["Izo", "Iso"],
		definition:
			"A világos és sötét szakasz hossza azonos. A horvát térképeken Izo, nemzetközileg Iso jelöli.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "brzi-bljesak",
		area: "plovne-oznake",
		term: "gyors villanás",
		aka: ["K", "Q"],
		definition:
			"Percenként 50 és 79 közötti villanás. A horvát térképeken K, nemzetközileg Q. Az égtájjelek fénye gyorsan villan.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "vrlo-brzi-bljesak",
		area: "plovne-oznake",
		term: "igen gyors villanás",
		aka: ["VK", "VQ"],
		definition:
			"Percenként 80 és 159 közötti villanás, a gyors villanásnál sűrűbb ütemben. A horvát térképeken VK, nemzetközileg VQ.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "morseovo-slovo-a",
		area: "plovne-oznake",
		term: "Morse-féle A betű",
		aka: ["Mo(A)"],
		definition:
			"A fény az A betű Morse-jelét villogja: rövid, hosszú. A biztonságos víz jelének egyik ritmusa az Iso, az Oc és a 10 másodpercenkénti hosszú villanás mellett.",
		lesson: "ostale-oznake",
	},
	{
		id: "grupa-bljeskova",
		area: "plovne-oznake",
		term: "villanáscsoport",
		aka: ["villanások csoportja", "Fl(2)", "Fl(2+1)"],
		definition:
			"Csoportos villanások: a zárójelben lévő szám az egymást követő villanások száma. Az Fl(2) például két villanás. Az Fl(2+1) két villanás, majd egy. Ez a csatornaelágazás ritmusa.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "period-svjetla",
		area: "plovne-oznake",
		term: "fényperiódus",
		definition:
			"Az az idő másodpercben, amely után a ritmus megismétlődik. A 8s jelölés azt jelenti, hogy a villanáscsoport 8 másodpercenként ismétlődik.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "visina-svjetla",
		area: "plovne-oznake",
		term: "fénymagasság",
		definition:
			"A fény tengerszint feletti magassága méterben. A 14m jelölés 14 méteres magasságot jelent.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "domet-svjetla",
		area: "plovne-oznake",
		term: "a fény hatótávolsága",
		definition:
			"Az a tengeri mérföldben (M) mért távolság, ameddig a fény látható. A 12-9M jelölésnél a fehér fény 12, a piros 9 mérföldről látszik.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "obojeni-sektor",
		area: "plovne-oznake",
		term: "színes fényszektor",
		definition:
			"A fény körüli kör egy része, ahol a fény más színű, legtöbbször piros. A piros szektor általában sekély vizet és sziklákat fed. Nézd meg a térképen, mi van benne, és merre vezet a biztonságos út.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bijeli-sektor",
		area: "plovne-oznake",
		term: "fehér fényszektor",
		definition:
			"Az a szektor, amelyben a fény fehér. Leggyakrabban a biztonságos megközelítést mutatja. Ha a fény színe megváltozik, elhagyod a szektort. Ellenőrizd a helyzeted a térképen, és szükség esetén térj vissza a fehér szektorba.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zatamnjenje",
		area: "plovne-oznake",
		term: "sötét szektor",
		aka: ["Pot"],
		definition:
			"Az a szektor, amelyben a fény egyáltalán nem látszik. A horvát térképeken a Pot rövidítés jelöli.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "racon",
		area: "plovne-oznake",
		term: "racon",
		definition:
			"Radarválaszadó a jelzésen. Amikor radarjel éri, Morse-jel jelenik meg a radar képernyőjén. Új veszélynél ez lehet a D betű.",
		lesson: "ostale-oznake",
	},
	{
		id: "lucka-svjetla",
		area: "plovne-oznake",
		term: "kikötői fények",
		definition:
			"A kikötő bejáratánál a hullámtörőkön lévő fények. A tenger felől nézve a bal oldali hullámtörőn piros, a jobb oldalin zöld fény látszik. A kettő között hajózz be.",
		lesson: "lateralne-oznake",
	},
];

export default translation;
