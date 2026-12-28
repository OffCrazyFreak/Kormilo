import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Milyen fényeket visel a hajó éjszaka?",
		reworded: true,
		answer:
			"A fehér árbocfény 225°-ban, a fehér tatfény 135°-ban, az oldalfények pedig egyenként 112,5°-ban világítanak: jobbra zöld, balra vörös.\nSzemből az árbocfényt és mindkét oldalfényt látod. Jobbról az árbocfényt és a zöldet, balról az árbocfényt és a vöröset, hátulról csak a tatfényt.\nHa mindkét oldalfényt egyszerre látod, a jármű egyenesen feléd tart. Ha csak a fehér tatfényt látod, hátulról nézed.\n7 m-nél rövidebb és legfeljebb 7 csomó végsebességű motorcsónak viselhet egyetlen fehér körfényt, valamint lehetőség szerint az oldalfényeket. A 12 m-nél rövidebb motoros jármű oldalfényeket és fehér körfényt is viselhet. 12 m-től 50 m alatt árbocfényt, oldal- és tatfényt visel. 50 m-től két árbocfény kell, a hátsó magasabban.\nA vitorlával haladó vitorlás oldal- és tatfényt visel, árbocfényt nem. 20 m alatt háromszínű lámpa is használható az árboccsúcson.\nA tatfény feletti sárga fény vontatást jelez.\nEgymás fölötti körfények felülről lefelé: két vörös a manőverképtelen hajóé, vörös-fehér-vörös a korlátozott manőverképességű hajóé, három vörös a merülése miatt korlátozott hajóé, zöld-fehér a vonóhálós halászhajóé, vörös-fehér az egyéb halászhajóé, fehér-vörös a révkalauzhajóé. A horgonyzó hajó elöl fehér körfényt visel, 50 m-től hátul is egyet, alacsonyabban. A megfeneklett hajó a horgonyzási fényeken felül függőlegesen két vörös körfényt visel.\nA vontatóhajó két árbocfényt visel egymás fölött (hármat, ha a vontatmány hosszabb 200 m-nél), emellett oldal- és tatfényt, valamint a tatfény fölött sárga fényt.\nA 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		ref: "Szóbeli 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Hogyan előzöd meg az ütközést a tengeren, és melyiknek van elsőbbsége: a vitorlásnak, a hajónak vagy a vontatónak?",
		reworded: true,
		answer:
			"Az elsőbbségi sorrend: manőverképtelen és korlátozott manőverképességű hajó, halászatot végző hajó, vitorlával haladó vitorlás, motoros jármű. A motoros jármű minden előtte felsorolt járműnek kitér.\nA vontatóhajó két árbocfényt visel függőlegesen, a tatfény fölött pedig sárga fényt. Ha vontatás közben nem tud szabadon manőverezni, vörös, fehér, vörös fényt mutat (korlátozott manőverképesség). Ilyenkor a halászhajó, a vitorlás és a motoros jármű is kitér előle.\nA motoros jármű kitér a vitorlával haladó vitorlás elől, kivéve, ha a vitorlás előzi.\nA merülése miatt korlátozott hajót (három vörös fény vagy henger) nem akadályozhatod.\nKét keresztirányban közelítő motoros járműnél az tér ki, amelyik jobbról látja a másikat. Szembetalálkozáskor mindkettő jobbra tér ki. Előzéskor az előző tér ki.\nKét vitorlásnál, ha különböző oldalról kapják a szelet, a bal oldalról szelet kapó tér ki. Ha ugyanarról az oldalról kapják, a szél felőli tér ki.\nA kikötőből kilépő járműnek elsőbbsége van a behajózóval szemben. A kikötőbejárattól 1 NM-en belül a legfeljebb 20 m hosszú járműveknek ki kell térniük a nagyobbak útjából.",
		ref: "Szóbeli 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "Mennyire közelítheted meg a partot?",
		answer:
			"Szokásos hajózáskor 15 m-nél rövidebb járművel legalább 50 m, 15 m-től 30 m alatti járművel 150 m, 30 m-es vagy hosszabb járművel 300 m távolságot tarts a parttól.\nSiklás csak a parttól 300 m-nél távolabb megengedett. A 15 m-nél rövidebb járműnek 50 m-t kell tartania a kiépített fürdőhely határától. Természetes fürdőhely partjától 150 m-nél közelebb tilos horgonyozni.\nKözelebb mehetsz a parthoz a kikötőbe be- vagy onnan kihajózáskor, horgonyzáskor, a partnál kikötéskor vagy ha ezt a hajóút vonala megköveteli. Lassíts annyira, hogy könnyen és gyorsan tudj fordulni és megállni. A parttól 300 m-ig legfeljebb 8 csomóval haladhatsz.",
		correction:
			"A hatályos NN 52/25 szerinti parttávolság a hajó hosszától függ. A parttól 300 m-en belül legfeljebb 8 csomóval haladhatsz.",
		ref: "Szóbeli 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt: "Mit jelent a jelzés, amelyen a horgony fejjel lefelé látható?",
		answer:
			"A parton a fehér táblán lévő, fejjel lefelé fordított fekete horgony a víz alatti létesítmény (kábel vagy csővezeték) két végét jelöli. Jelentése: tilos horgonyozni.\nA térképen a hullámos bíbor vonal kábelt, a szaggatott bíbor vonal felirattal csővezetéket jelöl. Fölöttük tilos a horgonyzás és a fenékvonóhálós halászat.\nMás horgonyjelek: az álló fekete horgony horgonyzóhely, az áthúzott horgony horgonyzási tilalom, a szaggatott keretbe tett horgony veszélyes rakományt szállító hajók horgonyzóhelye.",
		ref: "Szóbeli 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt: "Mit jelez a narancssárga vagy sárga bója a tengeren?",
		answer:
			"Búvár van alatta, aki a felszínen legalább 30 cm átmérőjű sárga vagy narancssárga bóját vontat (NN 72/21, 51. cikk). A szabadidős búvár a merülőhelyet legalább 30 cm átmérőjű narancssárga vagy vörös bójával, illetve búvárzászlóval (narancssárga téglalap fehér átlóval, vagy az A zászló) jelöli (NN 47/99, 4. cikk). Éjszaka a bója villogó fénye legalább 300 m-ről látható.\nLassíts, és maradj legalább 50 m-re a jelzéstől. A búvár a közelben van, de nem feltétlenül közvetlenül a bója alatt.",
		ref: "Szóbeli 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Hogyan olvasod le a világítótorony jelzéséről a fény színét, hatótávolságát és tengerszint feletti magasságát?",
		answer:
			"A jelölés sorrendje: szín, ritmus, időszak (s), magasság (m) és hatótávolság (M). Színek: B fehér, C vörös, Z zöld, Ž sárga.\nRitmus: F folyamatos, Fl (Bl) villanó, Oc (Pk) megszakított, Iso (Izo) azonos világos és sötét időtartam, LFl (DBl) legalább 2 s-os hosszú villanás, Q (K) gyors és VQ (VK) nagyon gyors villanások.\nPélda: B C Bl(4) 10s 21m 15-10M. Fehér és vörös fény különböző szektorokban, négy villanásból álló csoportokban. A csoport 10 s-onként ismétlődik. A fény 21 m-rel van a tenger fölött. A fehér 15 mérföldről, a vörös 10 mérföldről látszik.\nMásik példa: B Izo 4s 12m 6M. Fehér fény, azonos idejű világos és sötét szakasszal, 4 s-os periódussal, 12 m-rel a tenger fölött, 6 mérföld hatótávolsággal.\nA fehér szektor gyakran a bejáratot jelzi, de nem garantál biztonságos áthaladást a teljes szakaszon. Irányváltás előtt ellenőrizd a térképen a helyzetedet, a szektorhatárokat és a veszélyeket. A Pot az elsötétített szektort jelöli, ahol a fény nem látható.",
		ref: "Szóbeli 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Melyik szél melyik irányból fúj a szélrózsán?",
		reworded: true,
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nA szelet arról az irányról nevezzük el, ahonnan fúj.\nA bura hideg és száraz szárazföldi szél, a jugo meleg és nedves tengeri szél, a maestral nyári tengeri szél, a szép idő jele.\nA térkép irányrózsájával menetirányt és azimutot határozhatsz meg. 0° észak, 90° kelet, 180° dél, 270° nyugat, az óramutató járásával egyezően.",
		ref: "Szóbeli 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Melyik tengerfenék a legjobb horgonyzáshoz, és melyik horgonyt válaszd?",
		answer:
			"Az iszap és a homok a legjobb, mert a horgony jól beássa magát (a homok csak nyugodt időben tart jól). A kavics gyengébben tart, és csak nyugodt időben megfelelő. A kő a legrosszabb, mert a horgony nem tart vagy beszorul. A térképen az M, P, Š és K betűk mutatják, milyen a fenék.\nA Danforth lapos horgony, két széles karral. Homokban és iszapban jól tart. A Hall mozgó karú, nagyobb hajókhoz való. A négyágú csáklyahorgony (mačak) kis csónakokhoz való.\nSzép időben a tengerfenék és az orrgörgő közötti függőleges távolság 3-4-szeresének megfelelő láncot vagy kötelet engedj ki, szélben többet.",
		ref: "Szóbeli 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Hány kötélnek kell a fedélzeten lennie?",
		answer:
			"Minden hajózási körzetben legalább 3 kikötőkötél kell (egyenként a csónak hosszával egyező, legalább 5 m hosszú), egy 4 csónakhossznyi vontatókötél, valamint horgony horgonykötéllel vagy lánccal.\nOldallal kikötéshez orrkötelet, tatkötelet és rugókötelet használj.",
		correction:
			"A kötél jelenleg előírt hossza a csónakéval egyezik meg, de legalább 5 m.",
		ref: "Szóbeli 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Melyik felszerelés kötelező a fedélzeten, és mit érdemes még magaddal vinni?",
		answer:
			"Mindenütt kötelező a horgony horgonykötéllel vagy lánccal és tartalék kötéllel vagy lánccal, az orrban kötélbak (6 m fölött a tatnál is), 3, a csónakkal egyező hosszú, de legalább 5 m-es kikötőkötél, 4 csónakhossznyi vontatókötél, vízálló elemlámpa, 2 doboz gyufa vagy öngyújtó, vödör vízmerővel, szeméttartó és éjszaka navigációs fények. Beépített motorhoz fáradtolaj-tároló edény és nedvszívó anyag kell, a IV. körzetben motor nélkül 2 evező. Mindenkinek kell mentőmellény.\nElsősegélydoboz a IIIc körzettől a III.-ig. Ha a csónak végsebessége 20 csomó fölött van, a IIIc-től az I. körzetig radarreflektor kell. A biztonság kedvéért minden körzetben legyen nálad radarreflektor, ha éjszaka vagy csökkent látási viszonyok között hajózol. Tartalék horgony és hangjelző a IIIb körzettől. Vészkormányzás a IIIa körzettől (vitorlás vagy egy beépített motor). A III. körzettől mentőgyűrű, GNSS, megvilágított iránytű, távcső, naprakész térképek és térképi munkaeszközök, kishajós kézikönyv, a fény- és ködjelzések jegyzéke.\nMentőtutaj: magánhasználatú csónakon a II. és I. körzetben, üzleti célún a III., II. és I. körzetben.\nCsak a II. és I. körzetben kell VHF DSC-rádió (a 2006. július 1. előtt épült csónakokon új készülék felszereléséig hagyományos VHF is használható), sípos és fényjelzős mentőmellény, 3 ejtőernyős rakéta, 3 kézi fáklya és úszó füstjelző (1 a II., 2 az I. körzetben). EPIRB csak az I. körzetben kell.\nA fedélzet alá beépített meghajtással felszerelt új és meglévő csónakoknak az I. és II. körzetben 2026. 12. 31-ig vészáramforrással kell rendelkezniük. Ennek hat órán át egyszerre kell tudnia ellátni a csónakra felszerelt előírt rendszereket, például a navigációs fényeket és a rádióberendezést.\nSzén-monoxid-érzékelő rendszer (CO) kell minden olyan csónakra, amelynek a fedélzete alatt az utasoknak vagy a legénységnek tartózkodóhelye van, vagy ahol a fedélzet alatti zárt konyhában gázberendezés, mosogató vagy mindkettő van. A rendszert a hálókabinokba, a gázberendezéssel vagy mosogatóval felszerelt konyhákba és a főfedélzetről megközelíthető, különálló zárt mosdóhelyiségekbe kell beépíteni. Lakótérrel ellátott csónakon legalább 1 kg porral, 3 kg CO2-vel vagy 1,8 l habbal töltött készülék kell. Ha a nyitott csónak fartükrére 25 kW-nál erősebb külmotoros benzinmotor van szerelve és a hordozható tartály a szabadban van, minden körzetben legalább 2 kg porral, 5 kg CO2-vel vagy 1,8 l habbal töltött készülék kell. Vízi robogón biztonsági csuklópánt kell, és minden utazó mentőmellényt és védősisakot visel. A 20 csomónál gyorsabb nyitott csónakokra és gumicsónakokra szintén kell csuklópánt.\nA kötelezőn felül ajánlott: tartalék horgony a IV. és IIIc körzetben is, 2 evező vagy segédmotor, csáklya (mezomarinero), kanna tartalék üzemanyaggal, elegendő ivóvíz, védősisak és síp.",
		correction:
			"A felszerelést a hajózási körzet határozza meg (NN 13/20 és NN 52/20), a csónak hosszától függetlenül.",
		ref: "Szóbeli 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Melyek a rádiótelefon-forgalom munkacsatornái?",
		answer:
			"A tengeri VHF-csatornák számozása többek között az 1-től 26-ig és a 60-tól 88-ig terjedő tartományt foglalja magában. Ezeken kívül létezik például az 1027-es és az 1028-as csatorna is. A 70-es csak DSC-re szolgál.\n16-os csatorna (156,8 MHz): vészhelyzetek, biztonsági közlemények és hívások. A parti állomások folyamatosan figyelik.\nKikötőkapitányság: 10, jachtkikötők: 17 (legfeljebb 1 W), kikötői hatóságok: 09, révkalauzok: 12.\nA munkacsatornát a 16-os csatornán egyeztetitek. Az ottani hívás legfeljebb egy percig tarthat.",
		ref: "Szóbeli 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan jelzel helyesen vészhelyzetet rádión?",
		answer:
			"MAYDAY-hívást csak akkor adj le, ha emberek vagy a hajó közvetlen, súlyos veszélyben vannak. Például valaki a vízbe esett, és nem tudod azonnal kiemelni. Csatorna: 16, teljesítmény: 25 W. A döntést a csónakvezető hozza meg.\nSorrend: 1. Háromszor MAYDAY. 2. Itt, háromszor a csónak neve, majd a hívójel. 3. MAYDAY, egyszer a név és a hívójel. 4. Helyzet. 5. A veszély jellege. 6. A szükséges segítség. 7. A fedélzeten lévők száma és egyéb fontos információk. 8. Vétel (OVER).\nTelefonon is jelezhetsz: MRCC Rijeka 195 vagy 112. Ha van DSC, először nyomd meg a vörös DISTRESS gombot, majd azonnal adj le hangos MAYDAY-hívást a 16-os csatornán.\nMAYDAY RELAY üzenetet akkor küldj, ha más került veszélybe, és a bajban lévő jármű maga nem tud jelentkezni. A mentés idejére az irányító állomás a SEELONCE MAYDAY szavakkal rendel el rádiócsendet, amit SEELONCE FEENEE-vel old fel.\nPélda: MAYDAY, MAYDAY, MAYDAY. Itt a Galeb, Galeb, Galeb csónak, hívójel Novenine Alfa Bissotwo Oktoeight Unaone Setteseven. MAYDAY, Galeb csónak, 9A2817. Helyzet: északi szélesség 43 fok 20 perc, keleti hosszúság 016 fok 18 perc. Tűz van a motortérben, nem tudjuk eloltani. Sürgős segítséget kérünk. Négyen vagyunk a csónakon. Vétel.",
		correction:
			"Ember a vízben: ha szem elől téveszted vagy nem tudod kimenteni, adj le azonnal MAYDAY-hívást a 16-os csatornán, vagy hívd a 195-öt (MRCC Rijeka).",
		ref: "Szóbeli 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Hogyan határozod meg a menetirányt háromszögvonalzókkal a térképen?",
		reworded: true,
		answer:
			"A menetirány az észak és a hajó orra által bezárt szög, az azimut az észak és egy tárgy iránya által bezárt szög. Mindkettőt 0° és 360° között, az óramutató járásával egyezően mérjük.\nA térképen tedd az egyik háromszögvonalzót az indulási ponttól a célig húzott útvonalra. A másik segítségével csúsztasd elfordítás nélkül, amíg az éle átmegy a legközelebbi irányrózsa középpontján. A szöget a rózsa széléről olvasd le. A 180°-os tévedés elkerülésére képzeld a csónakot az irányrózsa közepére, az orrával a haladási irányba.\nA visszaút iránya a menetirány plusz vagy mínusz 180° (a 45°-ból 225° lesz).",
		ref: "Szóbeli 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "Hogyan számítod ki a távolságot a tengeri térképen?",
		reworded: true,
		answer:
			"A körző egyik szárát tedd az indulási pontra, a másikat a célra. A nyílást változatlanul hagyva vidd át a körzőt a térkép bal vagy jobb szélén lévő szélességi skálára, nagyjából az útvonal magasságában. Olvasd le a távolságot mérföldben és kábelhosszban.\nA hosszúsági skálán soha ne mérj távolságot, mert egy hosszúsági perc rövidebb egy mérföldnél.\n1 NM = 1852 m, és egy szélességi perccel egyezik meg. 1 kábelhossz egy mérföld tizede. Út = sebesség × idő, 1 csomó pedig egy tengeri mérföld óránként.",
		ref: "Szóbeli 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Kérhetik a vizsgán, hogy köss csomót? Melyiket?",
		reworded: true,
		answer:
			"A vizsgáztatók kérhetnek egy vagy két csomót, leggyakrabban bulint. A leggyakoribbak a lapcsomó, a takácscsomó, a szorítónyolcas, a bulin, a nyolcas csomó és a horgonycsomó.\nA bulin erős hurok a kötél végén, amely nem szorul össze. Kötélbakhoz rögzítésre és mentésre használható.\nAz álló részen készíts kis hurkot, és alulról húzd át rajta a szabad véget. Kerüld meg a véggel az álló részt hátulról, vezesd vissza ugyanazon a hurkon át, majd húzd meg. Így jegyezheted meg: a nyúl kijön a lyukból, megkerüli a fát, és visszabújik.",
		ref: "Szóbeli 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "Mi az azimut?",
		answer:
			"Az azimut az északi irány és egy tárgy, például világítótorony iránya közti szög. 0° és 360° között, az óramutató járásával egyezően mérjük.\nA menetirány az északi irány és a csónak orrának iránya közti szög.",
		ref: "Szóbeli 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "Hogyan határozod meg az azimutot?",
		reworded: true,
		answer:
			"Az azimut az észak és a tárgy iránya közötti szög. A térképen ugyanúgy olvasd le, mint a menetirányt. Két háromszögvonalzóval told át a vonalat a legközelebbi irányrózsa közepéig, majd olvasd le a fokot a rózsa szélén.\nAz iránytűvel mért azimutot korrigáld a deviációval és a mágneses deklinációval, majd húzd meg a vonalat a tárgyból kiindulva. Két tárgy egyidejű azimutja a vonalak metszéspontjában adja meg a helyzetet. Akkor a legjobb, ha a vonalak közel derékszögben metszik egymást.\nMásik módszer a relatív irányszög használata. Mérd meg a tárgyat, amikor 45°-ra van az orrtól, majd akkor, amikor oldalt van (90°). A két mérés között megtett út megegyezik a tárgy oldaltávolságával.",
		ref: "Szóbeli 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Víz jut a csónakba, és vihar van. Mit teszel?",
		answer:
			"Mindenki azonnal vegye fel a mentőmellényét. Szivattyúval vagy vödörrel távolítsd el a vizet. Zárd le a lyukat (dugóval, ronggyal, párnával), és ellenőrizd a nyitott szelepeket.\nAdj le MAYDAY-hívást a 16-os VHF-csatornán. Mondd be a helyzetedet, a veszély jellegét, a szükséges segítséget és a létszámot. Ha van DSC, nyomd meg a DISTRESS gombot. Hívhatod az MRCC Rijeka központot a 195-ös számon vagy a 112-t is.\nHa a csónak nem menthető meg, vidd ki a hajóútból, és fenekeltesd meg alkalmas helyen. Az elhagyást a vezető rendeli el. Vigyél magaddal mindent, ami úszik.",
		ref: "Szóbeli 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt: "A motor meghibásodik és leáll. Mit teszel?",
		answer:
			"Először ügyelj rá, hogy a szél vagy az áramlás ne sodorjon a partra vagy egy szirtre. Ha a víz elég sekély, vess horgonyt. Ezután nyugodtan keresd meg a hibát. Ellenőrizd sorban az üzemanyagot, az üzemanyag-ellátást, az olajat, a hűtést, az akkumulátort és a hajócsavar szabad mozgását.\nHa a motor nem indítható be, és senki nincs közvetlen veszélyben, adj le PAN PAN hívást a 16-os csatornán. Add meg a helyzetedet, a hibát, a kért segítséget (például vontatást) és a létszámot.\nHa túl mély a víz a horgonyzáshoz, és sodornak a hullámok, a viharhorgony a hullám felé tartja az orrot, és lassítja a sodródást.",
		ref: "Szóbeli 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt: "Betűzd a sziget nevét a nemzetközi betűzőábécével.",
		answer:
			"A nemzetközi táblázat szerint betűzz: A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nVis szigete: Victor, India, Sierra.\nA Č, Ć, Đ, Š és Ž betű nincs a táblázatban. Betűzd az alapbetűt, és szükség esetén jelezd a mellékjelet.",
		ref: "Szóbeli 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt: "Mit tegyél a motor fáradt olajával? Hol add le?",
		answer:
			"A fáradt olajat és a szűrőket a csónakon a fáradtolaj-tároló edénybe tedd, majd add le őket a parton. Beépített motornál kötelező ilyen edényt tartani.\nOlajos fenékvizet ne szivattyúzz a tengerbe. Itasd fel az olajat, és add le a kikötőben.\nHa olaj jut a tengerbe, szüntesd meg a szivárgást, határold körül és itasd fel a foltot. Azonnal értesítsd a kikötőkapitányságot, vagy hívd a 195-öt.",
		ref: "Szóbeli 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt: "Hogyan zajlik a tankolás?",
		answer:
			"1. Állj be, és kösd ki szilárdan a csónakot. 2. Állítsd le a motort, és kapcsold ki, ami szikrát okozhat. 3. Szálljanak ki az utasok, csak a legénység maradjon a csónakon. 4. Tiltsd meg a dohányzást és a nyílt láng használatát. 5. Készítsd elő a tűzoltó készüléket. 6. Zárd le a fedélzeti nyílásokat. 7. Vezesd el a statikus elektromosságot. 8. Tankolj. A csónakvezető végig maradjon a töltőnyílásnál. 9. Tankolás után szellőztesd ki a motor és a tartály terét. 10. Csak ekkor indítsd be a motort, majd szálljanak be az utasok.\nA kiömlött üzemanyagot soha ne öblítsd le vízzel. Itasd fel száraz ronggyal vagy nedvszívó anyaggal.",
		ref: "Szóbeli 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: "Mi található a csónak kormányállásánál?",
		answer:
			"A kormánynál találod a kormányt, a váltókart (indítás előtt üres állásban), a külmotor biztonsági zsinórját (vészleállító), a motor műszereit és a kormányállásból elérhető VHF-rádiót.\nA műszerek: nyomásmérő (olajnyomás), hőmérő, fordulatszámmérő, voltmérő, árammérő és üzemanyagszint-jelző. A normál olajnyomás körülbelül 3 bar, a normál hőmérséklet 60 és 80 °C között van, motortól függően.\nA IIIa körzettől a vitorláson vagy az egy beépített motoros csónakon vészkormányzó eszköz is kell.\nVan még mágneses iránytű nem mágnesezhető házzal, kardánfelfüggesztéssel, irányvonallal és világítással. A telefont és a vastárgyakat tartsd távol az iránytűtől.",
		ref: "Szóbeli 23",
		source: "qa-doc-question",
	},
];

export default translation;
