import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Mik a tengeri térképek, és milyen fajtáik vannak?",
		reworded: true,
		answer:
			"A tengeri térkép a tenger felülnézeti képe a parttal, a mélységekkel, a veszélyekkel, a fényekkel és a jelzésekkel. Horvátországban a spliti Horvát Vízrajzi Intézet (Hrvatski hidrografski institut) adja ki Mercator-vetületben, így az állandó útirányt egyenes vonallal rajzolhatod be.\nA térképek a legkisebbtől a legnagyobb méretarányig:\n1. áttekintő térképek\n2. útvonaltervező térképek\n3. parti térképek\n4. kikötőtérképek\nMinél kisebb a méretarány nevezője, annál kisebb területet ábrázol a térkép, több részlettel. Elektronikus térképek is vannak, amelyeket képernyőn jeleníthetsz meg.",
		ref: "I.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Mire használod a tengeri térképet?",
		reworded: true,
		answer:
			"A térképen megtervezem és követem az utat:\n1. Leolvasom a mélységeket, a fenék anyagát, a fényeket, a jelzéseket, a veszélyeket és a horgonyzási tilalmakat.\n2. Koordinátákból vagy a parti objektumok megfigyelésével berajzolom a hajó helyzetét.\n3. Megrajzolom az útirányt a kiindulási ponttól a célpontig, és két térképvonalzó segítségével leolvasom a tájolórózsán.\n4. A távolságot körzővel mérem, és átviszem a szélességi skálára.\n5. A távolságból és a sebességből kiszámolom a menetidőt.\n6. Leolvasom és berajzolom az irányszögeket, orrszögeket és koordinátákat, először a szélességet (N), majd a hosszúságot (E).\nA tengerészeti értesítések alapján átvezetem a javításokat. A javítások nélkül a térkép megbízhatatlan.",
		ref: "I.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "Hogyan állapítod meg és rajzolod be a hajó helyzetét a térképre?",
		reworded: true,
		answer:
			"Többféleképpen állapítom meg a hajó helyzetét.\n1. Két vagy három egyidejű, a térképen jelölt objektumra mért irányszögből. Az iránytűvel mért irányszöget előbb korrigálom a deviációval és a mágneses elhajlással. A hajó a metszéspontban, három irányszög esetén egy kis háromszögön belül van.\n2. Radarral, egy objektum irányszögéből és távolságából.\n3. A 45°-os és 90°-os szabállyal: egy objektumot először 45°-os orrszögben észlelek, majd ismét, amikor pontosan oldalt (90°) van. A két észlelés közötti megtett út az objektum oldalt mért távolsága.\n4. GPS-szel.\n5. Számítással, az útirányból, a sebességből és az időből.\nHa megvannak a koordináták, a szélességet az oldalsó skálán, a hosszúságot a felsőn vagy az alsón keresem. A helyzet ott van, ahol a két vonal találkozik.",
		ref: "I.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Melyik hajózási kézikönyveket kell ismerned?",
		reworded: true,
		answer:
			"A kézikönyveket a Horvát Vízrajzi Intézet (Hrvatski hidrografski institut) adja ki.\n1. Hajózási kézikönyv (Peljar): kikötők, öblök, csatornák és horgonyzóhelyek leírása, behajózási útmutató, szelek, áramlások és ellátás.\n2. Fények és ködjelzések jegyzéke (Popis svjetala i signala za maglu): minden fény helyzete, magassága, színe, periódusa, hatótávolsága, szektorai és ködjelzése.\n3. Rádiószolgálat (Radio-služba): parti rádióállomások, csatornák és a VHF-forgalmazás útmutatója.\n4. Árapálytáblázatok (Tablice morskih mijena): a dagály és az apály ideje és magassága.\n5. Tengerészeti értesítések (Oglasi za pomorce): a térképek és kézikönyvek havi javításai.\nA területemhez megfelelő térképet a tengeri térképek katalógusából (Katalog pomorskih karata) választom.",
		ref: "I.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Mi az iránytű, és milyen típusai vannak?",
		reworded: true,
		answer:
			"Az iránytű az irányt mutató műszer. Ezzel tartod az útirányt, és mérsz irányszöget. Van mágneses és giroszkópos iránytű. A kishajón mágneses van.\nA nem mágneses házban, folyadékon úszik a mágnesrudakkal ellátott rózsa. A ház kardánfelfüggesztésben van. Az útirányt az irányvonalnál olvasom le, éjszaka a világítás segít.\nA mágneses iránytűnek két hibája van: a Föld mágnesességéből eredő mágneses elhajlás és a hajó vas alkatrészei és elektromos berendezései által okozott deviáció. Ezért nem hagyok mellette telefont, szerszámot vagy hangszórót.",
		ref: "I.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Milyen elektronikus eszközöket használsz a kishajón, és mire valók?",
		reworded: true,
		answer:
			"1. Radar: rádióhullámokat küld, és érzékeli a visszaverődő jeleket. Megadja a part és a járművek irányszögét és távolságát, ködben és éjszaka is.\n2. Mélységmérő: ultrahangimpulzussal méri az érzékelő alatti mélységet.\n3. Sebességmérő: a vízhez viszonyított sebességet méri.\n4. GPS: műholdjelekből adja meg a helyzetet, az időt és a fenékhez viszonyított sebességet.\n5. Elektronikus térkép: valós időben mutatja a helyzetemet a térképen. Rendszeresen frissíteni kell.\nAz elektronika meghibásodhat, ezért van nálam papírtérkép, és GPS nélkül is meg tudom állapítani a helyzetem.",
		ref: "I.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Mik a hajózóutak és a hajózási jelzőrendszer, és hogyan működik az IALA rendszere?",
		reworded: true,
		answer:
			"A hajózóutak hajózható csatornák, átjárók és a kikötők megközelítési útvonalai. A hajózási jelzőrendszerhez bóják, oszlopok, fények és világítótornyok tartoznak. Horvátországban a Plovput helyezi ki őket, az IALA pedig összehangolja a szabályokat. Az IALA két régiója az oldaljelek színében különbözik. Az A régióban (Európa, Adria) balra piros, jobbra zöld. A B régióban (Amerika, Japán, Korea, Fülöp-szigetek) fordítva.\n1. Oldaljelek: a tenger felől a kikötő felé nézve balra piros, jobbra zöld.\n2. Égtájjelek (fekete-sárga): az N, E, S vagy W mutatja, melyik oldalán haladj el.\n3. Elszigetelt veszély: fekete, piros sávval és két fekete gömbbel.\n4. Biztonságos víz: függőleges piros-fehér sávok és piros gömb.\n5. Különleges jel: sárga, sárga X-szel.\n6. Új veszély: kék-sárga sávok és sárga kereszt.",
		correction:
			"Horvátország az IALA A régióban van. Behajózáskor a piros jelzés balra, a zöld jobbra esik.",
		ref: "I.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan csoportosítod a gépi hajtóberendezéseket?",
		reworded: true,
		answer:
			"A kishajók belső égésű motorjait így csoportosítom:\n1. Elhelyezés szerint: beépített (a hajótestben) vagy külmotor (a faron).\n2. Üzemanyag szerint: benzinüzemű (Otto) vagy dízel.\n3. Működés szerint: kétütemű vagy négyütemű.\n4. Hengerek száma szerint: egy- vagy többhengeres.\nA hajtást általában a hajócsavar adja át, vízi robogónál sugárszivattyú működik. Egyre gyakoribb az elektromos motor is.",
		ref: "II.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"Hogyan működik a dízel- és az Otto-motor, és hogyan gyullad meg bennük az üzemanyag?",
		reworded: true,
		answer:
			"Otto-motor: a porlasztó vagy a befecskendezés előállítja a benzin-levegő keveréket. A dugattyú összesűríti, majd a gyújtógyertya szikrája a felső holtpont közelében begyújtja.\nA dízelmotor csak levegőt szív be, és addig sűríti, amíg erősen felmelegszik. Ekkor a nagynyomású szivattyú a porlasztón át befecskendezi az üzemanyagot, amely magától meggyullad. Gyújtógyertya nem kell hozzá.\nA négyütemű motor négy üteme a szívás, a sűrítés, a tágulás és a kipufogás, a tengely két fordulata alatt. A kétütemű egy fordulat alatt végzi ugyanezt (gázcsere és sűrítés, majd égés és tágulás), és szelepek helyett csatornái vannak. A teljesítményt a tágulás adja.",
		ref: "II.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan indítható a motor, és hogyan működik a kenés és a hűtés?",
		reworded: true,
		answer:
			"Indítás előtt ellenőrzöm az üzemanyagot és ellátását, az olajat, a hűtést, az akkumulátort és hogy szabad-e a hajócsavar. Zárt motortérben a benzinmotort csak ventilátoros szellőztetés után indítom. A benzingőz nehezebb a levegőnél, és egy szikra begyújthatja.\nIndítás: a kis külmotor berántókötéllel vagy elektromos indítóval, a kis dízel kézzel is indítható dekompresszorral. A nagyobb motorokat akkumulátoros önindító, a nagyon nagyokat sűrített levegő indítja. Az irányváltó karja legyen üresben.\nKenés: a kétütemű motor az olajat üzemanyag-keverékkel vagy külön tartályból adagolva kapja. A négyütemű motorban az olaj a karterben van, ahonnan a szivattyú a járatokba továbbítja.\nHűtés:\n1. léghűtés ventilátorral és bordákkal\n2. közvetlen vízhűtés a motoron átáramló tengervízzel\n3. közvetett hűtés édesvízzel, amelyet a hőcserélőben tengervíz hűt",
		ref: "II.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan ellenőrzöd a motor működését, és milyen műszerekkel?",
		reworded: true,
		answer:
			"A motor működését műszerekkel és az érzékszerveimmel figyelem.\n1. Nyomásmérő: olajnyomás.\n2. Hőmérő: a hűtőfolyadék hőmérséklete.\n3. Fordulatszámmérő: percenkénti fordulat.\n4. Voltmérő: akkumulátor- és töltőfeszültség.\n5. Ampermérő: töltő- vagy fogyasztási áram.\n6. Szintjelző: az üzemanyag mennyisége.\nFigyelem, változik-e a motor hangja, nézem a füstöt és az ellenőrző vízsugarat, kézzel pedig megnézem, hogy a kifolyó víz nem forró-e. Ha az olajnyomás hirtelen leesik, azonnal leállítom a motort.",
		ref: "II.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan ismered fel és hárítod el a motorhibákat?",
		reworded: true,
		answer:
			"A hibát az olajnyomás, feszültség vagy fordulatszám csökkenése, a hőmérséklet emelkedése, a vízsugár eltűnése, szokatlan hang, rezgés vagy füst jelzi.\n1. Benzinmotor nem indul: ellenőrzöm az üzemanyagot, az ellátást, a gyújtógyertyákat és a biztonsági zsinórt.\n2. Dízel nem indul vagy leáll: kitisztítom vagy kicserélem a szűrőket, és ellenőrzöm az akkumulátort.\n3. Túlmelegedés vízsugár nélkül: visszaveszem a gázt, leállítom a motort, majd ellenőrzöm a szelepet, a vízbeömlőt és a szivattyú járókerekét.\n4. Leesik az olajnyomás: azonnal leállítom.\n5. Erős rezgés: leállítom a motort és ellenőrzöm a hajócsavart.\nA hajócsavarhoz vagy a motorhoz csak akkor nyúlok, ha a motor áll, és kihúztam a kulcsot vagy a biztonsági zsinórt.",
		ref: "II.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Mit kell tudnod az akkumulátorról és az üzemanyagról, és mire figyelj tankoláskor?",
		reworded: true,
		answer:
			"Az akkumulátor egyenáramot ad. Egy cella 2 V, hat cella 12 V. Soros kapcsolásnál a feszültség, párhuzamos kapcsolásnál a kapacitás adódik össze. Az elektrolitot kb. 1 cm-rel a lemezek fölött tartom, és desztillált vízzel töltöm utána. Töltéskor robbanásveszélyes gáz képződik, ezért szellőztetek, és kerülöm a szikrákat.\nA benzingőz nehezebb a levegőnél, ezért alul gyűlik össze. Tartalékkal együtt elegendő üzemanyagot viszek.\nTankoláskor szilárdan kikötöm a kishajót, leállítom a motort, senki sem dohányzik, készenlétben van az oltókészülék, bezárom a nyílásokat és elvezetem a sztatikus töltést. Utána kiszellőztetek, csak azután indítom a motort. Jó gyakorlat, ha közben az utasok kiszállnak. A kiömlött üzemanyagot feltörlöm vagy felitatom. Vízzel soha ne mosd le.",
		correction:
			"Szállítsd ki az utasokat tankolás előtt. Ez jó gyakorlat, a szabályzat nem írja elő kötelezően.",
		ref: "II.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Milyen vezetékek vannak a hajón, és mire valók?",
		reworded: true,
		answer:
			"A hajó vezetékrendszeréhez a kishajó összes vezetéke és csöve tartozik:\n1. elektromos vezetékek: áramot visznek az indítóhoz, a fényekhez és a készülékekhez\n2. üzemanyag-vezeték: az üzemanyagtartálytól a motorig\n3. olajvezetékek, például a hidraulikus kormányzáshoz\n4. a motor hűtővíz-vezetékei\n5. ivó- és használativíz-vezetékek\n6. a fenékvíz és a szennyvíztartályok (feketevíz-tartályok) vezetékei\nMindet tisztán és jó állapotban tartom. Az olaj- és üzemanyagfoltokat azonnal letörlöm.",
		ref: "II.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Milyen tűzoltó eszközök vannak a kishajón?",
		reworded: true,
		answer:
			"Tűzoltásra használható:\n1. hordozható készülék vagy beépített rendszer porral, habbal vagy CO2-vel\n2. kéznél lévő eszköz, például homok, takaró vagy nedves szövet a láng letakarásához\nKis hajón általában a porral oltó a legjobb. Lakótérrel rendelkező kishajón hordozható készülék kell legalább 1 kg porral, 3 kg CO2-vel vagy 1,8 l habbal. A sugarat a láng tövére irányítom. Égő üzemanyagot és feszültség alatt álló berendezést nem oltok vízzel.",
		ref: "II.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan akadályozod meg, hogy olaj kerüljön a tengerbe?",
		reworded: true,
		answer:
			"Olaj és üzemanyag nem kerülhet a tengerbe. A motort, a tartályt és a csöveket tömören tartom, és figyelem az olajnyomást.\n1. A fáradt olajat és a szűrőket a fáradtolaj-tartályba teszem és a parton leadom.\n2. Az olajos fenékvizet tilos a tengerbe szivattyúzni. Az olajat felitatom és a kikötőben leadom.\n3. Az olajtartalékot úgy tárolom, hogy a csomagolás sérülésekor se folyhasson ki.\n4. Tankoláskor vigyázok, hogy ne folyjon ki az üzemanyag. Ha mégis kiömlik, feltörlöm, vízzel nem öblítem le.\nHa kiömlés történik, elzárom a forrást, körülhatárolom a foltot, felitatom, és azonnal jelentem a kikötőkapitányságnak vagy a 195-ös számon.",
		ref: "II.9",
		source: "qa-doc-question",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt:
			"Hogyan kezeled a kishajón keletkező szennyvizet és háztartási hulladékot?",
		reworded: true,
		answer:
			"A szaniterekből származó szennyvizet (feketevizet) tartályban gyűjtöm, és kikötői vagy jachtkikötői berendezésnél ürítem ki. A nyílt tengeren zárva tartom a szennyvíztartály szelepét.\nA szemetet, a műanyagot és az üveget zsákban vagy vödörben gyűjtöm, és a parton adom le.\nA kishajókra, csónakokra és jachtokra vonatkozó szabályzat (NN 13/20) a parttól bármilyen távolságban tiltja olaj, szennyvíz és szemét ürítését. A MARPOL a Földközi-tengeren csak aprított ételmaradékot enged 12 NM-re vagy távolabb.",
		ref: "II.10",
		source: "qa-doc-question",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Milyen szabályok vonatkoznak a hajózásra és a kikötők rendjére?",
		reworded: true,
		answer:
			"A fő jogszabályok a tengerészeti törvénykönyv (Pomorski zakonik), a tengeri hajózás biztonságáról szóló szabályzat (NN 52/25 és 40/26), a kikötők rendjéről szóló szabályzat (NN 72/21) és az összeütközések elkerülésére szolgáló szabályok. A kikötő rendjéről az üzemeltető szerv gondoskodik, felügyeletét a kikötőkapitányság látja el.\nA kikötőben tilos fürdeni, merülni, tüzet gyújtani, mások kikötőköteleihez nyúlni és hajózásbiztonsági berendezéshez kikötni.\nA parttól 15 m-nél rövidebb járművel legalább 50 m-t, 15 m-től 30 m alatti hosszig 150 m-t, 30 m-es hossztól 300 m-t tartok.\nA parttól 300 m-en belül a sebességhatár 8 csomó, siklásban pedig csak 300 m-nél távolabb haladhatok. A befelé tartó kishajó nem akadályozhatja a kifelé tartót. A bejárat 1 NM-es körzetében a legfeljebb 20 m-es vízi jármű kitér a nagyobb elől.",
		correction:
			"A 15 m-nél rövidebb járművek legalább 50 m-re, 15 m-től 30 m alatti hosszig 150 m-re, 30 m-től 300 m-re haladhatnak a parttól. Siklásban csak a parttól 300 m-nél távolabb haladhatsz. A kikötői tilalmakat az NN 72/21 (45. és 49. cikk) írja elő: fürdés, úszás és merülés, tűzgyújtás és mások kikötőköteleinek megérintése. A siklás és a rádióforgalmazás nem szerepel ezen a listán.",
		ref: "III.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt: "Mit ír elő a kishajókról és jachtokról szóló szabályzat?",
		reworded: true,
		answer:
			"A kishajókra ma két jogszabály vonatkozik.\nA régi, kishajókról és jachtokról szóló szabályzat (NN 27/05 és módosításai) továbbra is a személyzetre vonatkozó szabályokat határozza meg: az A, B és C kategóriát, a vizsgafeltételeket és a vizsgaprogramot.\nA műszaki előírásokat a kishajókra, csónakokra és jachtokra vonatkozó szabályzat (NN 13/20 és 52/20) tartalmazza:\n1. hajóépítés és műszaki követelmények\n2. hajózási körzetek\n3. nyilvántartásba vétel\n4. szemlék\n5. kötelező felszerelés\n6. szennyezés megelőzése",
		correction:
			"2020. 02. 01. óta a kishajók műszaki előírásai a kishajókra, csónakokra és jachtokra vonatkozó szabályzatban (NN 13/20) szerepelnek. A régi, kishajókra és jachtokra vonatkozó szabályzatból a személyzetre és a vizsgákra (A, B és C kategória) vonatkozó előírások maradtak hatályban.",
		ref: "III.1.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Milyen iratokat kell a kishajón tartanod, és mit tartalmaz a hajózási engedély?",
		reworded: true,
		answer:
			"Menetben a kishajón legyen a nyilvántartási okmány és a vezető képesítési bizonyítványa. A VHF-rádióhoz kell rádióállomás-engedély. A 15 kW-nál erősebb motorú kishajóhoz érvényes kötelező felelősségbiztosítási kötvény is kell.\nA nyilvántartási okmányban többek között szerepel:\n1. a kishajó azonosítója és neve\n2. a tulajdonos és a rendeltetés\n3. a hossz, a motor és a teljesítmény\n4. a személyek megengedett legnagyobb száma\n5. a hajózási körzet és a korlátozások\n6. meddig érvényes a szemle",
		correction:
			"Az irat mai neve a kishajó nyilvántartási okmánya. Az időszakos szemle gazdasági és közfeladatot ellátó kishajóknál 2 évente, a 7 m-nél hosszabb vagy 15 kW-nál erősebb magáncélú kishajóknál 5 évente esedékes, ha van rajtuk legalább egy a következőkből: WC, zárt konyha beépített gázkészülékkel, többnapos tengeri tartózkodásra alkalmas kialakítás, fedélzet alá szerelt motor vagy beépített benzintartály.",
		ref: "III.1.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Milyen képesítés kell a kishajó személyzetének?",
		reworded: true,
		answer:
			"Kishajót képesítési bizonyítvánnyal vezethetsz.\nA, 15 éves kortól: magáncélú kishajó 7 m-es hosszig és 15 kW-ig, a IIIa, IIIb, IIIc és IV. körzetben.\nB, 16 éves kortól: magáncélú kishajó a III. és IV. körzetben, valamint saját célú vagy személyzet nélkül bérelt jacht, legfeljebb 18 m hosszig. 15 kW-nál erősebb motorú kishajót 18 éves kortól vezethetsz.\nC, 18 éves kortól, orvosi igazolással és kötelező képzéssel: 12 NM-nél távolabb hajózhatsz, és bizonyos gazdasági célú kishajókat is vezethetsz.\nMagáncélú evezős kishajót bárki vezethet, aki elmúlt 12 éves. Vízi robogó csak a IIIc körzetben közlekedhet.",
		correction:
			"Az A kategóriával ma legfeljebb 7 m hosszú, legfeljebb 15 kW-os, magáncélú kishajót vezethetsz a IIIa, IIIb, IIIc és IV. körzetekben. A 6 m-es és 8 kW-os határ korábbi adat.",
		ref: "III.1.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Mi tartozik a kikötőkapitányság hatáskörébe a kishajóval és a személyzettel kapcsolatban?",
		reworded: true,
		answer:
			"A kikötőkapitányság és kirendeltségei feladatai:\n1. nyilvántartásba veszik a kishajót és kiadják a nyilvántartási okmányt\n2. elvégzik az alapvizsgálatot, az időszakos és rendkívüli szemlét\n3. a kapitányságon vizsgázol és ott veszed át a vezetői bizonyítványt\n4. hitelesítik a rádiónaplót\n5. fogadják a balesetekről és rendkívüli eseményekről szóló bejelentéseket\n6. a tengeren ellenőrzik a kishajót, a felszerelést, az okmányokat és a személyzetet\nAz ellenőr határidőt szabhat a hiányosságok megszüntetésére, megtilthatja a hajózást, bevonhatja a nyilvántartási okmányt, és az alkoholos befolyásoltság alatt álló hajóvezetőt eltilthatja a vezetéstől.",
		ref: "III.1.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Milyen hajózási körzetek vannak?",
		reworded: true,
		answer:
			"A hajózási körzetek megadják, milyen messze mehetsz a szárazföld vagy egy sziget legközelebbi partjától mérve:\nI: minden tenger\nII: 20 NM-ig\nIII: 12 NM-ig\nIIIa: 6 NM-ig\nIIIb: 3 NM-ig\nIIIc: 1 NM-ig\nIV: kikötők, öblök, folyótorkolatok és a folyók tengerről hajózható szakaszai\nA kishajó körzete a nyilvántartási okmányban szerepel. Az A, B, C és D tervezési kategóriák a hajó kialakítását írják le.",
		correction:
			"A mai II. és III. körzetet távolság alapján határozzák meg: a II. 20 NM-ig, a III. 12 NM-ig terjed a szárazföld vagy egy sziget legközelebbi partjától (NN 13/20, 37. cikk). Az irat neve a kishajó nyilvántartási okmánya.",
		ref: "III.1.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Milyen kishajó- és jachttípusokat különböztetsz meg?",
		reworded: true,
		answer:
			"Rendeltetés szerint: magáncélú, gazdasági célú és közfeladatot ellátó kishajók. Meghajtás szerint: evezős, vitorlás és motoros. Hajótest szerint: vízkiszorításos és sikló hajók, valamint katamaránok.\nIsmert típus a pasara, a gajeta, a guc, a leut és a batana, továbbá a siklóhajó, a vízi robogó, a gumicsónak és a vitorlás.\nA leggyakoribb anyagok az üvegszálas műanyag és a fa. Gumiból, alumíniumból és acélból készült hajók is vannak.\nA kishajó 2,5 m-nél hosszabb (vagy 5 kW-nál erősebb a motorja), legfeljebb 15 m-es és legfeljebb 12 utast visz. A jacht 15 m-nél hosszabb, sportolásra és kikapcsolódásra szolgál, és a személyzeten felül legfeljebb 12 utast vihet.",
		ref: "III.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Miben különböznek a hagyományos kishajók, például a gajeta és a leut?",
		reworded: true,
		answer:
			"Leginkább az orruk, a faruk és a fenekük alakjában térnek el.\n1. Gajeta: hegyes az orra és a fara, széles, stabil halászhajó.\n2. Guc: a gajetához hasonló, de keskenyebb.\n3. Leut: hegyes az orra és a fara, az orron kiálló nyúlvány (rilo) van.\n4. Pasara: hegyes orr és egyenesre vágott far (fartükör).\n5. Batana: lapos fenék és egyenes far.",
		ref: "III.2.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Milyen felszerelést kell tartanod a kishajón?",
		reworded: true,
		answer:
			"A felszerelés a rendeltetéstől és a hajózási körzettől függ. Magáncélú kishajón:\nMinden körzetben: horgony kötéllel vagy lánccal és tartalék kötél, kikötőbakok, 3 kikötőkötél, vontatókötél, lámpa, gyufa vagy öngyújtó, vödör és vízmerő, szeméttároló, navigációs fények éjszakára és mindenkinek mentőmellény.\nIIIc-től: elsősegélydoboz.\nIIIb-től: tartalék horgony és hangjelző eszköz.\nIIIa-tól: vészkormányzás (vitorlásnál vagy egy beépített motornál).\nIII-tól: mentőgyűrű, GNSS, megvilágított iránytű, távcső, térképek és eszközök, hajózási kézikönyv és fényjegyzék.\nA II. és I. körzetben: mentőtutaj vagy segédcsónak, VHF DSC, rakéták, fáklyák és füstjelző. Csak az I. körzetben EPIRB is.\nHa a csónak végsebessége 20 csomó fölött van, a IIIc-től az I. körzetig radarreflektor kell. A biztonság kedvéért minden körzetben legyen nálad radarreflektor, ha éjszaka vagy csökkent látási viszonyok között hajózol. A tűzoltó készülék a lakótértől és a motortól függ. A beépített motorhoz fáradtolaj-tartály kell.",
		correction:
			"A szabályzat felszerelési táblázata (NN 13/20) alapján a IIIc-től a III. körzetig elsősegélydoboz kell, a IIIb-től hangjelző eszköz is.",
		ref: "III.2.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Mi a kishajó stabilitása?",
		reworded: true,
		answer:
			"A stabilitás a kishajó azon képessége, hogy magától visszaálljon egyenes helyzetbe, miután hullám, szél vagy hirtelen fordulat megdöntötte.\nAz egy oldalra gyűlő emberek és az elcsúszó rakomány rontja a leginkább. A nehezebb tárgyakat alul és középen helyezem el. Egyenletesen osztom el és rögzítem a rakományt, az embereket úgy helyezem el, hogy a hajó egyenesen álljon, és betartom a nyilvántartási okmány szerinti terhelési határt.",
		ref: "III.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Mit kell tudnod a kötelekről, horgonyokról és csomókról, és mi az a csomó?",
		reworded: true,
		answer:
			"A kötelek kikötésre, horgonyzásra, vontatásra és mentésre szolgálnak. Ma többnyire műszálból készülnek. Óvom őket a naptól és az éles szélektől, kiöblítem és szárítom, szakadt szálak esetén cserélem őket.\nA horgonynak jól be kell ásnia magát, tartania kell, és könnyen felhúzhatónak kell lennie. Ismert típus a Danforth, a Hall és a macskahorgony. A legkisebb tömeget a szabályzat a hajótest hossza alapján adja meg.\nA csomó olyan kötés, amely terhelés alatt tart, és könnyen kioldható.\n1. Állóhurok (palstek): nem szoruló hurok.\n2. Laposcsomó: azonos vastagságú kötelek összekötésére.\n3. Zászlócsomó: különböző vastagságú kötelek összekötésére.\n4. Szorítónyolcas: gyors kötés oszlopra.\n5. Nyolcas: megvastagítja a kötél végét.\n6. Horgonycsomó: a kötél horgonyhoz rögzítésére.",
		ref: "III.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Mit kell tudnod a meteorológiából?",
		reworded: true,
		answer:
			"Az időjárást a hőmérséklet, a légnyomás, a páratartalom, a látótávolság, a felhőzet, a csapadék, a szél és a tenger állapota írja le. A méréshez hőmérőt, barométert (hPa), higrométert és anemométert használok.\nA szél a magasabb légnyomású terület felől az alacsonyabb felé fúj. Az anticiklon magas légnyomást és általában szép időt jelent, a ciklon alacsony légnyomást, felhőket és szelet. A légnyomás gyors esése vihart jelez.\nIsmernem kell az adriai szeleket, különösen a burát, a jugót és a neverát, az előjeleiket, a Beaufort-skálát, a ködöt, az árapályt és az áramlásokat. Tudnom kell, hol találom az előrejelzést, és indulás előtt mindig ellenőrzöm.",
		correction:
			"A levegő lehűlésekor nő a relatív páratartalom, ezért képződik harmat és köd.",
		ref: "III.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt:
			"Mit kell tudnod a szelekről, a tengeri áramlásokról és a hullámokról?",
		reworded: true,
		answer:
			"A szél arról az irányról kapja nevét, ahonnan fúj: N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral. A bura hideg, száraz és lökésekben fúj, ez a legveszélyesebb. A jugo meleg és nedves, fokozatosan erősödik. A maestral nappali nyári szél, a nevera rövid, erős zivatar. A szélerősséget csomóban vagy a 0-tól 12-ig terjedő Beaufort-skálán adjuk meg.\nAz adriai áramlás a horvát part mentén északnyugatra tart, az olasz part mentén tér vissza. Általában gyenge, szorosokban erősebb.\nA hullámot a magassága, hossza és periódusa írja le. A szélhullámzást a fújó szél kelti, a maradék hullámzás szél nélkül megmaradó hosszú hullámokból áll.",
		ref: "III.5.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Mi a dagály és az apály?",
		reworded: true,
		answer:
			"A dagály a tengerszint időszakos emelkedése, az apály a csökkenése. A Hold és a Nap vonzása okozza, a Hold hatása erősebb.\nAz Adrián kicsi és vegyes az árapály. Általában naponta két dagály és két apály van, néha csak egy. A vízszintkülönbség délen kb. 20-30 cm, északon 30-50 cm, legfeljebb nagyjából egy méter.\nA tengerszintet a légnyomás és a szél is befolyásolja. Jugo és alacsony légnyomás idején a tengerszint magasabb, bura és magas légnyomás idején alacsonyabb. A dagály és az apály idejét és magasságát az árapálytáblázatokban találom meg.",
		ref: "III.5.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt:
			"Milyen időjárás-jelentések és figyelmeztetések vannak, és hol hallgathatod meg őket?",
		reworded: true,
		answer:
			"A tengeri előrejelzést az erős szélre és viharra vonatkozó figyelmeztetésekkel a DHMZ spliti tengeri meteorológiai központja készíti.\nKihajózás előtt a kikötőkapitányság hirdetőtábláján vagy a meteo.hr oldalon olvasom el.\nA tengeren a Rijeka, a Split és a Dubrovnik rádió a saját VHF-csatornáján naponta négyszer sugározza horvátul és angolul, közzétett UTC-időpontokban.\nA középső Adriára szóló felvétel a 67-es csatornán folyamatosan ismétlődik horvátul, angolul, németül és olaszul.\nA vízi járművek SECURITE üzenetben figyelmeztetnek a veszélyre, például az előrejelzettnél erősebb viharra.",
		correction:
			"A parti állomások jelenlegi adásai (UTC): Rijeka rádió 05:30, 12:30, 19:30 és 00:30. Split rádió 05:45, 12:45, 19:45 és 00:45. Dubrovnik rádió 06:20, 13:20, 20:20 és 01:20. A Split rádió a 07-es, 21-es, 23-as, 28-as, 81-es és 84-es csatornán sugároz.",
		ref: "III.5.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Melyek a tengeri összeütközések elkerülésének szabályai?",
		reworded: true,
		answer:
			"Minden vízi járműnek folyamatosan figyelnie kell, biztonságos sebességgel kell haladnia és fel kell mérnie az összeütközés veszélyét. Ha a másik jármű iránya felőled nézve változatlan, és a távolság csökken, fennáll az összeütközés veszélye. Időben és egyértelműen manőverezz.\n1. Szembetalálkozás: mindkét gépi meghajtású vízi jármű jobbra tér ki.\n2. Keresztező útirányok: az a gépi meghajtású jármű tér ki, amelyik a jobb oldalán látja a másikat.\n3. Előzés: az előző tér ki.\n4. Vitorlások: a balról szelet kapó tér ki. Ha ugyanarról az oldalról kapják a szelet, a szél felőli tér ki.\n5. A gépi meghajtású jármű kitér a vitorlás, az éppen halászó hajó és a manőverezésre képtelen vagy manőverezésében korlátozott jármű elől.\nSzűk csatornában a jobb szélhez tarts. Ködben egyik járműnek sincs elsőbbsége. Lassíts és adj hangjelzést.",
		correction:
			"A szabály nem ír elő legkisebb szöget. Időben és olyan mértékben változtass útirányt, hogy a másik jármű jól lássa.",
		ref: "IV.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Milyen fényeket és nappali jeleket viselnek a vízi járművek?",
		reworded: true,
		answer:
			"A fények napnyugtától napkeltéig, valamint rossz látási viszonyok esetén világítanak. Fehér árbócfény (225°), jobb oldalon zöld és bal oldalon piros oldalfény (egyenként 112,5°), fehér farfény (135°).\nGépi meghajtású jármű: oldalfények, farfény és árbócfény, 50 m-től két árbócfény. 12 m alatt használhat oldalfényeket és körben látható fehér fényt.\nVitorlás: oldalfények és farfény, árbócfény nélkül.\nKörben látható fények és nappal fekete jelek:\n1. horgonyzó: fehér fény (50 m-től kettő), nappal gömb\n2. manőverezésre képtelen: két piros fény, nappal két gömb\n3. zátonyra futott: horgonyfények és két piros fény, nappal három gömb\n4. manőverezésében korlátozott: piros-fehér-piros fény, nappal gömb, kettős kúp, gömb\n5. merülése miatt korlátozott: három piros fény, nappal henger\n6. vonóhálós halászhajó: zöld-fehér fény, egyéb halászhajó: piros-fehér fény, nappal két, csúcsával összeillesztett kúp\n7. révkalauzhajó: fehér-piros fény, nappal H lobogó\nA vontató két árbócfényt mutat (200 m-nél hosszabb vontatmánynál hármat), a farfény fölött pedig sárga fényt. A motorral haladó vitorlás nappal lefelé mutató kúpot visel.\nA 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		correction:
			"Bármilyen hosszú vitorlás oldalfényeket és farfényt visel. 20 m alatt ezeket egy árbóccsúcson elhelyezett háromszínű lámpában egyesítheti. Az árbóc csúcsán két körben látható fényt is viselhet, felül pirosat, alul zöldet, de a háromszínű lámpával együtt nem (COLREG, 25. szabály).",
		ref: "IV.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Hogyan manőverezel a kishajóval menetben, kikötéshez és horgonyzáshoz?",
		reworded: true,
		answer:
			"Menetben figyelem a szelet, az áramlást és a hullámokat. Hátramenetben a kormány gyengén hat, a jobbforgású hajócsavar a fart balra viszi. A hullámokat kis szögben, orral fogadom.\nKikötéshez előre kiakasztom a fendereket és előkészítem a köteleket. Lassan közelítek, lehetőleg orral a szél vagy az áramlás felé.\nKikötés: oldallal, orrkötéllel, farkötéllel és rugókötéllel, vagy négy kötéllel, farral a parthoz és orral a horgonyhoz vagy a kikötőkötélhez.\nHorgonyzáshoz ellenőrzöm a mélységet, a feneket és a tilalmakat. Széllel szemben közelítek, leengedem a horgonyt, kiengedem a láncot, és hátramenettel beásom a horgonyt. Jó időben a tengerfenék és az orrgörgő közötti függőleges távolság 3-4-szeresét engedem ki, szélben többet. Utána parti pontokhoz viszonyítva ellenőrzöm, hogy tart-e.",
		correction:
			"Jó időben a tengerfenék és az orrgörgő közötti függőleges távolság 3-4-szeresének megfelelő horgonykötelet vagy láncot engedj ki, szélben ennél többet.",
		ref: "IV.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Hogyan működsz együtt a tengeri kutató-mentő szolgálattal (MRCC) vészhelyzetben és szennyezés esetén?",
		reworded: true,
		answer:
			"A tengeri kutatást és mentést az MRCC Rijeka irányítja. A kikötőkapitányságok és kirendeltségeik segítik.\nVészhelyzetben hívom a 195-öt vagy a 112-t, vagy MAYDAY-hívást adok a 16-os VHF-csatornán. DSC-készülékkel először a DISTRESS gombot nyomom meg. Megadom, ki vagyok, mi a pontos helyzetem, mi történt, milyen segítség kell, és hányan vagyunk. Ezután kapcsolatban maradok és követem az utasításokat.\nHa más vészhívását hallom, segítek, amennyire a saját embereim veszélyeztetése nélkül tudok, és értesítem a központot.\nA szennyezést a pontos helyzet megadásával mielőbb jelentem a kikötőkapitányságnak vagy a 195-ös számon, és várom az utasítást.",
		correction:
			"Az MRCC Rijeka száma 195. A 112 és a VHF 16-os csatornája is rendelkezésre áll. A régi 9155-ös szám már nem érvényes.",
		ref: "IV.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Milyen vészjelzéseket ismersz?",
		reworded: true,
		answer:
			"Rádió és elektronika: hangos MAYDAY a 16-os csatornán, DSC-riasztás, EPIRB és radarválaszadó (SART).\nVizuális jelek: piros ejtőernyős rakéta vagy kézi fáklya, piros csillagokat kilövő rakéta, narancssárga füst, tűz a kishajón, a kitárt karok lassú emelése és leengedése, N és C lobogó, valamint négyszögletes lobogó fölötte vagy alatta gömbbel vagy hasonló tárggyal.\nHangjelzések: folyamatos kürtjelzés és nagyjából percenkénti lövések.\nSOS (három rövid, három hosszú, három rövid) fénnyel vagy hanggal.\nLevegőből narancssárga vásznat láthatnak rajta fekete négyzettel és körrel, illetve a tengeren vízfestéket. Ezeket a vészjelzéseket csak tényleges vészhelyzetben használom.",
		correction:
			"A keresztbe tett evezők nem szerepelnek a nemzetközi vészjelzések listáján (COLREG, IV. melléklet), ezért a válaszból is kimaradnak.",
		ref: "IV.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Hogyan maradsz életben a tengeren?",
		reworded: true,
		answer:
			"A víz felszínén kell maradnom, és meg kell őriznem a testhőmet.\n1. Azonnal felveszem és felfújom a mentőmellényt.\n2. Hideg vízben lassan lélegzem, és igyekszem nyugodt maradni.\n3. Magamon hagyom a ruhát, és ha tudom, betakarom a fejemet.\n4. Nem úszom cél nélkül, mert fáraszt és hűt.\n5. A kishajó mellett maradok, ha úszik, és megkapaszkodom abban, ami a felszínen marad.\n6. A térdemet a mellkasomhoz húzom, és keresztbe teszem a karomat. Ha többen vagyunk, összebújunk.\nA kihűlés reszketéssel kezdődik, ezt zavartság és álmosság követi. Ezért a lehető leghamarabb segítséget kell kérnem.",
		ref: "IV.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Milyen mentőeszközöknek kell a kishajón lenniük?",
		reworded: true,
		answer:
			"A mentőeszközök köre a rendeltetéstől és a hajózási körzettől függ. Magáncélú kishajón:\n1. mindenkinek jóváhagyott, megfelelő méretű mentőmellény, a gyerekeknek is\n2. mentőgyűrű a III. körzettől\n3. mentőtutaj vagy segédcsónak a II. és I. körzetben\nA II. és I. körzetben a mellényen síp és magától bekapcsoló fény is van. Ugyanez vonatkozik a 20 csomónál gyorsabb, éjjel közlekedő kishajókra.\nEgyéni mentőeszköz a mentőmellény, a mentőgyűrű, a mentőruha és a hővédő eszköz. Közös eszköz a mentőcsónak és a mentőtutaj.",
		correction:
			"A felszerelési táblázat szerint síp és önműködően bekapcsoló fény kell a mentőmellényre a II. és I. körzetben, valamint a 20 csomónál gyorsabban közlekedő, éjjel használt kishajókon.",
		ref: "IV.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Mi okozhat sérülést a kishajón, és mit használsz elsősegélyhez?",
		reworded: true,
		answer:
			"Sérülések forrásai:\n1. hőhatás: forró kipufogócső, tűz, nap\n2. mechanikai hatás: esés a vizes fedélzeten, ütés a felszereléstől, kötélbe szorult ujjak, hajócsavar\n3. vegyi hatás: akkumulátorsav, kipufogógáz, üzemanyag\nElsősegélyhez elsősegélydoboz van nálam (az I. és II. körzetben szekrény), száraz, ismert helyen, le nem járt eszközökkel. Az égési sérülést hosszan hűtöm vízzel és tiszta gézzel fedem le, a savat bő vízzel leöblítem, a kihűlt személyt takaróba vagy hőszigetelő fóliába burkolom. Szükség esetén a 112-t vagy a 195-öt hívom, vagy a 16-os csatornán jelentkezem. Orvosi tanácsot PAN PAN MEDICO hívással kérek.",
		ref: "IV.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Mi a GMDSS, és hogyan működik?",
		reworded: true,
		answer:
			"A GMDSS globális tengeri vészjelző és biztonsági rendszer, 1999 óta teljes üzemben. Földi és műholdas kapcsolatokat köt össze, hogy a vészhívás biztosan eljusson valahová.\nA DSC digitális üzenetet küld a 70-es VHF-csatornán MMSI-azonosítóval és helyzettel. A DISTRESS gomb megnyomása után hangos MAYDAY következik a 16-os csatornán. Az EPIRB műholdon át jelzi a vészhelyzetet, a SART a mentők radarján jelenik meg.\nKörzetek:\nA1: DSC-képes parti VHF-állomás hatótávolsága\nA2: A1-en kívül egy parti MF-állomás hatótávolsága\nA3: A1-en és A2-n kívül a hajó által használt műholdas szolgálat lefedettsége\nA4: minden terület A1-en, A2-n és A3-on kívül\nA horvát tengervizek az A1 körzetbe tartoznak.",
		correction:
			"A hatályos szabály szerint az A3 az A1-en és A2-n kívüli, a hajó által használt elismert műholdas szolgálat hatótávolságába eső terület (az Inmarsat körülbelül az északi 70° és a déli 70° között fed le). Az A4 minden, ami A1-en, A2-n és A3-on kívül van (a sarkvidéki területek az északi és a déli 70° fölött). A sarkvidéket lefedő, elismert műholdas szolgálatot használó hajó (például Iridium) ott az A3 körzetbe tartozik.",
		ref: "D.1",
		source: "qa-doc-question",
	},
];

export default translation;
