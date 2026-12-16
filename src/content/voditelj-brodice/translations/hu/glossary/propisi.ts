import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "plovilo",
		area: "propisi",
		term: "vízi jármű",
		aka: ["hajózó jármű"],
		definition:
			"A hajózásra szolgáló úszó járművek gyűjtőneve, az evezős csónaktól a hajóig. A tengeri csónak, a jacht és a hajó egyaránt vízi jármű.",
		lesson: "pojmovi",
	},
	{
		id: "brodica",
		area: "propisi",
		term: "tengeri csónak",
		definition:
			"Tengeri jármű, amely legfeljebb 12 utast szállíthat. A hajótest hossza nagyobb mint 2,5 m és legfeljebb 15 m, vagy a motorok összteljesítménye meghaladja az 5 kW-ot.",
		lesson: "pojmovi",
	},
	{
		id: "jahta",
		area: "propisi",
		term: "jacht",
		definition:
			"15 m-nél hosszabb sport- vagy szabadidős jármű, hosszabb tengeri tartózkodásra. A bérelt jármű is ide tartozik. A legénységen felül legfeljebb 12 utast vihet.",
		lesson: "pojmovi",
	},
	{
		id: "brod",
		area: "propisi",
		term: "hajó",
		definition:
			"15 m-nél hosszabb vagy több mint 12 utas szállítására jogosult jármű, például személyszállító, teher- vagy halászhajó. A tengeri csónak és a jacht külön kategória.",
		lesson: "pojmovi",
	},
	{
		id: "camac",
		area: "propisi",
		term: "belvízi csónak",
		definition:
			"Kizárólag belvízi hajózásra alkalmas jármű, például folyóra vagy tóra. A belvízi csónakokat is a Pravilnik o brodicama, čamcima i jahtama szabályozza.",
	},
	{
		id: "brodica-za-osobne-potrebe",
		area: "propisi",
		term: "magánhasználatú csónak",
		aka: ["magáncélú csónak"],
		definition:
			"Üzleti cél nélkül, sportolásra és szabadidőre használt csónak. Az A és B kategóriás jogosultságok erre a csónaktípusra vonatkoznak.",
		lesson: "pojmovi",
	},
	{
		id: "brodica-za-gospodarske-namjene",
		area: "propisi",
		term: "üzleti célú csónak",
		aka: ["kereskedelmi célú csónak"],
		definition:
			"Bevételszerzésre használt csónak: utas- vagy áruszállítás, halászat, munkavégzés vagy bérbeadás céljára. Jelzésében a szám szerepel először, majd a kikötő betűi, például 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "javna-brodica",
		area: "propisi",
		term: "közcélú csónak",
		aka: ["közfeladatot ellátó csónak"],
		definition:
			"Állami intézmény, például a rendőrség vagy a kapitányság által használt csónak. A jelzése RH-val kezdődik, például RH 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "motorno-plovilo",
		area: "propisi",
		term: "motoros jármű",
		definition:
			"Motorral hajtott jármű. A motorral haladó vitorlás akkor is motoros járműnek számít, ha a vitorlái fent vannak.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "jedrilica",
		area: "propisi",
		term: "vitorlás",
		aka: ["vitorlás hajó", "vitorlával haladó jármű"],
		definition:
			"Kizárólag vitorlával haladó jármű. Éjszaka oldal- és tatfényt visel, fehér árbocfényt nem.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "jedrilica-na-motor",
		area: "propisi",
		term: "motorral haladó vitorlás",
		aka: ["motoros vitorlás"],
		definition:
			"Vitorlás, amelyet motor hajt, akár felvont vitorlákkal. Motoros járműnek számít, és árbocfényt visel. Nappal felvont vitorlákkal fekete kúpot mutat, csúcsával lefelé.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "camac-na-vesla",
		area: "propisi",
		term: "evezős csónak",
		aka: ["evezős vízi jármű", "evezős tengeri csónak"],
		definition:
			"Evezővel hajtott jármű. Viselheti a vitorlás fényeit. Ha nincsenek ilyen fényei, tarts kéznél fehér lámpát, hogy időben felmutathasd.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "gliser",
		area: "propisi",
		term: "sikló motorcsónak",
		definition:
			"A motorja annyira kiemeli a vízből, hogy a tenger felszínén siklik. Sikló hajóteste van. A vízkiszorításos test ezzel szemben áthalad a vízen.",
		lesson: "pojmovi",
	},
	{
		id: "glisiranje",
		area: "propisi",
		term: "siklás",
		definition:
			"A csónak kiemelkedik, és a tenger felszínén siklik. Motorcsónakkal és vízi robogóval csak a parttól 300 m-nél távolabb, engedélyezett helyen haladhatsz így.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "skuter",
		area: "propisi",
		term: "vízi robogó",
		aka: ["jet ski", "vízsugárhajtású személyi vízi jármű", "vízi motor"],
		definition:
			"4 m-nél rövidebb, sugárszivattyúval hajtott csónak, amelyen a vezető ül, áll vagy térdel. Csak a IIIc hajózási körzetben közlekedhet.",
		lesson: "pojmovi",
	},
	{
		id: "pasara",
		area: "propisi",
		term: "pasara",
		definition:
			"Egyenesen levágott, fartükrös tatú és hegyes orrú hagyományos csónak. Gyakran használják kirándulásra.",
		lesson: "tipovi-brodica",
	},
	{
		id: "gajeta",
		area: "propisi",
		term: "gajeta",
		definition:
			"Széles, stabil, hagyományos halászcsónak, hegyes orral és hegyes tattal.",
		lesson: "tipovi-brodica",
	},
	{
		id: "guc",
		area: "propisi",
		term: "guc",
		definition:
			"A gajetához hasonló hagyományos csónak, valamivel keskenyebb. A gajetát hegyes orráról és tatjáról ismerheted fel.",
		lesson: "tipovi-brodica",
	},
	{
		id: "leut",
		area: "propisi",
		term: "leut",
		definition:
			"Hagyományos csónak hegyes orral és tattal, az orron kiálló nyúlvánnyal (rilo).",
		lesson: "tipovi-brodica",
	},
	{
		id: "batana",
		area: "propisi",
		term: "batana",
		definition:
			"Hagyományos kis halászcsónak, amelyet lapos fenekéről és egyenes tatjáról ismerhetsz fel.",
		lesson: "tipovi-brodica",
	},
	{
		id: "tegljac",
		area: "propisi",
		term: "vontatóhajó",
		definition:
			"Más vízi járművet vagy tárgyat vontató hajó. Éjszaka két függőlegesen elhelyezett árbocfényt mutat, 200 m-nél hosszabb vontatmánynál hármat, valamint egy sárga vontatófényt.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "tegalj",
		area: "propisi",
		term: "vontatmány",
		definition:
			"A vontatóhajó által vontatott jármű vagy tárgy. Oldal- és tatfényt visel. Nappal kettős kúpot is mutat, ha a vontató tatjától a vontatmány végéig a távolság meghaladja a 200 m-t.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ministarstvo-mora-prometa-i-infrastrukture",
		area: "propisi",
		term: "Ministarstvo mora, prometa i infrastrukture",
		aka: ["MMPI", "minisztérium"],
		definition:
			"Az előírásokat megalkotó és a vizsgákat megszervező állami szerv. A csónakvezetői vizsgát a minisztériumnál Zágrábban teheted le.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "lucka-kapetanija",
		area: "propisi",
		term: "kikötőkapitányság",
		aka: ["kapitányság"],
		definition:
			"Nyolc kikötőben működő hivatal (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik). Lajstromozza és szemlézi a csónakokat, ellenőrzi a hajózást, és fogadja a rendkívüli események bejelentéseit.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "ispostava",
		area: "propisi",
		term: "kirendeltség",
		aka: ["a kikötőkapitányság kirendeltsége"],
		definition:
			"A kikötőkapitányság helyi irodája. A kapitánysággal együtt lajstromozza és szemlézi a csónakokat, ellenőrzi a hajózást, és fogadja a rendkívüli események bejelentéseit.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "inspektor-sigurnosti-plovidbe",
		area: "propisi",
		term: "hajózásbiztonsági ellenőr",
		aka: ["a kapitányság ellenőre"],
		definition:
			"A kikötőkapitányság tisztviselője, aki a tengeren ellenőrzi a csónakokat. Megvizsgálhatja a csónakot, a felszerelést, az okmányokat és a legénységet, határidőt szabhat a hiányosságok rendezésére, és megtilthatja a hajózást.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "upravitelj-luke",
		area: "propisi",
		term: "kikötőüzemeltető",
		aka: ["a kikötőt üzemeltető szerv", "kikötői hatóság"],
		definition:
			"A kikötőt működtető szerv, például a kikötői hatóság vagy a koncessziós üzemeltető. Betartatja a kikötői rendet. A rendet a kikötőkapitányság ellenőrzi.",
		lesson: "red-u-lukama",
	},
	{
		id: "plovput",
		area: "propisi",
		term: "Plovput",
		definition:
			"Spliti székhelyű horvát szervezet, amely a tengeri hajózási jelzéseket kihelyezi és karbantartja. A Split radio, Rijeka radio és Dubrovnik radio parti állomásokat is üzemelteti.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "hrvatski-hidrografski-institut",
		area: "propisi",
		term: "Hrvatski hidrografski institut",
		aka: ["HHI"],
		definition:
			"Spliti intézet, amely a horvát tengeri térképeket és hajózási kézikönyveket adja ki.",
		lesson: "pomorska-karta",
	},
	{
		id: "hakom",
		area: "propisi",
		term: "HAKOM",
		aka: ["Hrvatska regulatorna agencija za mrežne djelatnosti"],
		definition:
			"A hajón használt rádióállomások engedélyét kiadó hatóság. Az engedély a hajó vagy a rádióállomás nyilvántartásból való törléséig érvényes.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "hrvatski-registar-brodova",
		area: "propisi",
		term: "Hrvatski registar brodova",
		aka: ["HRB"],
		definition:
			"Spliti intézmény, amely a jachtokat szemlézi, és kiadja a hajózási alkalmassági bizonyítványt.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "narodne-novine",
		area: "propisi",
		term: "Narodne novine",
		aka: ["NN", "hivatalos közlöny"],
		definition:
			"A Horvát Köztársaság hivatalos közlönye, amelyben a törvényeket és szabályzatokat közzéteszik. Az NN 13/20 a 2020-as év 13. számát jelenti.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pomorski-zakonik",
		area: "propisi",
		term: "Pomorski zakonik",
		definition:
			"A tengerre és hajózásra vonatkozó fő horvát törvény. Erre épülnek a hajózás szabályait részletező szabályzatok.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-i-jahtama",
		area: "propisi",
		term: "Pravilnik o brodicama i jahtama",
		definition:
			"A régi szabályzat (NN 27/05 és módosításai). Továbbra is érvényes a legénységről szóló része, benne az A, B és C kategóriával, a vizsgafeltételekkel és a vizsgaanyaggal.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-camcima-i-jahtama",
		area: "propisi",
		term: "Pravilnik o brodicama, čamcima i jahtama",
		definition:
			"Hatályos szabályzat (NN 13/20, módosítása NN 52/20) a műszaki előírásokról, a hajózási körzetekről, a lajstromozásról, a szemlékről és a felszerelésről. 2020. 02. 01. óta érvényes.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sustavu-obiljezavanja-plovnih-putova",
		area: "propisi",
		term: "Pravilnik o sustavu obilježavanja plovnih putova",
		aka: [
			"Pravilnik o sustavu obilježavanja plovnih putova i objektima sigurnosti plovidbe",
		],
		definition:
			"A hajóutak jelölésére vonatkozó szabályzat (NN 39/20). Például a hidak jelölését is ez írja elő.",
		lesson: "lateralne-oznake",
	},
	{
		id: "uvjerenje-o-osposobljenosti-za-voditelja-brodice",
		area: "propisi",
		term: "csónakvezetői képesítési okmány",
		aka: ["engedély", "a csónakvezető okmánya"],
		definition:
			"A csónak vezetésére jogosító okmányod. Tartsd a fedélzeten a lajstromokmánnyal együtt. Nélküle hajózni szabálysértés.",
		lesson: "isprave-i-upis",
	},
	{
		id: "voditelj-brodice",
		area: "propisi",
		term: "csónakvezető",
		definition:
			"A csónakot irányító személy, akinek A, B vagy C kategóriás képesítése van. A kategória határozza meg, melyik csónakot vezetheti, és meddig hajózhat.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "ispit-za-voditelja-brodice",
		area: "propisi",
		term: "csónakvezetői vizsga",
		definition:
			"Szóbeli vizsga háromtagú vizsgabizottság előtt. Az A kategóriában egy, a B kategóriában öt vizsgatárgy van. A vizsgán nem kell csónakot vezetned.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "povjerenstvo",
		area: "propisi",
		term: "bizottság",
		aka: ["vizsgabizottság"],
		definition:
			"Háromtagú testület, amely a szóbeli vizsgán kikérdez. A vizsga után rögtön közli veled az eredményt.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "zadovoljio",
		area: "propisi",
		term: "megfelelt",
		aka: ["nem felelt meg"],
		definition:
			'Egy vizsgatárgy minősítése: "megfelelt" vagy "nem felelt meg". A vizsga akkor sikeres, ha minden tárgyból megfeleltél.',
		lesson: "kako-do-dozvole",
	},
	{
		id: "upisni-list-brodice",
		area: "propisi",
		term: "a csónak lajstromokmánya",
		aka: ["lajstromokmány"],
		definition:
			"A csónak személyi igazolványa. Szerepel benne a rendeltetés, a hossz, a motor, a fedélzeten tartózkodók legnagyobb száma és a hajózási körzet. Hajózáskor legyen a fedélzeten.",
		lesson: "isprave-i-upis",
	},
	{
		id: "upis-brodice",
		area: "propisi",
		term: "a csónak lajstromozása",
		aka: ["csónaklajstrom", "lajstromozás"],
		definition:
			"A kapitányság bejegyzi a csónakot a lajstromba. Kötelező, ha a csónak 2,5 m-nél hosszabb vagy 5 kW-nál erősebb motorú, és a tulajdonosnak Horvátországban van a lakóhelye vagy a székhelye.",
		lesson: "isprave-i-upis",
	},
	{
		id: "luka-upisa",
		area: "propisi",
		term: "nyilvántartó kikötő",
		definition:
			"A kikötő, ahol a csónakot lajstromozták. Betűi a csónak jelzésének részei, például az ST az ST 123456 jelzésben.",
		lesson: "isprave-i-upis",
	},
	{
		id: "nib",
		area: "propisi",
		term: "NIB",
		aka: ["a csónak nemzeti azonosítószáma"],
		definition:
			"A csónak nemzeti azonosítószáma. A csónak jelzésének része, például az 123456 az ST 123456 jelzésben.",
		lesson: "isprave-i-upis",
	},
	{
		id: "oznaka-brodice",
		area: "propisi",
		term: "a csónak jelzése",
		definition:
			"A nyilvántartó kikötő betűi és a NIB. Magáncsónaknál ST 123456, üzleti célúnál 123456 ST, közcélúnál RH 123456 ST.",
		lesson: "isprave-i-upis",
	},
	{
		id: "polica-obveznog-osiguranja-od-odgovornosti",
		area: "propisi",
		term: "kötelező felelősségbiztosítási kötvény",
		aka: ["felelősségbiztosítás"],
		definition:
			"15 kW-nál erősebb motorral felszerelt csónakra kötelező biztosítás. A másoknak a csónakkal okozott károkat fedezi.",
		lesson: "isprave-i-upis",
	},
	{
		id: "podrucje-plovidbe",
		area: "propisi",
		term: "hajózási körzet",
		definition:
			"A tengerrész, ahol hajózhatsz, a legközelebbi parttól mérve. I.: minden tenger, II.: 20 NM-ig, III.: 12 NM-ig, IIIa: 6 NM-ig, IIIb: 3 NM-ig, IIIc: 1 NM-ig, IV.: kikötők és öblök.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "unutarnje-morske-vode",
		area: "propisi",
		term: "belső tengervizek",
		definition:
			"Kikötők, öblök és az apályvonal és az egyenes alapvonal közötti tengerrész. Itt Horvátország szuverenitást gyakorol.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "teritorijalno-more",
		area: "propisi",
		term: "parti tenger",
		definition:
			"Az alapvonaltól számított 12 NM széles tengeri övezet. Horvátország szuverenitást gyakorol felette, a külföldi hajókat megilleti a békés áthaladás joga.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "bruto-tonaza",
		area: "propisi",
		term: "bruttó űrtartalom",
		aka: ["BT"],
		definition:
			"A jármű felméréssel meghatározott űrtartalma. Nincs mértékegysége, csak számmal jelöljük.",
		lesson: "pojmovi",
	},
	{
		id: "osnovni-pregled",
		area: "propisi",
		term: "alapszemle",
		definition:
			"A csónak lajstromozása előtti, szárazföldi szemle. A kapitányság megállapítja, hogy a csónak alkalmas-e a hajózásra.",
		lesson: "pregledi",
	},
	{
		id: "redovni-pregled",
		area: "propisi",
		term: "időszakos szemle",
		definition:
			"Előírt időközönként végzett szemle. A legfeljebb 20 éves csónakoknál az üzleti és közcélúakat 2 évente, a 7 m-nél hosszabb vagy 15 kW-nál erősebb, például vécével vagy gázkonyhával felszerelt magáncsónakokat 5 évente kell vizsgálni.",
		lesson: "pregledi",
	},
	{
		id: "izvanredni-pregled",
		area: "propisi",
		term: "rendkívüli szemle",
		definition:
			"Időszakon kívüli szemle baleset, nagyobb javítás, átalakítás, üzleti célú használatra váltás vagy biztonsági kétség esetén. Baleset után a továbbhajózás előtt kötelező.",
		lesson: "pregledi",
	},
	{
		id: "kategorija-voditelja-brodice",
		area: "propisi",
		term: "csónakvezetői kategória",
		aka: ["A kategória", "B kategória", "C kategória"],
		definition:
			"A jogosultság szintje. A: 15 éves kortól, legfeljebb 7 m és 15 kW, a IIIa és IV. közti körzetekben. B: 16 éves kortól, III. és IV. körzet, jacht 18 m-ig. C: 18 éves kortól, a parttól 12 NM-nél távolabb is.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "putnik",
		area: "propisi",
		term: "utas",
		definition:
			"A járművön tartózkodó minden személy, az egy évnél fiatalabb gyerekek és a rajta dolgozók kivételével. A tengeri csónak legfeljebb 12 utast szállíthat.",
		lesson: "pojmovi",
	},
	{
		id: "gospodarski-pojas",
		area: "propisi",
		term: "gazdasági övezet",
		aka: ["ZERP"],
		definition:
			"A parti tenger külső határától a nyílt tenger felé eső tengerrész. Horvátország itt szuverén jogokat és joghatóságot gyakorol, teljes szuverenitása nincs.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "epikontinentalni-pojas",
		area: "propisi",
		term: "kontinentális talapzat",
		definition:
			"A parti tengeren túli tengerfenék és altalaj. Horvátországnak itt szuverén jogai és joghatósága van.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "neskodljivi-prolazak",
		area: "propisi",
		term: "békés áthaladás",
		definition:
			"A külföldi hajó joga, hogy a horvát parti tengeren a legrövidebb úton, megszakítás és késedelem nélkül áthaladjon. Csak a rendes hajózás részeként, vészhelyzetben, elháríthatatlan körülmény miatt vagy mások segítésére állhat meg.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sigurnosti-pomorske-plovidbe",
		area: "propisi",
		term: "Pravilnik o sigurnosti pomorske plovidbe",
		definition:
			"A horvát tengeri hajózás szabályzata (NN 52/25, módosítása NN 40/26). Ebből származnak a parttávolságra, a 8 csomós sebességhatárra és a búvárokra vonatkozó előírások.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "pravilnik-o-redu-u-lukama",
		area: "propisi",
		term: "Pravilnik o redu u lukama",
		aka: [
			"Pravilnik o uvjetima i načinu održavanja reda u lukama i na ostalim dijelovima unutarnjih morskih voda i teritorijalnog mora Republike Hrvatske",
		],
		definition:
			"A kikötőben tiltott tevékenységeket meghatározó szabályzat (NN 72/21). Ilyen például a fürdés, a búvárkodás, a tűzgyújtás és a hajózási jelzéshez kötés.",
		lesson: "red-u-lukama",
	},
	{
		id: "projektna-kategorija",
		area: "propisi",
		term: "tervezési kategória",
		definition:
			"A jármű építési besorolása (A, B, C, D). A D kategóriás jármű csak a IV. körzetben, a C kategóriás legfeljebb a III. körzetig közlekedhet. A korlátozások a lajstromokmányban szerepelnek.",
		lesson: "podrucja-i-ovlasti",
	},
];

export default translation;
