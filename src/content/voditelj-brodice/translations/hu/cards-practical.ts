import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-085",
		area: "motoristika",
		level: "B",
		prompt:
			"Motortípusok. Ismertesd a különbségeket a kétütemű és négyütemű, valamint a benzin- és dízelmotorok között.",
		answer:
			"Elhelyezés szerint beépített motor vagy külmotor. Működés szerint kétütemű vagy négyütemű.\nBenzinmotor (Otto): az üzemanyagot és a levegőt a karburátor vagy a befecskendező rendszer keveri össze. A keveréket a gyújtógyertya szikrája gyújtja be. A dízelmotor csak levegőt szív be, összesűríti, hogy felhevüljön, majd a befecskendező bejuttatja az üzemanyagot, amely magától meggyullad. A dízelmotorban nincs gyújtógyertya és karburátor.\nA szelepes négyütemű motorban egy ciklus négy ütemből és a főtengely két fordulatából áll. A kétütemű motorban két ütem és egy fordulat alkot egy ciklust, szelepek helyett a hengerben csatornák vannak.",
		ref: "Gyakorlat 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-086",
		area: "motoristika",
		level: "B",
		prompt: "Melyek a négyütemű motor ütemei?",
		reworded: true,
		answer:
			"1. Szívás: a dugattyú lefelé halad, a szívószelep nyitva van, és beáramlik a keverék (dízelnél a levegő).\n2. Sűrítés: mindkét szelep zárva van, a dugattyú felfelé halad és összesűríti a henger tartalmát.\n3. Tágulás (munkaütem): a keverék elég, a gázok pedig lefelé nyomják a dugattyút. Csak ez az ütem ad le munkát.\n4. Kipufogás: a kipufogószelep kinyílik, és a felfelé haladó dugattyú kinyomja a gázokat.",
		ref: "Gyakorlat 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan kap kenést a motor?",
		reworded: true,
		answer:
			"Kétütemű benzinmotor: az olaj az üzemanyaggal keverve jut be. Az arányt a gyártói útmutató adja meg.\nNégyütemű motor: az olaj az olajteknőben van. A szivattyú a csatornákon át keringeti, a szintjét nívópálcával ellenőrzöd.\nHa hirtelen leesik az olajnyomás, azonnal állítsd le a motort.",
		ref: "Gyakorlat 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-088",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Ki tér ki, ha egy vitorlás vontatóval találkozik? Mit számít a szél felőli és a szél alatti oldal, illetve a jobb oldal?",
		reworded: true,
		answer:
			"A korlátozott manőverképességű vontatónak (vörös, fehér, vörös fények) elsőbbsége van, ezért a vitorlás tér ki.\nKét vitorlásnál, ha különböző oldalról kapják a szelet, a bal oldalról szelet kapó tér ki. Ha ugyanarról az oldalról kapják, a szél felőli (szélhez közelebbi) tér ki. A szél oldala a nagyvitorla helyzetéből állapítható meg. A szél a nagyvitorlával ellentétes oldalról érkezik.\nKét motoros jármű keresztezésekor az tér ki, amelyik jobbról látja a másikat. Szembetalálkozáskor mindkettő jobbra fordul.\nA kikötőből kifutó hajónak elsőbbsége van a behajózóval szemben. A kikötőbejárattól 1 NM-en belül a legfeljebb 20 m hosszú járműveknek ki kell térniük a nagyobbak útjából.",
		ref: "Gyakorlat 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Hogyan oltod a különböző típusú tüzeket?",
		reworded: true,
		answer:
			"Azonnal kezdd oltani, először a hordozható tűzoltó készülékkel. Van porral, habbal és CO2-vel oltó készülék. Kis csónakhoz általában a por a legjobb. Kéznél lévő eszköz lehet a homok, a takaró vagy a nedves szövet, amellyel letakarhatod a lángot. A készüléken szerepel, milyen tüzekhez használható és meddig érvényes.\nÉgő üzemanyagot vagy olajat ne olts vízzel, mert a víz szétteríti. Feszültség alatt álló elektromos berendezést se olts vízzel.\nA sugarat a láng tövére irányítsd. Motortéri tűznél ne nyisd fel teljesen a fedelet, mert azzal levegőt engedsz be.",
		ref: "Gyakorlat 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Milyen felszerelés kötelező egy legalább 7 m hosszú csónakon?",
		reworded: true,
		answer:
			"A hatályos Pravilnik (NN 13/20 és NN 52/20) a felszerelést a hajózási körzet alapján sorolja be. Egy 7 m hosszú és egy rövidebb csónakra ugyanaz kell ugyanabban a körzetben. A hossz a horgony tömegét (7 m-nél 9 kg a főhorgony és 4 kg a segédhorgony), a vontatókötél hosszát (4 csónakhossz) és a kötélbakot (6 m fölött a tatnál is) befolyásolja.\nMindenütt kell horgony kötéllel vagy lánccal, 3 kikötőkötél, egyenként a csónak hosszával megegyező, de legalább 5 m hosszú, vontatókötél, vízálló elemlámpa, gyufa vagy öngyújtó, vödör vízmerővel, szeméttartó, navigációs fények éjszakára és mindenkinek mentőmellény. Beépített motorhoz fáradtolaj-tároló edény és nedvszívó anyag is kell. Lakótérrel ellátott csónakra legalább 1 kg porral, 3 kg CO2-vel vagy 1,8 l habbal töltött készülék kell. Ha a nyitott csónak fartükrére 25 kW-nál erősebb külmotoros benzinmotor van szerelve és a hordozható tartály a szabadban van, minden körzetben legalább 2 kg porral, 5 kg CO2-vel vagy 1,8 l habbal töltött készülék kell.\nA III. körzetben (12 NM-ig, B kategóriával) ezenfelül kell elsősegélydoboz, tartalék horgony, hangjelző eszköz, vészkormányzás (vitorlás vagy egy beépített motor), mentőgyűrű, GNSS, megvilágított iránytű, távcső, naprakész térképek és térképi munkaeszközök, kishajós kézikönyv, a fény- és ködjelzések jegyzéke. Ha a csónak végsebessége 20 csomó fölött van, a IIIc-től az I. körzetig radarreflektor kell. A biztonság kedvéért minden körzetben legyen nálad radarreflektor, ha éjszaka vagy csökkent látási viszonyok között hajózol.\nA 7 m-es mérethatárnál az is számít, hogy A kategóriával legfeljebb 7 m hosszú és 15 kW-os csónakot vezethetsz. A 7 m-nél hosszabb vagy 15 kW-nál erősebb magáncsónakoknál 5 évente kell időszakos szemle, ha van rajtuk vécé, beépített gázkészülékes zárt konyha, többnapos tengeri tartózkodásra alkalmasak, a fedélzet alá beépített motorjuk vagy beépített benzintartályuk van.",
		ref: "Gyakorlat 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt: "Melyik műszerek találhatók a műszerfalon, és mit mutatnak?",
		reworded: true,
		answer:
			"A nyomásmérő az olajnyomást, a hőmérő a hűtőfolyadék (és az olaj) hőmérsékletét, a fordulatszámmérő a percenkénti fordulatokat mutatja. A voltmérő az akkumulátor és a töltés feszültségét, az árammérő a töltőáram vagy a fogyasztás erősségét, az üzemanyagszint-jelző a maradék üzemanyagot jelzi.\nA motort a hang változása, a füst, az ellenőrző vízsugár és a kifolyó víz tapintása alapján is figyelheted.\nMotortól függően körülbelül 60 és 80 °C közötti hőmérséklet és 3 bar körüli olajnyomás normális.",
		ref: "Gyakorlat 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt: "Mit teszel, ha túlmelegszik a motor?",
		answer:
			"Vedd vissza a gázt alapjáratra, figyeld a hőmérsékletet, és ellenőrizd a tengervíz-beömlőt. Nézd meg, nyitva van-e a tengervízszelep, illetve külmotornál jön-e ellenőrző vízsugár a burkolat oldalán.\nHa nem jön ki víz (nincs sugár), tovább emelkedik a hőmérséklet, vagy a túlmelegedés jelzése nem szűnik meg, állítsd le a motort, és keresd meg az okát. Gyakori ok a kopott járókerék vagy a zacskóval, algával eltömődött tengervíz-beömlő.\nA motor egyenletes ellenőrző vízsugár mellett is túlmelegedhet. Hirtelen olajnyomásesésnél azonnal állítsd le a motort.",
		ref: "Gyakorlat 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Hogyan látszanak a csónak fényei elölről és oldalról? Sorold fel az összes kombinációt.",
		reworded: true,
		answer:
			"A fehér árbocfény 225°-ban, a fehér tatfény 135°-ban, az oldalfények pedig egyenként 112,5°-ban világítanak: jobbra zöld, balra vörös.\nSzemből az árbocfényt és mindkét oldalfényt látod. Jobbról az árbocfényt és a zöldet, balról az árbocfényt és a vöröset, hátulról csak a tatfényt.\nHa mindkét oldalfényt egyszerre látod, a jármű egyenesen feléd tart. Ha csak a fehér tatfényt látod, hátulról nézed.\n7 m-nél rövidebb és legfeljebb 7 csomó végsebességű motorcsónak viselhet egyetlen fehér körfényt, valamint lehetőség szerint az oldalfényeket. A 12 m-nél rövidebb motoros jármű oldalfényeket és fehér körfényt is viselhet. 12 m-től 50 m alatt árbocfényt, oldal- és tatfényt visel. 50 m-től két árbocfény kell, a hátsó magasabban.\nA vitorlával haladó vitorlás oldal- és tatfényt visel, árbocfényt nem. 20 m alatt háromszínű lámpát is viselhet az árboccsúcson. Az árboccsúcson kiegészítésként vörös körfényt mutathat zöld körfény fölött, kivéve, ha háromszínű lámpát használ.\nA tatfény feletti sárga fény vontatást jelez.\nEgymás fölötti körfények felülről lefelé: két vörös a manőverképtelen hajóé, vörös-fehér-vörös a korlátozott manőverképességű hajóé, három vörös a merülése miatt korlátozott hajóé, zöld-fehér a vonóhálós halászhajóé, vörös-fehér az egyéb halászhajóé, fehér-vörös a révkalauzhajóé. A horgonyzó hajó elöl fehér körfényt visel, 50 m-től hátul is egyet, alacsonyabban. A megfeneklett hajó a horgonyzási fényeken felül függőlegesen két vörös körfényt visel.\nA vontatóhajó két árbocfényt visel egymás fölött (hármat, ha a vontatmány hosszabb 200 m-nél), emellett oldal- és tatfényt, valamint a tatfény fölött sárga fényt.\nA 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		ref: "Gyakorlat 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Olvasd le a hajó helyzetét.",
		answer:
			"A helyzetet két szám adja meg. Először a földrajzi szélesség (N), majd a földrajzi hosszúság (E), például 43° 25,6' N, 16° 38,7' E. Egy fok 60 perc, a perceket egy tizedesjeggyel írd.\nA szélességi skála a térkép bal és jobb szélén, a hosszúsági skála a felső és alsó szélén fut.",
		ref: "Gyakorlat 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Olvasd le a hajó menetirányát.",
		answer:
			"A menetirány az észak és a hajó orra által bezárt szög, az azimut az észak és egy tárgy iránya által bezárt szög. Mindkettőt 0° és 360° között, az óramutató járásával egyezően mérjük.\nA térképen tedd az egyik háromszögvonalzót az indulási ponttól a célig húzott útvonalra. A másik segítségével csúsztasd elfordítás nélkül, amíg az éle átmegy a legközelebbi irányrózsa középpontján. A szöget a rózsa széléről olvasd le. A 180°-os tévedés elkerülésére képzeld a csónakot az irányrózsa közepére, az orrával a haladási irányba.\nA visszaút iránya a menetirány plusz vagy mínusz 180° (a 45°-ból 225° lesz).",
		ref: "Gyakorlat 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-096",
		area: "karte-navigacija",
		level: "common",
		prompt: "Mérd meg a távolságot.",
		answer:
			"A körző egyik szárát tedd az indulási pontra, a másikat a célra. A nyílást változatlanul hagyva vidd át a körzőt a térkép bal vagy jobb szélén lévő szélességi skálára, nagyjából az útvonal magasságában. Olvasd le a távolságot mérföldben és kábelhosszban.\nA hosszúsági skálán soha ne mérj távolságot, mert egy hosszúsági perc rövidebb egy mérföldnél.\n1 NM = 1852 m, és egy szélességi perccel egyezik meg. 1 kábelhossz egy mérföld tizede. Út = sebesség × idő, 1 csomó pedig egy tengeri mérföld óránként.",
		ref: "Gyakorlat 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-097",
		area: "plovne-oznake",
		level: "B",
		prompt: "Olvasd le a fény jelölését.",
		answer:
			"A jelölés sorrendje: szín, ritmus, időszak (s), magasság (m) és hatótávolság (M). Színek: B fehér, C vörös, Z zöld, Ž sárga.\nFl (Bl) villanó, Oc (Pk) megszakított, Iso (Izo) azonos világos és sötét időtartam, LFl (DBl) legalább 2 s-os hosszú villanás, Q (K) gyors és VQ (VK) nagyon gyors villanások.\nPélda: B C Bl(4) 10s 21m 15-10M. Fehér és vörös fény, 10 s-onként négy villanásból álló csoport. A fény 21 m-rel van a tenger fölött. A fehér 15 mérföldről, a vörös 10 mérföldről látszik.\nA fehér szektor gyakran a bejáratot jelzi, de nem garantál biztonságos áthaladást a teljes szakaszon. Irányváltás előtt ellenőrizd a térképen a helyzetedet, a szektorhatárokat és a veszélyeket. A Pot az elsötétített szektort jelöli, ahol a fény nem látható.",
		ref: "Gyakorlat 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Hol horgonyozhatnak a veszélyes rakományt szállító hajók, és hogyan jelölik ezt?",
		reworded: true,
		answer:
			"A térképen szaggatott keretbe tett horgony jelöli a veszélyes rakományt szállító hajók horgonyzóhelyét. Az álló fekete horgony a többi hajó horgonyzóhelye, az áthúzott horgony pedig horgonyzási tilalmat jelez.\nA parton a tenger alatti kábel vagy csővezeték mindkét végén fehér táblán fejjel lefelé fordított fekete horgony látható. Itt tilos horgonyozni. Kábel vagy csővezeték fölött, valamint hajóútban se horgonyozz.\nA veszélyes rakományt szállító hajók horgonyzóhelyeit a hajózási kézikönyv is felsorolja. A csónakoknak nincs külön szabályuk ilyen horgonyzóhely mellett, ezért a szokásos módon horgonyozz. Szép időben a tengerfenék és az orrgörgő közötti függőleges távolság 3-4-szeresének megfelelő láncot engedj ki.",
		ref: "Gyakorlat 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt: "Hogy néznek ki a kardinális jelek, és milyen fényritmusuk van?",
		reworded: true,
		answer:
			"A kardinális jel a veszély mellett áll, és mutatja, melyik oldalon biztonságos a víz. A neve a kerülés iránya. Az északi jelet északról kerüld.\nÉszak: mindkét kúp csúcsa felfelé mutat, fekete a sárga fölött, fehér fény folyamatos villanásokkal (Q vagy VQ).\nKelet: a kúpok talpa egymás felé néz, fekete, sárga sáv, fekete, 3 villanás (VQ(3) 5s vagy Q(3) 10s).\nDél: mindkét kúp csúcsa lefelé mutat, sárga a fekete fölött, 6 villanás és egy hosszú (VQ(6)+LFl 10s vagy Q(6)+LFl 15s).\nNyugat: a kúpok csúcsa egymás felé néz, sárga, fekete sáv, sárga, 9 villanás (VQ(9) 10s vagy Q(9) 15s).\nA kúpok csúcsa a fekete részekre mutat. A villanások száma az óralapot követi: 3, 6, 9, az északi pedig 12 óránál van.",
		ref: "Gyakorlat 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt: "Milyen a jugo, a bura és a maestral, és miről ismered fel őket?",
		reworded: true,
		answer:
			"Bura (NE): hideg és száraz, a szárazföldről fúj hirtelen, lökésekben (refule). Orkánerejűvé válhat, és az Adria legveszélyesebb szele. A part menti hegyeken fehér felhősapka, száraz és tiszta levegő, valamint emelkedő légnyomás jelzi. Ha észreveszed a jeleket, azonnal keress védett helyet.\nJugo (SE): meleg és nedves, egyenletesen fúj a tenger felől, fokozatosan erősödik, hosszú és nagy hullámokat, felhőket és esőt hoz. Csökkenő légnyomás, délkeleti pára és egyre több felhő jelzi.\nMaestral (NW): kellemes nyári szél. Délelőtt indul, kora délután a legerősebb, napnyugta felé gyengül. A rendszeres maestral tartósan szép időt jelez. Éjszaka a szárazföld felől fújó gyenge burin váltja fel.\nTengerszint: bura idején alacsonyabb (apály), jugo idején magasabb (dagály).",
		ref: "Gyakorlat 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Hogyan kezeld az oldalhullámokat kikötőbe vagy jachtkikötőbe hajózáskor?",
		reworded: true,
		answer:
			"Behajózáskor is ügyelj arra, hogy a szél és a hullám ne érje közvetlenül a csónak oldalát. Az oldalhullám könnyen megbillenti vagy felborítja a kis csónakot. A hullámokat ferdén fogadd az orrnál, soha ne merőlegesen.\nHa a hullám a bejárat irányára merőleges, cikkcakkban (bordižanje) haladj, hogy végig ferdén érjen.\nA legkisebb biztonságos sebességgel hajózz be és ki, és figyelj a felszínen úszó kötelekre, mert feltekeredhetnek a hajócsavarra. Ha leáll a motor, a viharhorgony a hullám felé tartja az orrot.\nGyakorlati tanács (nem vizsgaanyag): a puffereket és a köteleket készítsd elő a bejárat előtt. Várd ki a nagyobb hullámok sorozatai közti nyugalmat. Tarts akkora sebességet, hogy a csónak még reagáljon a kormányra.",
		ref: "Gyakorlat 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Köss bulint és horgonycsomót.",
		answer:
			"A bulin erős hurok a kötél végén, amely nem szorul össze. Kötélbakhoz rögzítésre és mentésre használható.\nAz álló részen készíts egy kis hurkot, és alulról húzd át rajta a szabad véget. Kerüld meg a véggel az álló részt hátulról, vezesd vissza ugyanazon a hurkon át, majd húzd meg. Így jegyezheted meg: a nyúl kijön a lyukból, megkerüli a fát, és visszabújik.\nA horgonycsomó a kötelet a horgonykarikához vagy a horgonylánc seklijéhez köti:\n1. A szabad véget húzd át kétszer a horgonykarikán vagy a lánc seklijén. A második menetet hagyd kissé lazán.\n2. Vezesd a véget az álló rész fölött, majd húzd át mindkét menet alatt. Ez az első félcsomó.\n3. Kerüld meg a véggel ismét az álló részt, és húzd át az így létrejött hurkon. Ez a második félcsomó.\n4. Húzd meg, és a szabad véget kösd vékony kötéllel az álló részhez, mert a horgonyt nem kell naponta kioldani.\nMindkét csomót igazi kötélen gyakorold, amíg biztosan meg tudod kötni.",
		ref: "Gyakorlat 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Betűzd a neved.",
		answer:
			"Ha rossz a vétel vagy nehezen érthető a szó, minden betű helyett mondd a nemzetközi táblázatban hozzá rendelt szót. Kitalált szót ne használj.\nA Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nA Č, Ć, Đ, Š és Ž betű nincs a táblázatban. Betűzd az alapbetűt, és szükség esetén jelezd a mellékjelet. Számjegyek: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (a kérdésekben gyakran csak az első rész szerepel, például nada, una, biso).\nPélda: Galeb: Golf, Alfa, Lima, Echo, Bravo. Beszélj lassan és érthetően.",
		ref: "Gyakorlat 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Adj le SECURITE közleményt.",
		answer:
			"A SECURITE a hajózás veszélyeire, például sodródó fatörzsre vagy kialudt jelzőfényre figyelmeztet.\nAz előzetes bejelentést a 16-os csatornán add le: SECURITE háromszor, minden állomásnak háromszor, itt és a kishajó neve háromszor, majd mondd meg, melyik munkacsatornán adod le a tájékoztatást.\nA tájékoztatást azon a munkacsatornán add le. Mondd el, mit észleltél, hol (pozíció) és mikor, majd zárd a Vége szóval.",
		ref: "Gyakorlat 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "Melyek a rádióállomás részei?",
		reworded: true,
		answer:
			"A hajó VHF-rádióállomása négy részből áll: adóvevő (vesz és sugároz), kézibeszélő (hallgató, mikrofon és adásgomb), antenna, áramforrás (egyenáram, általában 12 V-os akkumulátor).\nA fő kezelőszervek: Volume (be- és kikapcsolás, hangerő), Squelch (zajzár, csak addig állítsd, amíg megszűnik a zaj), Dual watch (a 16-os és egy másik csatorna figyelése), a vörös 16-os gomb, az 1/25 W teljesítményváltó és a mikrofon PTT adásgombja.\nA botantenna minden irányban ad és vesz. Szereld minél magasabbra, a rádióállomás pedig legyen kéznél a kormányállásból. Soha ne ellenőrizd a működését a 16-os csatornán.\nKell még a hajó rádióállomásának engedélye (a HAKOM adja ki) és a rádiónapló, amelyet az első használat előtt a kikötőkapitányság hitelesít.",
		ref: "Gyakorlat 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Melyik csatornákat használják a parti rádióállomások, a jachtkikötők és a kikötőkapitányságok? Mikor tartanak rádióügyeletet?",
		reworded: true,
		answer:
			"A parti rádióállomások (Rijeka radio, Split radio, Dubrovnik radio) folyamatosan figyelik a 16-os csatornát. A Split radio a 07-es, 21-es, 23-as, 28-as, 81-es és 84-es csatornán közleményeket és előrejelzést sugároz naponta négyszer, 05:45, 12:45, 19:45 és 00:45 UTC-kor (a helyi idő télen egy, nyáron két órával későbbi). A középső Adria rögzített jelentését a 67-es csatornán folyamatosan ismétlik horvátul, angolul, németül és olaszul (régebbi kézikönyvek szerint nagyjából tízpercenként).\nKikötőkapitányság: 10-es csatorna, folyamatosan (24 órán át). Kirendeltség: 10-es csatorna, munkaidőben.\nJachtkikötők és kis kikötők: 17-es csatorna, folyamatosan, legfeljebb 1 W teljesítménnyel.\nKikötői hatóságok (kikötői műveleti központ): 09-es csatorna, folyamatosan. Révkalauzok: 12-es csatorna, ügyelet idején.",
		ref: "Gyakorlat 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "Mi a DSC, és hogyan használod?",
		reworded: true,
		answer:
			"A GMDSS a globális tengeri vészjelző és biztonsági rendszer. A horvát tenger az A1 körzetbe tartozik, ezért elegendő a VHF.\nA DSC (digitális szelektív hívás) rövid digitális üzenetet küld a 70-es csatornán. Minden állomásnak kilencjegyű MMSI-száma van. Az első három számjegy az országot jelöli (Horvátországé 238). Hívástípusok: Distress, Urgency, Safety, Routine és Ship's business.\nVészhelyzetben emeld fel a DISTRESS gomb fedelét, ha szükséges, válaszd ki a veszély típusát, és tartsd lenyomva a gombot néhány másodpercig. Ezután azonnal adj le hangos MAYDAY-hívást a 16-os csatornán.\nA téves riasztást azonnal vond vissza a 16-os csatornán. Mondd be a nevedet, a hívójeledet és az MMSI-számodat.\nDSC-hívás érkezésekor a készülék hangjelzést ad. Nézd meg a kijelzőt. A szokásos egyéni hívást DSC-vel igazold vissza, és válts a hívás által javasolt csatornára. DSC-vészjelzésnél a 16-os csatornán jelentkezz. Part menti vizeken a parti állomások reagálnak elsőként a DSC-vészjelzésre.",
		ref: "Gyakorlat 23",
		source: "qa-doc-question",
	},
];

export default translation;
