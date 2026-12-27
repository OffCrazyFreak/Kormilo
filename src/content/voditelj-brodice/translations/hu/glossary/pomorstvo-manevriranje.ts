import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "lijevi-bok",
		area: "pomorstvo-manevriranje",
		term: "bal oldal",
		aka: ["bal fedélzeti oldal"],
		definition:
			"A csónak bal oldala az orr felé nézve. Ezen az oldalon a vörös oldalfény világít.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "desni-bok",
		area: "pomorstvo-manevriranje",
		term: "jobb oldal",
		aka: ["jobb fedélzeti oldal"],
		definition:
			"A csónak jobb oldala az orr felé nézve. Ezen az oldalon a zöld oldalfény világít.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "pramac",
		area: "pomorstvo-manevriranje",
		term: "orr",
		definition:
			"A csónak elülső része. Kikötéskor lehetőleg orral a szél felé közelíts, a hullámot pedig ferdén fogadd az orrnál.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krma",
		area: "pomorstvo-manevriranje",
		term: "tat",
		definition:
			"A csónak hátsó része. A fehér tatfény hátrafelé világít, a tatkötél pedig a part mellett tartja a tatot.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "bok",
		area: "pomorstvo-manevriranje",
		term: "hajóoldal",
		definition:
			"A hajótest bal vagy jobb oldala az orr és a tat között. A csónakot oldallal a parthoz kötheted. Az oldalról érkező hullám a legveszélyesebb.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "poprecnica",
		area: "pomorstvo-manevriranje",
		term: "harántirány",
		definition:
			"A hajó hossztengelyére merőleges képzeletbeli vonal, pontosan oldalirányban. Az oldalfények a vonal mögött 22,5°-ig láthatók. Ha a vonal mögött 22,5°-nál nagyobb szögből közelítesz, előzésben vagy.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "iza-poprecnice",
		area: "pomorstvo-manevriranje",
		term: "harántirány mögött",
		definition:
			"A hajó harántirányától a tat felé eső irányok. Aki a harántirány mögött 22,5°-nál nagyobb szögből közelít, előz és köteles kitérni. Éjszaka csak a tatfényt látja.",
		lesson: "pretjecanje",
	},
	{
		id: "uzduznica",
		area: "pomorstvo-manevriranje",
		term: "hossztengely",
		aka: ["középvonal", "hosszanti középvonal"],
		definition:
			"A hajó közepén futó képzeletbeli vonal az orrtól a tatig. A harántirány merőleges rá.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "gaz",
		area: "pomorstvo-manevriranje",
		term: "merülés",
		definition: "A csónak bemerülése, vagyis a gerinc és a vízvonal távolsága.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "duljina-trupa",
		area: "pomorstvo-manevriranje",
		term: "testhossz",
		definition:
			"A hajótest legelső pontja és leghátsó pontja közti távolság, a kormánylapát, az orrsudár és a tatplatformok nélkül.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "sirina",
		area: "pomorstvo-manevriranje",
		term: "szélesség",
		definition:
			"A csónak két oldala közötti legnagyobb távolság. A hossz, a magasság és a merülés mellett a négy fő méret egyike.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "kormilo",
		area: "pomorstvo-manevriranje",
		term: "kormánylapát",
		definition:
			"Ezzel szabályozod a csónak irányát. Az átáramló víztől hat, ezért hátramenetben szinte hatástalan. A hagyományos kormánylapát körülbelül 35°-kal fordítható el mindkét irányba.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "vijak",
		area: "pomorstvo-manevriranje",
		term: "hajócsavar",
		aka: ["propeller"],
		definition:
			"A csónakot hajtó forgó alkatrész. Előremenetben a vízsugara a kormánylapátra áramlik. Ha valaki a vízbe esik, az első másodpercekben ez jelenti a legnagyobb veszélyt.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "desnokretni-vijak",
		area: "pomorstvo-manevriranje",
		term: "jobbmenetű hajócsavar",
		definition:
			"Előremenetben jobbra forgó hajócsavar. Hátramenetben balra viszi a tatot. A balmenetű hajócsavar jobbra viszi.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "izboj-krme",
		area: "pomorstvo-manevriranje",
		term: "a tat kitérése",
		definition:
			"A tat oldalirányú elmozdulása hátramenetben, a hajócsavar hatására. A jobbmenetű hajócsavar balra viszi a tatot, ezért vele könnyebb bal oldallal kikötni.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "pramcani-potiskivac",
		area: "pomorstvo-manevriranje",
		term: "orrsugárkormány",
		aka: ["bow thruster"],
		definition:
			"Az orrban lévő kis hajócsavar, amely balra vagy jobbra tolja az orrot. Egyes csónakokon megtalálható.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "bokobran",
		area: "pomorstvo-manevriranje",
		term: "puffer",
		aka: ["fender"],
		definition:
			"A hajó oldalára akasztod, hogy tompítsa a parttal vagy egy másik hajóval való érintkezést. Kikötés előtt arra az oldalra akaszd, amellyel kikötsz.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "konop",
		area: "pomorstvo-manevriranje",
		term: "kötél",
		aka: ["hajókötél"],
		definition:
			"Vastag kötél kikötéshez, horgonyzáshoz, vontatáshoz és mentéshez. Ma szinte mind műszálból készül. Védd a naptól és az éles peremektől.",
		lesson: "konopi",
	},
	{
		id: "bitva",
		area: "pomorstvo-manevriranje",
		term: "kötélbak",
		definition:
			"Erős oszlop az orron, a taton vagy a parton, amelyhez kötelet kötsz. A csónakot bulinnal rögzítheted a kötélbakhoz.",
		lesson: "uzlovi",
	},
	{
		id: "kaljuza",
		area: "pomorstvo-manevriranje",
		term: "fenékvíztér",
		aka: ["fenékvízgyűjtő"],
		definition:
			"A hajótest legmélyebb része, ahol a víz összegyűlik. Az olajos fenékvizet ne szivattyúzd a tengerbe. Itasd fel az olajat, és add le a kikötőben.",
		lesson: "zastita-mora",
	},
	{
		id: "zrcalo",
		area: "pomorstvo-manevriranje",
		term: "fartükör",
		definition:
			"A hajó egyenesen levágott tatja. A pasarának fartükre van, a gajeta és a leut tatja hegyes.",
		lesson: "tipovi-brodica",
	},
	{
		id: "teretna-vodena-linija",
		area: "pomorstvo-manevriranje",
		term: "terhelési vízvonal",
		definition:
			"Üzleti célú csónakok mindkét oldalára festett vonal. Ha víz alá kerül, a csónak túl van terhelve.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "stabilnost",
		area: "pomorstvo-manevriranje",
		term: "stabilitás",
		definition:
			"A csónak képessége arra, hogy magától visszaálljon függőleges helyzetbe, miután hullám, szél vagy hirtelen fordulás megdöntötte. Kis csónaknál a stabilitást leginkább az veszélyezteti, ha az emberek az egyik oldalra húzódnak.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "vanjske-sile",
		area: "pomorstvo-manevriranje",
		term: "külső erők",
		definition:
			"A szél, az áramlás, a hullámok és a sekély víz hatása, amely kívülről éri a csónakot. Használd ki, ha segítenek, és mérsékeld a hatásukat, ha zavarnak.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "unutarnje-sile",
		area: "pomorstvo-manevriranje",
		term: "belső erők",
		definition:
			"Manőverezéskor a hajócsavar, a kormány, a horgony és a kötelek hatása, amelyet te szabályozol.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "uzao",
		area: "pomorstvo-manevriranje",
		term: "csomó",
		aka: ["csomók"],
		definition:
			"A kötél megkötésének módja. A jó hajóscsomó terhelés alatt jól tart, és tehermentesen könnyen kioldható.",
		lesson: "uzlovi",
	},
	{
		id: "pasnjak",
		area: "pomorstvo-manevriranje",
		term: "bulin",
		definition:
			"Erős hurok a kötél végén, amely nem szorul össze. Kötélbakhoz rögzítésre és mentésre használható. A vizsgán gyakran ezt kérik.",
		lesson: "uzlovi",
	},
	{
		id: "muski-uzao",
		area: "pomorstvo-manevriranje",
		term: "lapcsomó",
		definition:
			"Két egyforma vastag kötelet köt össze. Kötéskor a jobb véget vezesd át a bal fölött, majd a balt a jobb fölött.",
		lesson: "uzlovi",
	},
	{
		id: "zenski-uzao",
		area: "pomorstvo-manevriranje",
		term: "kofacsomó",
		definition:
			"Hibás lapcsomó, amely úgy jön létre, hogy mindkétszer ugyanazt a véget hajtod át ugyanarra az oldalra. Könnyen meglazul, ezért kerüld.",
		lesson: "uzlovi",
	},
	{
		id: "zastavni-uzao",
		area: "pomorstvo-manevriranje",
		term: "takácscsomó",
		definition:
			"Két különböző vastagságú kötelet köt össze, vagy egy kötelet rögzít a zászló hurkához. A vastagabb kötélen hajlíts fület, a vékonyabbal kerüld meg.",
		lesson: "uzlovi",
	},
	{
		id: "vrzni-uzao",
		area: "pomorstvo-manevriranje",
		term: "szorítónyolcas",
		definition:
			"Gyors kötés oszlophoz, korláthoz vagy kötélbakhoz. Puffer felakasztására is használhatod. Változó terhelésnél megcsúszhat, ezért tartós kikötéshez biztosítsd félcsomóval.",
		lesson: "uzlovi",
	},
	{
		id: "sidreni-uzao",
		area: "pomorstvo-manevriranje",
		term: "horgonycsomó",
		definition:
			"A kötelet a horgonykarikához vagy a lánc seklijéhez rögzíti. Akkor is tart, ha a kötél felváltva feszül és enged. Két menetből és két félcsomóból áll.",
		lesson: "uzlovi",
	},
	{
		id: "osmica",
		area: "pomorstvo-manevriranje",
		term: "nyolcas csomó",
		definition:
			"A kötél végére kötött csomó, amely megvastagítja a véget, hogy ne csússzon át csigán, nyíláson vagy szemen.",
		lesson: "uzlovi",
	},
	{
		id: "plutacni-uzao",
		area: "pomorstvo-manevriranje",
		term: "bójacsomó",
		definition:
			"Csomó, amellyel a kötelet a bója karikájához rögzíted. Gyakorold a gyakori vizsgacsomókkal együtt: bulin, lapcsomó, szorítónyolcas és takácscsomó.",
		lesson: "uzlovi",
	},
	{
		id: "polu-uzao",
		area: "pomorstvo-manevriranje",
		term: "félcsomó",
		definition:
			"A kötél vége megkerüli az álló részt, és átmegy az így létrejött hurkon. Egy félcsomó biztosíthatja a szorítónyolcast. A horgonycsomóban két félcsomó van.",
		lesson: "uzlovi",
	},
	{
		id: "slobodni-kraj",
		area: "pomorstvo-manevriranje",
		term: "szabad vég",
		definition:
			"A kötél vége, amellyel a csomót kötöd. A kötél többi része az álló rész.",
		lesson: "uzlovi",
	},
	{
		id: "stojeci-dio",
		area: "pomorstvo-manevriranje",
		term: "álló rész",
		definition:
			"A kötél többi része a szabad végen kívül. Például ezen készíted a kis hurkot a bulin kötésekor.",
		lesson: "uzlovi",
	},
	{
		id: "omca",
		area: "pomorstvo-manevriranje",
		term: "hurok",
		aka: ["kötélhurok"],
		definition:
			"Zárt hurok a kötélen. A bulin erős hurkot ad, amely nem szorul össze.",
		lesson: "uzlovi",
	},
	{
		id: "konop-za-vez",
		area: "pomorstvo-manevriranje",
		term: "kikötőkötél",
		aka: ["kikötőzsinór"],
		definition:
			"A csónakot a parthoz vagy másik hajóhoz rögzítő kötél. A szabályzat legalább három kötelet ír elő. Mindegyik olyan hosszú legyen, mint a csónak, és legalább 5 m hosszú.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "pramcani-konop",
		area: "pomorstvo-manevriranje",
		term: "orrkötél",
		definition:
			"Oldallal kikötéskor a part mellett tartja a csónak orrát. A tatkötéllel és a rugókötéllel együtt a három kikötőkötél egyike.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krmeni-konop",
		area: "pomorstvo-manevriranje",
		term: "tatkötél",
		definition:
			"Oldallal kikötéskor a part mellett tartja a csónak tatját. Az orrkötéllel és a rugókötéllel együtt a három kikötőkötél egyike.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "spring",
		area: "pomorstvo-manevriranje",
		term: "rugókötél",
		definition:
			"Oldallal kikötéskor megakadályozza, hogy a csónak előre vagy hátra csússzon a part mentén. Induláskor eltávolíthatod vele az orrot vagy a tatot a parttól.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "vez-bokom",
		area: "pomorstvo-manevriranje",
		term: "oldallal kikötés",
		definition:
			"A csónak az oldalával simul a parthoz vagy másik hajóhoz. Három kötél kell hozzá: orrkötél, tatkötél és rugókötél.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "cetverovez",
		area: "pomorstvo-manevriranje",
		term: "tat felőli kikötés",
		definition:
			"A tatot a parthoz kötöd, az orrot horgony vagy kikötőbója (mooring) tartja. Így több hajó fér el ugyanazon a partszakaszon, ezért ez a leggyakoribb kikötési mód a horvát kikötőkben és jachtkikötőkben.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "mooring",
		area: "pomorstvo-manevriranje",
		term: "mooring",
		aka: ["muring"],
		definition:
			"Kötéllel ellátott bója, amelyhez tat felőli kikötéskor az orrot rögzíted horgonyzás helyett. A tatot közben a parthoz kötöd.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "sidro",
		area: "pomorstvo-manevriranje",
		term: "horgony",
		definition:
			"A fenékbe ássa magát, és egy helyben tartja a csónakot. Jól kell beásódnia, biztosan kell tartania, és könnyen felhúzhatónak kell lennie.",
		lesson: "sidrenje",
	},
	{
		id: "sidreni-lanac",
		area: "pomorstvo-manevriranje",
		term: "horgonylánc",
		aka: ["horgonyzólánc"],
		definition:
			"A horgonyt a csónakhoz kötő lánc. Szélcsendben kiindulásként a vízmélység és az orrgörgő víz feletti magasságának összegét szorozd meg hárommal vagy néggyel. Szélben több láncra van szükség.",
		lesson: "sidrenje",
	},
	{
		id: "kolut-sidra",
		area: "pomorstvo-manevriranje",
		term: "horgonykarika",
		aka: ["horgonyszem"],
		definition:
			"A horgony karikája, amelyhez a kötelet rögzíted. Horgonycsomó kötésekor a szabad véget kétszer húzd át rajta.",
		lesson: "uzlovi",
	},
	{
		id: "skopac",
		area: "pomorstvo-manevriranje",
		term: "sekli",
		definition:
			"A horgonylánc összekötő eleme. Horgonycsomóval ugyanúgy rögzítheted hozzá a kötelet, mint a horgonykarikához.",
		lesson: "uzlovi",
	},
	{
		id: "masa-sidra",
		area: "pomorstvo-manevriranje",
		term: "horgonytömeg",
		definition:
			"A szabályzat által a testhossz alapján előírt legkisebb horgonytömeg. 7 m hosszhoz a főhorgony tömege 9 kg, a segédhorgonyé 4 kg.",
		lesson: "sidrenje",
	},
	{
		id: "tradicionalno-sidro",
		area: "pomorstvo-manevriranje",
		term: "hagyományos horgony",
		definition:
			"Régebbi kialakítású, például keresztrúddal ellátott horgony. A tömegének 25 %-kal nagyobbnak kell lennie a modern horgonyokra megadott táblázati értéknél.",
		lesson: "sidrenje",
	},
	{
		id: "danforth",
		area: "pomorstvo-manevriranje",
		term: "Danforth",
		definition:
			"Lapos horgony két széles karral. Homokban és iszapban jól tart.",
		lesson: "sidrenje",
	},
	{
		id: "hall",
		area: "pomorstvo-manevriranje",
		term: "Hall",
		definition:
			"Ismert, mozgatható karú horgony, amelyet nagyobb hajókon használnak.",
		lesson: "sidrenje",
	},
	{
		id: "macak",
		area: "pomorstvo-manevriranje",
		term: "mačak",
		definition:
			"Ismert négyágú csáklyahorgony, amelyet kis csónakokon használnak.",
		lesson: "sidrenje",
	},
	{
		id: "zavlacno-sidro",
		area: "pomorstvo-manevriranje",
		term: "viharhorgony",
		aka: ["vízi ejtőernyő"],
		definition:
			"Ejtőernyőhöz hasonló vászoneszköz, amelyet az orrból dobsz a vízbe, ha leállt a motor. A hullámok felé tartja az orrot, és lassítja a sodródást.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "krug-zaokreta",
		area: "pomorstvo-manevriranje",
		term: "lengőkör",
		definition:
			"A kör, amelyben a csónak elfordulhat a horgonya körül. Sugara a horgonytól a tatig ér. A körön belül nem lehet más hajó vagy sekély rész.",
		lesson: "sidrenje",
	},
	{
		id: "ukopati-se",
		area: "pomorstvo-manevriranje",
		term: "a horgony beássa magát",
		aka: ["a horgony tart"],
		definition:
			"A horgony beékelődik a fenékbe, és megtartja a csónakot. Iszapba és homokba ássa be magát a legjobban. Kövön gyakran nem tart vagy beszorul.",
		lesson: "sidrenje",
	},
	{
		id: "pramcem-u-vjetar",
		area: "pomorstvo-manevriranje",
		term: "orral a szél felé",
		definition:
			"Megközelítés vagy helyben állás, az orral a szél vagy az áramlás felé fordulva. Így kikötéskor könnyebb egy helyben maradnod és irányítanod a csónakot.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "voznja-krmom",
		area: "pomorstvo-manevriranje",
		term: "hátramenet",
		aka: ["hátrafelé haladás"],
		definition:
			"Hátrafelé haladás. Ilyenkor a kormány szinte hatástalan, a jobbmenetű hajócsavar pedig balra viszi a tatot.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "cik-cak",
		area: "pomorstvo-manevriranje",
		term: "cikkcakk",
		aka: ["bordižanje"],
		definition:
			"Váltakozó ferde irányokban haladsz egyenes haladás helyett. Akkor használhatod, ha a kikötőbejárat keresztben áll a hullámhoz képest, hogy a hullám mindig ferdén érje a csónakot.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		term: "ember a vízben",
		aka: ["MOB", "vízbe esett ember"],
		definition:
			"Valaki leesett a csónakról. A kormányt azonnal fordítsd teljesen az esés oldala felé, dobj mentőgyűrűt, és ne veszítsd szem elől. Ezután körívben fordulj vissza.",
		lesson: "covjek-u-moru",
	},
	{
		id: "williamsonov-okret",
		area: "pomorstvo-manevriranje",
		term: "Williamson-forduló",
		definition:
			"A nagy hajók ezzel a fordulóval térnek vissza a saját nyomvonalukra, ha valaki a vízbe esett, mert az egyszerű körhöz sok helyre lenne szükségük. A csónak egyszerűen körívben fordul vissza.",
		lesson: "covjek-u-moru",
	},
	{
		id: "utc",
		area: "pomorstvo-manevriranje",
		term: "UTC",
		aka: ["egyezményes koordinált világidő"],
		definition:
			"Világidő, amelyben az előrejelzéseket közlik. A helyi idő nyáron UTC plusz 2 óra, télen UTC plusz 1 óra.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "okretaji-u-minuti",
		area: "pomorstvo-manevriranje",
		term: "percenkénti fordulatszám",
		aka: ["ford./perc", "rpm"],
		definition:
			"A motor egy perc alatti fordulatainak száma, röviden ford./perc. A műszerfalon a fordulatszámmérő mutatja.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "kilovat",
		area: "pomorstvo-manevriranje",
		term: "kilowatt",
		aka: ["kW"],
		definition:
			"A motorteljesítmény mértékegysége. A 2,5 m-nél rövidebb jármű is csónaknak minősül, ha a motorjai együttes teljesítménye meghaladja az 5 kW-ot.",
		lesson: "pojmovi",
	},
	{
		id: "hektopaskal",
		area: "pomorstvo-manevriranje",
		term: "hektopascal",
		aka: ["hPa"],
		definition:
			"A légnyomás mértékegysége. A barométer hPa-ban méri a légnyomást. A hirtelen nyomásesés romló időjárást és erős szelet jelez.",
		lesson: "elementi-vremena",
	},
	{
		id: "volt",
		area: "pomorstvo-manevriranje",
		term: "volt",
		aka: ["V"],
		definition:
			"Az elektromos feszültség mértékegysége. Egy akkumulátorcella 2 V-ot, hat cella 12 V-ot ad.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "amper-sat",
		area: "pomorstvo-manevriranje",
		term: "amperóra",
		aka: ["Ah"],
		definition:
			"Az akkumulátorkapacitás mértékegysége. Soros kapcsolásnál a feszültség adódik össze, párhuzamosnál a kapacitás. Két 12 V-os, 100 Ah-s akkumulátor így sorosan 24 V és 100 Ah, párhuzamosan 12 V és 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "megaherc",
		area: "pomorstvo-manevriranje",
		term: "megahertz",
		aka: ["MHz"],
		definition:
			"A rádiófrekvencia mértékegysége. A tengeri VHF a 156 és 174 MHz közötti sávban működik. A 16-os csatorna frekvenciája 156,8 MHz.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "stupanj",
		area: "pomorstvo-manevriranje",
		term: "fok",
		aka: ["°"],
		definition:
			"A szög, az irány és a térképi helyzet mértékegysége. Egy fok 60 perc, egy teljes kör 360°.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kutna-minuta",
		area: "pomorstvo-manevriranje",
		term: "ívperc",
		aka: ["perc", "'"],
		definition:
			"Egy fok hatvanadrésze. Egy szélességi perc egy tengeri mérföld, vagyis 1852 m. Helymegadásnál egy tizedesjeggyel írd, például 43° 25,6' N.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "stupanj-celzijev",
		area: "pomorstvo-manevriranje",
		term: "Celsius-fok",
		aka: ["°C", "Celsius"],
		definition:
			"A hőmérséklet mértékegysége. A hőmérő a levegő hőmérsékletét °C-ban méri. A dízelmotorban a sűrített levegő körülbelül 700 °C-ra hevül.",
		lesson: "elementi-vremena",
	},
];

export default translation;
