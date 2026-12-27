import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt: "Mit jelent az A és a B kategória, és mire jogosítanak?",
		reworded: true,
		answer:
			"A kategória (15 éves kortól): saját célú, legfeljebb 7 m hosszú, legfeljebb 15 kW-os motorral felszerelt kishajó a IIIa, IIIb, IIIc és IV. körzetben, vagyis a parttól legfeljebb 6 NM-re.\nB kategória (16 éves kortól): a III. és IV. körzet, vagyis a parttól legfeljebb 12 NM-re. Legfeljebb 18 m hosszú, saját célú vagy személyzet nélkül bérelt jachtot is vezethetsz. A B kategória az A összes jogosultságát magában foglalja.\n15 kW-nál erősebb motorú kishajót 18 éves kortól vezethetsz.",
		ref: "1. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt:
			"Hogyan határolják el a hajózási körzeteket, és milyen messze vannak a parttól?",
		reworded: true,
		answer:
			"I: minden tenger. II: a legközelebbi parttól 20 NM-ig. III: 12 NM-ig. IIIa: 6 NM-ig. IIIb: 3 NM-ig. IIIc: 1 NM-ig. IV: kikötők, öblök, folyótorkolatok és a folyók tengerről hajózható szakaszai.\nA távolságot a szárazföld vagy egy sziget legközelebbi partjától mérik. 1 NM = 1852 m.",
		correction:
			"Jelenleg a körzeteket a parttól mért távolság alapján határozzák meg (NN 13/20, 37. cikk).",
		ref: "2. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Melyik csomókat kell ismerned, és mire valók (állóhurok, laposcsomó, zászlócsomó, nyolcas, szorítónyolcas)?",
		reworded: true,
		answer:
			"Állóhurok (palstek): erős, nem szoruló hurok a kötél végén. Kikötőbakra kötheted vele a kötelet, és embert is menthetsz vele.\nLaposcsomó: két egyforma vastag kötelet köt össze.\nZászlócsomó: két különböző vastagságú kötelet köt össze.\nNyolcas: megvastagítja a kötél végét, hogy ne csússzon ki a csigából vagy a nyílásból.\nSzorítónyolcas: gyors kötés oszlopra, korlátra vagy kikötőbakra, és a fender felkötésére is használható. Ha hosszabb időre kötsz ki, biztosítsd még egy félcsomóval.\nA vizsgán leggyakrabban állóhurkot kell kötnöd.",
		ref: "3. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Mit kell tudnod a térképes munkáról: helyzet, útirány, irányszög, távolság és jelek?",
		reworded: true,
		answer:
			"Helyzet: először a szélesség (N), majd a hosszúság (E), például 43° 25,6' N, 16° 38,7' E. Két módszer: 1. Két objektum két egyidejű irányszöge. A helyzet a vonalak metszéspontja. 2. Orrszög: mérd meg az objektumot az orrtól számított 45°-nál, majd újra, amikor pontosan oldalt van (90°). A két mérés között megtett út (út = sebesség × idő) megegyezik az oldalt lévő objektum távolságával. Radarral egyetlen objektum irányszöge és távolsága is megadja a helyzetet.\nAz útirány az észak és a hajóorr közötti szög, az irányszög pedig az észak és az objektum iránya közötti szög. Mindkettőt 0°-tól 360°-ig mérjük az óramutató járásával megegyezően.\nÚtirány leolvasása: tedd az egyik térképvonalzót az indulási ponttól a célpontig húzott vonalra. A másik segítségével csúsztasd el elfordítás nélkül, amíg az éle átmegy a legközelebbi tájolórózsa középpontján. Olvasd le a szöget a rózsa szélén. Hogy elkerüld a 180°-os tévedést, képzeld a hajóorrt a rózsa közepére, a haladás irányába.\nAz ellenirányt 180° hozzáadásával vagy kivonásával kapod (45°-ból 225° lesz).\nTedd a körző egyik hegyét az indulási pontra, a másikat a célpontra. A nyílását változatlanul hagyva vidd át a körzőt a térkép bal vagy jobb szélén lévő szélességi skálára, nagyjából az útvonal magasságában. Olvasd le a mérföldeket és a kábelhosszakat.\nA hosszúsági skálán soha ne mérj távolságot, mert egy perc hosszúság rövidebb egy mérföldnél.\n1 NM 1852 m, ami 1 perc szélességnek felel meg. 1 kábelhossz egy tized mérföld. Az út a sebesség és az idő szorzata. Egy csomó egy mérföld óránként.\nVilágítótorony: a jelölés a színt, a ritmust, a periódust, a magasságot és a hatótávolságot adja meg, például B C Bl(4) 10s 21m 15-10M. Irányváltás előtt ellenőrizd a térképen a helyzetedet, a szektorhatárokat és a veszélyeket.\nJelek: a hullámos bíbor (magenta) vonal kábelt, a szaggatott magenta vonal felirattal (pl. Oil, Gas) csővezetéket jelöl. Felettük tilos horgonyozni. A függőleges fekete horgony horgonyzóhelyet, az áthúzott horgony horgonyzási tilalmat jelent. Szaggatott magenta keretben a horgony és a láng veszélyes rakományt szállító hajók horgonyzóhelyét jelzi. A fenék anyagának jelei: M (iszap), P (homok), Š (kavics), K (kő), Šk (kagyló), Hr (szikla).\nA Pot jel a sötét szektort jelöli, ahol a fény nem látható. A piros szektorok a sekély részeket és a sziklákat fedik.\nA körbe rajzolt vitorlás jachtkikötőt, a függőleges vonallal átszelt kör révkalauz-állomást jelöl. A térképen a kikötőkapitányságnak, a vámhivatalnak, a töltőállomásnak és a kikötőbójának is van jele.",
		ref: "4. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Milyen elektronikus eszközöket használsz (GPS, radar), és mire valók?",
		reworded: true,
		answer:
			"A radar méri az objektum irányszögét és távolságát. Ködben és sötétben is működik.\nA mélységmérő a fenékről visszaverődő ultrahangimpulzus alapján mér.\nA sebességmérő a vízhez, a GPS a fenékhez viszonyított sebességet méri.\nA GPS (GNSS) közvetlenül megadja a helyzetet. Ha meghibásodik, az utolsó biztos helytől az útirány, a sebesség és az eltelt idő alapján kell kiszámítanod a becsült helyzeted.\nAz elektronikus térképeket (ENC) ugyanúgy frissíteni kell, mint a papíralapúakat.",
		ref: "5. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"Mit kell tudnod az IALA A rendszerről: oldaljelek, égtájjelek, elszigetelt veszélyek, biztonságos víz és különleges jelek?",
		reworded: true,
		answer:
			"IALA A régió (Adria): a tenger felől a kikötőbe tartva balra piros, jobbra zöld.\nOldaljelek: balra piros, henger alakú jel piros fénnyel. Jobbra zöld, csúcsával felfelé álló kúp zöld fénnyel.\nÉgtájjelek: fekete-sárga jelek két fekete kúppal. N: mindkét csúcs felfelé. S: mindkettő lefelé. E: a kúpok talpa összeér. W: a kúpok csúcsa összeér. A jel neve adja meg, melyik oldalán haladj el. A fény fehér, gyorsan villan. A villanások számát az óralap segít megjegyezni: E 3, S 6 és egy hosszú, W 9, N folyamatos villogás.\nElszigetelt veszély: fekete-piros, két fekete gömb, fehér Fl(2) fény.\nBiztonságos víz: függőleges piros-fehér sávok, piros gömb.\nKülönleges jelek: sárgák, sárga X-szel és sárga fénnyel.\nÚj veszély: kék-sárga sávok, sárga kereszt.",
		ref: "7. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Hogyan ismered fel a kishajó fényeiből, hogy halad-e, és melyik oldalát látod?",
		reworded: true,
		answer:
			"Ebben a sorrendben nézd a fényeket: 1. Mozog a vízi jármű? A horgonyzó jármű csak körben látható fehér fényt mutat (50 m-től kettőt). 2. Melyik oldalát látod? Nézd meg, melyik fény látszik, és milyen irányból. 3. Milyen típusú a jármű?\nAz árbócfény fehér, és 225°-ban látható. A farfény fehér, és 135°-ban látható. Az oldalfények egyenként 112,5°-ban láthatók: jobbra zöld, balra piros.\nElölről az árbócfényt és mindkét oldalfényt látod. Jobbról az árbócfényt és a zöldet, balról az árbócfényt és a pirosat. Hátulról csak a farfényt.\nHa mindkét oldalfényt egyszerre látod, a jármű egyenesen feléd tart. Ha csak a fehér farfényt látod, hátulról nézed.\nA 7 m-nél rövidebb, legfeljebb 7 csomó végsebességű motoros kishajó mutathat csak körben látható fehér fényt (ha lehet, oldalfényeket is). A 12 m-nél rövidebb gépi meghajtású vízi jármű oldalfényeket és körben látható fehér fényt is mutathat. A legalább 12 m, de 50 m-nél rövidebb jármű árbócfényt, oldalfényeket és farfényt, 50 m-től pedig két árbócfényt (a hátsó a magasabb).\nA vitorlával haladó vitorlás oldalfényeket és farfényt mutat, árbócfényt nem. 20 m alatt háromszínű lámpát használhat az árbóc csúcsán. Az árbóc csúcsán körben látható piros fényt is mutathat a zöld fölött, de a háromszínű lámpával együtt nem.\nA farfény fölötti sárga fény azt jelzi, hogy a jármű vontat valamit.\nEgymás fölött látható körfények, fentről lefelé: két piros a manőverezésre képtelen jármű, piros-fehér-piros a manőverezésében korlátozott jármű, három piros a merülése miatt korlátozott jármű, zöld-fehér a vonóhálós halászhajó, piros-fehér a halászhajó, fehér-piros a révkalauzhajó jele. A horgonyzó vízi jármű elöl körben látható fehér fényt mutat, 50 m-től pedig hátul, lejjebb még egyet. A zátonyra futott jármű a horgonyfények mellett két körben látható piros fényt mutat egymás fölött.\nA vontató két árbócfényt mutat függőlegesen (hármat, ha a vontatmány 200 m-nél hosszabb), valamint oldalfényeket, farfényt és egy sárga fényt a farfény fölött.\nA 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		ref: "8. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Mit jelentenek a nappali jelek (gömbök és kúpok)?",
		reworded: true,
		answer:
			"Minden nappali jel fekete.\nA gömbök száma jelzi a helyzetet: egy gömb a horgonyzást, két egymás fölötti gömb a manőverezésre képtelen járművet, három gömb a zátonyra futást jelzi.\nGömb, talpukkal összeillesztett két kúp, gömb: manőverezésében korlátozott jármű. Henger: merülése miatt korlátozott jármű.\nCsúcsukkal összeillesztett két kúp: halászat. Lefelé mutató kúp: motorral haladó vitorlás.\nTalpukkal összeillesztett két kúp a vontatón és a vontatmányon: 200 m-nél hosszabb vontatmány. Három gömb (egy az árbóc csúcsán és kettő oldalt): aknamentesítő hajó. A révkalauzhajó nappal a horvát révkalauzolási szabályzat alapján tűzi ki a fehér-piros H lobogót. A lobogót a horvát szabályzat írja elő.\nA 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		ref: "9. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Milyen hangjelzéseket adsz, és melyik érvényes korlátozott látási viszonyok között?",
		reworded: true,
		answer:
			"A rövid jelzés kb. 1 s, a hosszú 4-6 s.\nHa a járművek látják egymást: 1 rövid = jobbra változtatok irányt, 2 rövid = balra változtatok irányt, 3 rövid = hátramenetben járatom a hajtást, legalább 5 rövid = nem értem a szándékodat, vigyázz. Egy hosszú jelzés adja tudtul, hogy egy kanyar vagy földnyelv mögül közeledsz.\nKorlátozott látásnál legfeljebb 2 perces időközönként ismételd a jelzést. A vízhez képest haladó motoros jármű 1 hosszút ad, a haladás nélkül álló motoros 2 hosszút. A vitorlás, a halászhajó, a vontató, a manőverezésre képtelen, a manőverezésében korlátozott vagy a merülése miatt korlátozott jármű 1 hosszút és 2 rövidet ad.\nA horgonyzó jármű legalább percenként egyszer kb. 5 másodpercig harangozik. A zátonyra futott jármű három harangütést ad, harangozik, majd újra hármat üt. A 12 m-nél rövidebb jármű más hatásos hangjelzést is adhat, de legalább 2 percenként.\nElőzés szűk csatornában: 2 hosszú és 1 rövid = a jobb oldaladon előznék, 2 hosszú és 2 rövid = a bal oldaladon előznék. A beleegyezés jele hosszú, rövid, hosszú, rövid. Beleegyezés nélkül ne előzz.\nA révkalauzhajó a saját jelzésén felül 4 rövidet is adhat.",
		ref: "10. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Ki tér ki, ha két hajó szembetalálkozik, keresztezi egymás útirányát vagy előz?",
		reworded: true,
		answer:
			"Szembetalálkozás: mindkét gépi meghajtású vízi jármű jobbra tér ki.\nKét gépi meghajtású vízi jármű keresztező útiránya: az tér ki, amelyik a jobb oldalán látja a másikat. Jobbra fordul, és a másik fara mögött halad el. Az elsőbbséggel rendelkező jármű tartja útirányát és sebességét.\nElőzés: akkor előzöl, ha a másik jármű keresztiránya mögött több mint 22,5°-ból közelítesz. Ilyenkor mindig te térsz ki. Bármelyik oldalán elhaladhatsz, de ne keresztezd az útirányát az orra előtt.\nA kikötőből kifelé tartó járműnek elsőbbsége van a befelé tartóval szemben. A kikötő bejáratától 1 NM-en belül a legfeljebb 20 m-es vízi járművek kitérnek a nagyobbak elől.\nElsőbbségi sorrend: manőverezésre képtelen jármű és a manőverezésében korlátozott jármű, halászhajó, vitorlával haladó vitorlás, gépi meghajtású vízi jármű. A motoros mindegyik elől kitér.\nVitorlások: ha különböző oldalról kapják a szelet, a balról szelet kapó tér ki. Ha ugyanarról az oldalról kapják, a szél felőli tér ki.\nHa a kitérésre kötelezett jármű nem tér ki, az elsőbbséggel rendelkező öt rövid jelzést ad. Ha továbbra sem történik semmi, önállóan manőverezhet. Ha a másik jármű már egyedül nem tudja elkerülni az összeütközést, manővereznie kell. Ilyenkor a bal oldalán lévő jármű felé balra nem fordul.",
		correction:
			"A járművek az elsőbbségi sorrendet követik. Szűk csatornában ne akadályozd azt a nagy hajót, amely csak a csatornában tud haladni.",
		ref: "11. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt:
			"Hogyan kérsz segítséget, és melyek a kutató-mentő (SAR) szolgálatok?",
		answer:
			"Vizuális és hangjelzések: piros ejtőernyős rakéta vagy fáklya, narancssárga füst, sűrű füstöt adó tűz a kishajón, a kitárt karok lassú emelése és leengedése, SOS fénnyel vagy hanggal, folyamatos kürtjel, percenkénti lövések.\nRádió: a 16-os csatornán háromszor mondd be, hogy MAYDAY. DSC-készüléknél először nyomd meg a DISTRESS gombot.\nTelefon: MRCC Rijeka 195, emellett a 112 és a VHF 16-os csatornája használható.\nAz MRCC Rijeka irányítja a tengeri kutatást és mentést. Az alközpontok a pulai, rijekai, senji, zadari, šibeniki, spliti, pločei és dubrovniki kikötőkapitányságok. A veszély vagy a szennyezés bejelentésekor add meg a pontos helyzetet, és várd meg az utasításokat.",
		ref: "12. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Milyen mentőfelszerelés van a kishajón?",
		reworded: true,
		answer:
			"Egyéni mentőeszközök: mentőmellény, mentőgyűrű, mentőruha, hővédő eszköz. Közös mentőeszközök: mentőcsónak és mentőtutaj.\nA kishajón mindenkinek legyen megfelelő méretű, jóváhagyott típusú mentőmellénye. Az I. és II. körzetben síp és fény is kell hozzá. Ugyanez vonatkozik a 20 csomónál gyorsabb, éjjel közlekedő kishajóra.\nMentőgyűrű a III. körzettől kell.",
		ref: "13. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Mit teszel tűz, vízbetörés, zátonyra futás és vízbe esett ember (MOB) esetén?",
		reworded: true,
		answer:
			"Tűz: azonnal kezdd oltani hordozható készülékkel, állítsd le a motort, és zárd el az üzemanyagot és a gázt. Úgy fordítsd a kishajót, hogy a szél a lángot és a füstöt az emberektől távolra vigye. A sugarat irányítsd a láng tövére. Égő üzemanyagot vagy feszültség alatt álló berendezést ne olts vízzel. Ha az oltás sikertelen, vegyétek fel a mentőmellényeket, adj le vészjelzést, és a hajóvezető utasítására hagyjátok el a hajót.\nVízbetörés: szivattyúval vagy vödörrel távolítsd el a vizet, a nyílást pedig tömd be dugóval, ronggyal vagy párnával. Ha a hajó menthetetlen, vidd le a hajózóútról, és futtasd alkalmas fenékre. Elsőként az emberekre ügyelj.\nZátonyra futás: ne adj rögtön teljes gázt hátramenetben. Előbb ellenőrizd a feneket, a sérülést és azt, hogy szivárog-e be víz.\nEmber a vízben (MOB): azonnal kormányozz arra az oldalra, ahol az illető a vízbe esett, és szólj a többieknek. Dobj mentőgyűrűt. Valaki végig mutassa, hol van az illető. Jelöld a helyzetét, lassíts, és kanyarodva térj vissza. Lassan, orral a szél és a hullámok felé közelíts. Kiemelés előtt válts üresbe vagy állítsd le a motort. Ha szem elől téveszted az illetőt, adj le MAYDAY-hívást a 16-os csatornán, vagy hívd a 195-öt.",
		correction:
			"Ember a vízben: ha szem elől téveszted vagy nem tudod kiemelni, azonnal adj le MAYDAY-hívást a 16-os csatornán, vagy hívd a 195-öt (MRCC Rijeka).",
		ref: "14. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"Mit kell tudnod a szelekről és az időjárási jelenségekről: ciklon, anticiklon, zivatarfelhő, bura, jugo, tramontana?",
		reworded: true,
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nA szelet arról az irányról nevezzük el, ahonnan fúj.\nBura (NE): hideg és száraz, a szárazföldről hirtelen, lökésekben (refule) fúj. Orkánerejű lehet, és ez az Adria legveszélyesebb szele. A part menti hegyeken ülő fehér felhősapka, száraz és tiszta levegő, valamint emelkedő légnyomás jelzi. Bura idején alacsonyabb a tengerszint (apály). Amint látod a jeleket, menj a legközelebbi védett helyre.\nJugo (SE): meleg és nedves, egyenletesen fúj a tenger felől. Fokozatosan erősödik, magas, hosszú hullámokat, felhőket és esőt hoz. A légnyomás csökkenése, délkeleten pára és egyre több felhő jelzi. Jugo idején magasabb a tengerszint (dagály).\nMaestral (NW): kellemes nyári szél. Délelőtt indul, kora délután a legerősebb, napnyugtához közeledve gyengül. A rendszeres maestral tartós jó időt jelez. Éjszaka a szárazföld felől fújó gyenge burin váltja fel.\nA nevera rövid, erős nyári zivatar nyugat felől, mennydörgéssel. Zivatarfelhő (cumulonimbus) hozza. Ha nyugaton magas, sötét felhőket látsz, menj a legközelebbi kikötőbe vagy öbölbe. A lebić (SW) felkavarja a délnyugatra nyitott kikötők vizét.\nAz anticiklon magas légnyomást és jó időt hoz. A ciklon alacsony légnyomást és rossz időt hoz, a szél pedig az óramutató járásával ellentétesen kering. A gyors légnyomásesés vihart jelez.\nKödről 1 km alatti, párásságról 1 és 10 km közötti látótávolságnál beszélünk.\nA dagályt és az apályt a Hold és a Nap vonzása okozza. Az Adrián a különbség legfeljebb nagyjából 1 m.\nIdőjárás-előrejelzés: DHMZ és PMC Split. Indulás előtt érdeklődj a kikötőkapitányságnál vagy nézd meg a meteo.hr oldalt. A tengeren hallgasd VHF-en a Rijeka, Split és Dubrovnik rádiót. A középső Adriára szóló felvétel a 67-es csatornán is folyamatosan ismétlődik (a régebbi kézikönyvek nagyjából tízperces időközt adnak meg).",
		ref: "15. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt:
			"Milyen szabályok érvényesek a kikötőkben, és milyen jogi szabályozás vonatkozik a tengeri övezetekre?",
		reworded: true,
		answer:
			"A kikötő rendjéről az üzemeltető szerv (kikötői hatóság vagy koncessziós üzemeltető) gondoskodik, felügyeletét a kikötőkapitányság látja el.\nA kikötőben tilos fürdeni, úszni és merülni. Ez kivétel nélkül a kikötők megközelítési útvonalaira és a hajózott csatornákra is érvényes. Tilos hegeszteni, tüzet gyújtani, hajózási jelzéshez vagy kikötésre alkalmatlan eszközhöz kikötni, valamint a szükséges manővereken kívül a hajócsavart járatni (NN 72/21, 45. és 49. cikk).\nSiklásban csak a parttól 300 m-nél távolabb haladhatsz (NN 52/25, 50. cikk).\nJó gyakorlat, ha az utasok kiszállása után tankolsz, és a tankolás után szállnak vissza.\nA legfeljebb 20 m-es járművek a kikötőben és a bejáratától 1 NM-en belül kitérnek a nagyobbak elől.\nA parttól 300 m-en belül és szűk csatornában a sebességhatár 8 csomó (NN 52/25).\nA jogi szabályozás (az ábrán) valószínűleg a tengerészeti törvénykönyv szerinti tengeri övezeteket jelenti. A B vizsga hivatalos programján kívül esnek, de érdemes ismerned őket.\nBelső tengervíz a kikötők, az öblök, valamint a kisvízvonal és az egyenes alapvonal közötti tenger. A parti tenger az alapvonaltól mért 12 NM széles sáv. Ezekben Horvátország szuverenitást gyakorol.\nKülföldi vízi jármű a parti tengeren a szokásos legrövidebb útvonalon haladhat át békésen, megszakítás vagy késedelem nélkül. Csak a rendes hajózás szükségletei, vis maior, tengeri vészhelyzet vagy mások megsegítése miatt állhat meg és horgonyozhat.\nA gazdasági övezet a parti tenger külső határától a nyílt tenger felé eső vízterület. A kontinentális talapzat a parti tengeren túli tengerfenék és altalaja. Horvátországnak itt szuverén jogai és joghatósága van.",
		ref: "16. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt:
			"Milyen szabályok érvényesek a part, úszók, búvárok és vízi robogók közelében?",
		reworded: true,
		answer:
			"Legkisebb távolság a parttól: 15 m-nél rövidebb jármű 50 m, 15 m-től 30 m alatti hosszig 150 m, 30 m-től 300 m. Közelebb mehetsz a parthoz a kikötőbe be- vagy onnan kihajózáskor, horgonyzáskor, a partnál kikötéskor vagy ha ezt a hajóút vonala megköveteli. Lassíts annyira, hogy könnyen és gyorsan tudj fordulni és megállni.\nSiklás csak a parttól 300 m-nél távolabb megengedett. A parttól 300 m-en belül a sebességhatár 8 csomó.\nKiépített fürdőhelyen a bójákkal és kötéllel elhatárolt területen belül ússz. Természetes fürdőhelyen az általános határ a parttól mért 100 m. Távolabb is úszhatsz, ha a fürdőhely adottságai, például sekély részek vagy zátonyok, lehetetlenné teszik a hajózást. A kikötőkapitányság szervezett sporttevékenységet is engedélyezhet ezen a határon túl. Ha vízi járműről mész a vízbe, közvetlenül mellette fürödhetsz, ha a jármű biztonságosan le van horgonyozva, a hajócsavar üzemen kívül van, és a fürdés nem veszélyezteti sem a hajózást, sem a fürdőzőket (NN 72/21, 53. cikk). Természetes fürdőhely partjától legalább 150 m-re horgonyozz. Kiépített fürdőhely mellett úgy válassz horgonyzóhelyet, hogy a jármű a horgony körül elfordulva is végig legalább 50 m-re maradjon a fürdőhely határától. Távolság a kiépített fürdőhely határától menetben: 50 m a 15 m-nél rövidebb járműveknek, 100 m a legalább 15 m-es, de 30 m-nél rövidebb járműveknek és a hidroplánoknak, 300 m a 30 m-es vagy hosszabb járműveknek. A kikötőkben, megközelítési útvonalaikon és hajózott csatornákban tilos fürdeni, úszni és merülni (NN 72/21, 49. cikk).\nA búvár a felszínen legalább 30 cm-es sárga vagy narancssárga bóját vontat (NN 72/21, 51. cikk). A merülési helyet legalább 30 cm-es narancssárga vagy piros bója, vagy búvárzászló (narancssárga fehér átlóval, vagy az A lobogó) jelzi (NN 47/99, 4. cikk). Lassíts és maradj legalább 50 m-re a jeltől, mert a búvár valahol alatta van.\nVízi robogó csak a IIIc körzetben közlekedhet. Minden rajta lévő személy mellényt és sisakot visel, és biztonsági csuklópánt is kell.",
		correction:
			"A hatályos NN 52/25 szerint a parttól tartandó távolság a vízi jármű hosszától függ.",
		ref: "17. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"Mit kell tudnod a nemzeti lobogóról, a nyilvántartásba vételről, a szemlékről, a jelölésekről, a névről és a felszerelésről?",
		reworded: true,
		answer:
			"A 2,5 m-nél hosszabb vagy 5 kW-nál erősebb motorú kishajót nyilvántartásba kell venni. A kikötőkapitányság adja ki a nyilvántartási okmányt. Ennek és a vezetői engedélynek mindig a hajón kell lennie.\nJelölés: ST 123456 magáncélú, 123456 ST gazdasági célú, RH 123456 ST közfeladatot ellátó kishajón. A 15 kW-nál erősebb motorhoz kötelező biztosítási kötvény kell.\nSzemlék: alapvizsgálat a nyilvántartásba vétel előtt. Időszakos szemle gazdasági célú és közfeladatot ellátó kishajóknál 2 évente, szárazon 4 évente. A 7 m-nél hosszabb vagy 15 kW-nál erősebb magáncélú kishajóknál 5 évente, ha van rajtuk legalább egy a következőkből: WC, zárt konyha beépített gázkészülékkel, többnapos tengeri tartózkodásra alkalmas kialakítás, fedélzet alá beépített motor vagy beépített benzintartály. Rendkívüli szemle baleset, nagyobb javítás vagy átalakítás után, magáncélúról gazdasági használatra váltáskor, hajózási körzet módosításakor, a hajó alkalmasságával kapcsolatos megalapozott kétség esetén és az időszakos szemle elhalasztásakor. A 20 évesnél idősebb kishajók időszakos szemléje szárazon történik.\nA felszerelés a rendeltetéstől és a körzettől függ: horgony kötéllel vagy lánccal, 3 kikötőkötél, egyenként a hajó hosszával megegyező, de legalább 5 m hosszú, a hajó hosszának négyszeresét kitevő vontatókötél, vízálló lámpa és személyenként egy mentőmellény.\nA tengerhajózási törvénykönyv 1003. cikkének 2. bekezdése bírságot ír elő, ha a horvát csónak nem az előírt módon viseli a horvát lobogót. Ebből következik az általános lobogóviselési kötelezettség. A hajókra és jachtokra vonatkozó rendelet ír a taton lévő zászlórúdról, a vitorlások csúcsrúdjáról és arról, mikor kell nappal felvonni a lobogót. Tisztázatlan, hogy ezek az elhelyezési és időbeli szabályok milyen mértékben vonatkoznak a csónakokra.\nA horvát vizeken a külföldi kishajó saját nemzeti lobogóját és a horvát lobogót is viseli, a békés áthaladás kivételével. Szokás szerint a saját lobogó hátul, a horvát elöl, magasan van.\nJelzőlobogók: a búvármunkát végző hajón merev A lobogó (legalább 1 m), a révkalauzhajón H lobogó. Ünnepi alkalmakkor a kishajót a jelzőkódex lobogóival díszítik.",
		correction:
			"A hatályos szabály szerint alapvizsgálat csak a nyilvántartásba vétel előtt van. A magáncélúról gazdasági célú használatra váltás vagy a hajózási körzet módosítása rendkívüli szemlét indokol (NN 13/20, 12. melléklet, 4.1. és 4.3. pont).",
		ref: "18. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Mit kell tudnod a kishajók típusairól, stabilitásáról, merüléséről, manőverezéséről és horgonyzásáról?",
		reworded: true,
		answer:
			"Típusok: a pasara fartükörrel rendelkezik, a gajeta széles, hegyes az orra és a fara, a guc keskenyebb gajeta, a leut orrán kiálló nyúlvány van, a batana feneke és fara lapos.\nA méretek: hossz, szélesség, magasság és merülés. A stabil kishajó magától visszaáll egyenes helyzetbe. A rakományt alul, egyenletesen elosztva és rögzítve tartsd.\nManőverezés: jobbforgású hajócsavar hátramenetben balra viszi a fart, ezért bal oldallal könnyebb kikötni. Hátramenetben a kormány alig hat. Lassan, orral a szél vagy áramlás felé közelíts. Oldallal kikötéshez orrkötelet, farkötelet és rugókötelet használj.\nHorgonyzás: jó időben a lánc vagy kötél a tengerfenék és az orrgörgő közötti függőleges távolság 3-4-szerese legyen, szélben vagy éjszakázáskor hosszabb. Az iszapos és homokos fenék a legjobb.\nA fő- és tartalékhorgony tömege a szabályzat szerint: 5 m: 7 kg és 4 kg, 6 m: 8 kg és 4 kg, 7 m: 9 kg és 4 kg, 8 m: 10 kg és 5 kg, 10 m: 13 kg és 6 kg. A hagyományos horgonynak 25 %-kal nehezebbnek kell lennie.\nViharban mindenki vegyen fel mentőmellényt, rögzítsd a rakományt, zárd le a nyílásokat és lassíts. A hullám ferdén érje az orrot. Kerüld a merőleges és az oldalról érkező hullámokat. A bura jeleire azonnal menj védett helyre.",
		correction:
			"A szabályzat táblázata szerint egy 7 m-es kishajó főhorgonya 9 kg-os (NN 13/20). A hajóhossz méterenkénti 1 kg-os szabálya itt hibás eredményt ad.",
		ref: "19. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"Mit kell tudnod a motorokról, a hajó vezetékeiről és az akkumulátorokról?",
		reworded: true,
		answer:
			"A motor lehet beépített vagy külmotor, benzinüzemű (Otto) vagy dízel, kétütemű vagy négyütemű.\nAz akkumulátor egyenáramot ad. Egy cella 2 V-os, hat cella 12 V-ot ad. Soros kapcsolásnál a feszültség, párhuzamos kapcsolásnál a kapacitás adódik össze. Az elektrolit kb. 1 cm-rel legyen a lemezek fölött, és desztillált vízzel töltsd utána. Töltéskor robbanásveszélyes gáz képződik, ezért szellőztess, és kerüld a szikrát. Az ólomakkumulátor mellett létezik acél, zárt száraz és zselés akkumulátor is.\nA hajó vezetékei közé tartoznak az elektromos, az üzemanyag-, az olaj-, a motorhűtővíz-, az ivóvíz-, a használativíz-, a szennyvíztartály- és a fenékvízvezetékek. A motortér járófelülete csúszásgátló lemez legyen. Az olaj- és üzemanyagfoltot azonnal töröld fel.\nA tenger védelmében olaj, üzemanyag és szemét nem kerülhet a vízbe (MARPOL). A fáradt olaj tartálya kötelező. A szennyvíz tartályba kerül, amelyet a kikötőben ürítesz.",
		correction:
			"A kishajókra vonatkozó szabályzat (NN 13/20) a parttól bármilyen távolságban tiltja olaj, szennyvíz és szemét ürítését. A MARPOL csak aprított élelmiszer-hulladékot enged 12 NM-re vagy távolabb.",
		ref: "20. témakör",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Hogyan használod a VHF-rádiót és a DSC-t, és mit kell tudnod az azonosításról, az adóteljesítményről és a 16-os és 70-es csatornáról?",
		reworded: true,
		answer:
			"Az állomás adó-vevőből, kézibeszélőből, antennából és egyenáramú tápellátásból áll. A teljesítmény legfeljebb 25 W, és a készüléknek át kell tudnia kapcsolni 1 W-ra. A kézi készülékek 1 és 5 W közöttiek.\nA frekvenciatartomány 156-174 MHz, a csatornák többek között 1-26, 60-88, 1027 és 1028. A 16-os csatorna vész-, biztonsági és hívócsatorna. A 70-es kizárólag DSC-re használható, hangátvitelre nem. Horvátország GMDSS A1 körzet: olyan parti VHF-állomás hatótávolságán belül van, ahol folyamatos DSC-riasztás lehetséges. A DSC-hívás kilencjegyű MMSI-azonosítót tartalmaz. Az első három számjegy az országot jelöli (Horvátországé 238). A kishajó hívójele 9A és négy számjegy, például 9A2817.\nA 16-os csatornán a hívás legfeljebb egy percig tart, utána válts munkacsatornára. A kikötőkapitányságot a 10-esen, a jachtkikötőket a 17-esen, a kikötői hatóságokat a 09-esen, a révkalauzokat a 12-esen hallgasd.\nSzimplex: az adás és a vétel ugyanazon a frekvencián zajlik. Felváltva beszéltek, és az OVER (vétel) szóval adod át a szót. A hajók között mindig szimplex a kapcsolat. Duplex: két frekvencián, telefonszerűen beszéltek. Parti állomással használható, például a Split rádióval a 23-as csatornán.\nA MAYDAY azt jelzi, hogy emberek vagy a vízi jármű közvetlen és súlyos veszélyben vannak. A PAN PAN súlyos, de közvetlen életveszéllyel nem járó helyzetet jelez (motorhiba, sérülés). A SECURITE hajózási veszélyre figyelmeztet. A MAYDAY RELAY más vészjelzésének továbbítására szolgál, ha a bajba jutott jármű nem tud jelentkezni. Minden más esetben rutinhívást adj le.\nA betűket a nemzetközi ábécé szerint betűzd (Alfa, Bravo, Charlie...).",
		ref: "21. témakör",
		source: "qa-doc-question",
	},
];

export default translation;
