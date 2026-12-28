import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "lijevi-bok",
		area: "pomorstvo-manevriranje",
		term: "levi bok",
		aka: ["leva stran"],
		definition:
			"Leva stran čolna, ko gledaš proti premcu. Na tej strani je rdeča bočna luč.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "desni-bok",
		area: "pomorstvo-manevriranje",
		term: "desni bok",
		aka: ["desna stran"],
		definition:
			"Desna stran čolna, ko gledaš proti premcu. Na tej strani je zelena bočna luč.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "pramac",
		area: "pomorstvo-manevriranje",
		term: "premec",
		definition:
			"Sprednji del čolna. Pri privezu se po možnosti približuješ s premcem v veter, val pa sprejemaš poševno v premec.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krma",
		area: "pomorstvo-manevriranje",
		term: "krma",
		definition:
			"Zadnji del čolna. Krmna luč je bela in sveti nazaj, krmna vrv pa drži krmo ob obali.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "bok",
		area: "pomorstvo-manevriranje",
		term: "bok",
		definition:
			"Leva ali desna stran trupa med premcem in krmo. Čoln se priveže z bokom ob obalo, val v bok pa je najnevarnejši.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "poprecnica",
		area: "pomorstvo-manevriranje",
		term: "prečnica",
		aka: ["poprečnica"],
		definition:
			"Namišljena črta, pravokotna na vzdolžnico plovila, natančno na boku. Bočni luči svetita do 22,5° za njo, prehiteva pa se šele iz smeri več kot 22,5° za njo.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "iza-poprecnice",
		area: "pomorstvo-manevriranje",
		term: "za prečnico",
		definition:
			"Vse, kar je bolj proti krmi od prečnice plovila. Kdor se približuje iz smeri več kot 22,5° za prečnico, prehiteva in se umakne, ponoči pa vidi samo krmno luč.",
		lesson: "pretjecanje",
	},
	{
		id: "uzduznica",
		area: "pomorstvo-manevriranje",
		term: "vzdolžnica",
		aka: ["središčnica", "vzdolžna središčnica"],
		definition:
			"Namišljena črta od premca do krme skozi sredino plovila. Prečnica je črta, pravokotna nanjo.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "gaz",
		area: "pomorstvo-manevriranje",
		term: "ugrez",
		definition:
			"Kako globoko je čoln potopljen: razdalja od kobilice do vodne črte.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "duljina-trupa",
		area: "pomorstvo-manevriranje",
		term: "dolžina trupa",
		definition:
			"Razdalja od skrajne premčne do skrajne krmne točke trupa, brez krmila, bušprita in krmnih ploščadi.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "sirina",
		area: "pomorstvo-manevriranje",
		term: "širina",
		aka: ["širina čolna"],
		definition:
			"Največja razdalja med boki čolna. Skupaj z dolžino, višino in ugrezom je ena od štirih glavnih dimenzij.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "kormilo",
		area: "pomorstvo-manevriranje",
		term: "krmilo",
		aka: ["kormilo"],
		definition:
			"Del, s katerim upravljaš smer čolna. Deluje, ker voda teče čezenj, pri vzvratni vožnji pa skoraj ne deluje. Klasično se zavrti do okoli 35° na vsako stran.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "vijak",
		area: "pomorstvo-manevriranje",
		term: "vijak",
		aka: ["propeler"],
		definition:
			"Vrteči se del, ki poganja čoln. Pri vožnji naprej njegov curek udarja v krmilo. Ko nekdo pade v morje, je v prvih sekundah prav on največja nevarnost.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "desnokretni-vijak",
		area: "pomorstvo-manevriranje",
		term: "desnosučni vijak",
		definition:
			"Vijak, ki se pri vožnji naprej vrti v desno. Ko z njim voziš vzvratno, se krma zanaša v levo, levosučni vijak pa jo zanaša v desno.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "izboj-krme",
		area: "pomorstvo-manevriranje",
		term: "izboj krme",
		definition:
			"Zanašanje krme vstran pri vzvratni vožnji zaradi vijaka. Desnosučni vijak zanaša krmo v levo, zato je z njim lažje privezati z levim bokom.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "pramcani-potiskivac",
		area: "pomorstvo-manevriranje",
		term: "premčni potisnik",
		definition:
			"Majhen vijak v premcu, ki potiska premec v levo ali v desno. Imajo ga nekateri čolni.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "bokobran",
		area: "pomorstvo-manevriranje",
		term: "bokobran",
		definition:
			"Naprava, ki visi ob boku in blaži stik z obalo ali drugim plovilom. Pred privezom ga obesi na stran, na kateri privezuješ.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "konop",
		area: "pomorstvo-manevriranje",
		term: "vrv",
		aka: ["štrik"],
		definition:
			"Debelo vrv, s katero privezuješ čoln, sidraš, vlečeš in rešuješ. Danes so skoraj vse iz umetnih vlaken; varuj jih pred soncem in ostrimi robovi.",
		lesson: "konopi",
	},
	{
		id: "bitva",
		area: "pomorstvo-manevriranje",
		term: "bitva",
		aka: ["privezni steber"],
		definition:
			"Trden steber na premcu, krmi ali obali, na katerega privežeš vrv. S pašnjakom se čoln priveže na bitvo.",
		lesson: "uzlovi",
	},
	{
		id: "kaljuza",
		area: "pomorstvo-manevriranje",
		term: "kaljuža",
		definition:
			"Najnižji del trupa, v katerem se zbira voda. Zamaščene vode iz kaljuže ne črpaj v morje: olje vpij z vpojnim sredstvom in ga oddaj v pristanišču.",
		lesson: "zastita-mora",
	},
	{
		id: "zrcalo",
		area: "pomorstvo-manevriranje",
		term: "zrcalo",
		definition:
			"Naravnost odrezana krma plovila. Pasara ga ima, gajeta in leut pa imata koničasto krmo.",
		lesson: "tipovi-brodica",
	},
	{
		id: "teretna-vodena-linija",
		area: "pomorstvo-manevriranje",
		term: "tovorna vodna črta",
		definition:
			"Črta, narisana na obeh bokih gospodarskih čolnov. Če je pod vodo, je čoln preobremenjen.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "stabilnost",
		area: "pomorstvo-manevriranje",
		term: "stabilnost",
		definition:
			"Sposobnost čolna, da se sam vrne v pokončni položaj, ko ga val, veter ali nenaden zavoj nagne. Ljudje na eni strani so največji sovražnik stabilnosti majhnega čolna.",
		lesson: "dimenzije-i-stabilnost",
	},
	{
		id: "vanjske-sile",
		area: "pomorstvo-manevriranje",
		term: "zunanje sile",
		definition:
			"Sile, na katere ne vplivaš: veter, tok, valovi in plitvo morje. Uporabi jih, kadar ti pomagajo, in jih omili, kadar ti ovirajo.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "unutarnje-sile",
		area: "pomorstvo-manevriranje",
		term: "notranje sile",
		definition:
			"Sile, ki jih upravljaš pri manevriranju: vijak, krmilo, sidro in vrvi.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "uzao",
		area: "pomorstvo-manevriranje",
		term: "vozel",
		aka: ["vozli"],
		definition:
			"Način vezanja vrvi. Dober pomorski vozel drži pod obremenitvijo in se zlahka odveže, ko ga razbremeniš.",
		lesson: "uzlovi",
	},
	{
		id: "pasnjak",
		area: "pomorstvo-manevriranje",
		term: "bowline (pašnjak)",
		definition:
			"Trdna zanka na koncu vrvi, ki se ne zategne. Služi za privez na bitvo in za reševanje osebe, na izpitu pa se najpogosteje zahteva.",
		lesson: "uzlovi",
	},
	{
		id: "muski-uzao",
		area: "pomorstvo-manevriranje",
		term: "ravni vozel",
		aka: ["muški uzao", "reef knot"],
		definition:
			"Vozel, ki veže dve vrvi enake debeline. Zavežeš ga tako, da desni konec gre čez levega, nato levi čez desnega.",
		lesson: "uzlovi",
	},
	{
		id: "zenski-uzao",
		area: "pomorstvo-manevriranje",
		term: "babji vozel",
		definition:
			"Napačno zavezan ravni vozel: obakrat isti konec preložiš na isto stran. Zlahka popusti, zato se mu izogibaj.",
		lesson: "uzlovi",
	},
	{
		id: "zastavni-uzao",
		area: "pomorstvo-manevriranje",
		term: "tkalski vozel",
		definition:
			"Vozel, ki veže dve vrvi različne debeline ali vrv z zanko zastave. Zavoj narediš na debelejši vrvi, tanjša pa ga obkroži.",
		lesson: "uzlovi",
	},
	{
		id: "vrzni-uzao",
		area: "pomorstvo-manevriranje",
		term: "clove hitch (vrzni uzao)",
		definition:
			"Hiter privez vrvi na steber, ograjo ali bitvo; z njim obešaš tudi bokobrane. Kadar se obremenitev stalno spreminja, lahko zdrsne, zato ga za daljši privez zavaruj s polvozlom.",
		lesson: "uzlovi",
	},
	{
		id: "sidreni-uzao",
		area: "pomorstvo-manevriranje",
		term: "sidrni vozel",
		aka: ["sidreni uzao", "anchor bend"],
		definition:
			"Vozel, s katerim privežeš vrv na obroč sidra ali na škopec verige. Drži tudi, ko vrv stalno vleče in popušča; ima dva ovoja in dva polvozla.",
		lesson: "uzlovi",
	},
	{
		id: "osmica",
		area: "pomorstvo-manevriranje",
		term: "osmičen vozel",
		aka: ["osmica", "figure-of-eight"],
		definition:
			"Vozel na samem koncu vrvi, ki jo odebeli, zato konec ne more skozi škripec, luknjo ali ušesce.",
		lesson: "uzlovi",
	},
	{
		id: "plutacni-uzao",
		area: "pomorstvo-manevriranje",
		term: "bojni vozel",
		definition:
			"Vozel, s katerim se vrv priveže na obroč boje. Vadi ga ob najpogostejših izpitnih vozlih: pašnjak, ravni, vrzni in tkalski.",
		lesson: "uzlovi",
	},
	{
		id: "polu-uzao",
		area: "pomorstvo-manevriranje",
		term: "polvozel",
		definition:
			"Konec vrvi obkroži stoječi del in gre skozi zanko, ki jo je sam naredil. En polvozel zavaruje vrzni vozel, sidrni vozel pa ima dva.",
		lesson: "uzlovi",
	},
	{
		id: "slobodni-kraj",
		area: "pomorstvo-manevriranje",
		term: "prosti konec",
		aka: ["delovni konec"],
		definition:
			"Konec vrvi, s katerim zavezuješ vozel. Preostanek vrvi je stoječi del.",
		lesson: "uzlovi",
	},
	{
		id: "stojeci-dio",
		area: "pomorstvo-manevriranje",
		term: "stoječi del",
		definition:
			"Preostanek vrvi ob prostem koncu. Na njem na primer narediš majhno zanko, ko zavezuješ pašnjak.",
		lesson: "uzlovi",
	},
	{
		id: "omca",
		area: "pomorstvo-manevriranje",
		term: "zanka",
		aka: ["zanka", "petlja"],
		definition:
			"Zaprta zanka na vrvi. Pašnjak daje trdno zanko, ki se ne zategne.",
		lesson: "uzlovi",
	},
	{
		id: "konop-za-vez",
		area: "pomorstvo-manevriranje",
		term: "privezna vrv",
		definition:
			"Vrv, s katero se čoln priveže ob obalo ali drugo plovilo. Pravilnik zahteva vsaj tri, vsako dolgo kot čoln, ne krajšo od 5 m.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "pramcani-konop",
		area: "pomorstvo-manevriranje",
		term: "premčna vrv",
		definition:
			"Vrv za privez z bokom, ki drži premec ob obali. Skupaj s krmno vrvjo in špringom so to tri vrvi za privez z bokom.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "krmeni-konop",
		area: "pomorstvo-manevriranje",
		term: "krmna vrv",
		definition:
			"Vrv za privez z bokom, ki drži krmo ob obali. Skupaj s premčno vrvjo in špringom so to tri vrvi za privez z bokom.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "spring",
		area: "pomorstvo-manevriranje",
		term: "špring",
		aka: ["spring"],
		definition:
			"Vrv za privez z bokom, ki preprečuje, da bi čoln drsel naprej ali nazaj ob obali. Pri izplutju z njo lahko odmakneš premec ali krmo od obale.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "vez-bokom",
		area: "pomorstvo-manevriranje",
		term: "privez z bokom",
		aka: ["bočni privez"],
		definition:
			"Privez, pri katerem čoln leži z bokom ob obali ali ob drugem plovilu. Potrebne so tri vrvi: premčna, krmna in špring.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "cetverovez",
		area: "pomorstvo-manevriranje",
		term: "štirivez",
		aka: ["privez s krmo na obalo"],
		definition:
			"Privez, pri katerem je krma privezana na obalo, premec pa drži sidro ali plovec (mooring). Ob isti obali jih stane več, zato je najpogostejši v naših pristaniščih in marinah.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "mooring",
		area: "pomorstvo-manevriranje",
		term: "mooring",
		definition:
			"Plovec z vrvjo, na katerega se pri štirivezu priveže premec namesto sidra. Krma je pri tem privezana na obalo.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "sidro",
		area: "pomorstvo-manevriranje",
		term: "sidro",
		definition:
			"Naprava, ki se zarije v dno in drži čoln na mestu. Mora se dobro zariti, dobro držati in se zlahka izvleči.",
		lesson: "sidrenje",
	},
	{
		id: "sidreni-lanac",
		area: "pomorstvo-manevriranje",
		term: "sidrna veriga",
		definition:
			"Veriga, s katero je sidro povezano s čolnom. V mirnem vremenu za izhodišče vzemi 3- do 4-kratnik vsote globine in višine premčnega valja nad vodo. Ob vetru potrebuješ več verige.",
		lesson: "sidrenje",
	},
	{
		id: "kolut-sidra",
		area: "pomorstvo-manevriranje",
		term: "obroč sidra",
		definition:
			"Obroč na sidru, na katerega privežeš vrv. Pri sidrnem vozlu prosti konec dvakrat potegneš skozenj.",
		lesson: "uzlovi",
	},
	{
		id: "skopac",
		area: "pomorstvo-manevriranje",
		term: "škopec",
		definition:
			"Spojni člen sidrne verige. Nanj, tako kot na obroč sidra, privežeš vrv s sidrnim vozlom.",
		lesson: "uzlovi",
	},
	{
		id: "masa-sidra",
		area: "pomorstvo-manevriranje",
		term: "masa sidra",
		aka: ["teža sidra"],
		definition:
			"Najmanjša masa sidra, ki jo zahteva pravilnik glede na dolžino trupa; za 7 m ima glavno sidro 9 kg, pomožno pa 4 kg.",
		lesson: "sidrenje",
	},
	{
		id: "tradicionalno-sidro",
		area: "pomorstvo-manevriranje",
		term: "tradicionalno sidro",
		definition:
			"Sidro starejše oblike, na primer s prečko. Njegova masa mora biti 25 % večja kot v tabeli za sodobna sidra.",
		lesson: "sidrenje",
	},
	{
		id: "danforth",
		area: "pomorstvo-manevriranje",
		term: "Danforth",
		definition:
			"Plosko sidro z dvema širokima krakoma. Dobro drži v pesku in blatu.",
		lesson: "sidrenje",
	},
	{
		id: "hall",
		area: "pomorstvo-manevriranje",
		term: "Hall",
		definition:
			"Znano sidro s premičnimi kraki, ki se uporablja na večjih ladjah.",
		lesson: "sidrenje",
	},
	{
		id: "macak",
		area: "pomorstvo-manevriranje",
		term: "mačka",
		definition:
			"Znano sidro s štirimi kraki, ki se uporablja na majhnih čolnih.",
		lesson: "sidrenje",
	},
	{
		id: "zavlacno-sidro",
		area: "pomorstvo-manevriranje",
		term: "plavajoče sidro",
		definition:
			"Platnena naprava, podobna padalu, ki jo vržeš s premca, ko ostaneš brez motorja. Drži premec proti valu in upočasnjuje zanašanje.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "krug-zaokreta",
		area: "pomorstvo-manevriranje",
		term: "krog zasuka",
		definition:
			"Krog, v katerem se čoln vrti okoli sidra; polmer je od sidra do krme. V njem ne sme biti drugih plovil ali plitvin.",
		lesson: "sidrenje",
	},
	{
		id: "ukopati-se",
		area: "pomorstvo-manevriranje",
		term: "zariti se",
		aka: ["sidro drži"],
		definition:
			"Ko se sidro zabije v dno tako, da drži. Najbolje se zarije v blato in pesek, na kamnu pa ne drži ali se zagozdi.",
		lesson: "sidrenje",
	},
	{
		id: "pramcem-u-vjetar",
		area: "pomorstvo-manevriranje",
		term: "s premcem v veter",
		definition:
			"Približanje ali ustavljanje s premcem, obrnjenim proti vetru ali toku. Tako lažje obstaneš na mestu in imaš nadzor pri privezu.",
		lesson: "pristajanje-i-vez",
	},
	{
		id: "voznja-krmom",
		area: "pomorstvo-manevriranje",
		term: "vožnja vzvratno",
		aka: ["vožnja nazaj"],
		definition:
			"Vožnja nazaj. Krmilo tedaj skoraj ne deluje, desnosučni vijak pa zanaša krmo v levo.",
		lesson: "sile-vijak-kormilo",
	},
	{
		id: "cik-cak",
		area: "pomorstvo-manevriranje",
		term: "cik-cak",
		aka: ["križarjenje"],
		definition:
			"Vožnja po poševnih kurzih, ki se izmenjujejo, namesto naravnost. Uporablja se, ko je vhod v pristanišče bočno na val, da val ves čas sprejemaš poševno.",
		lesson: "plovidba-po-nevremenu",
	},
	{
		id: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		term: "človek v morju",
		aka: ["MOB", "oseba v morju"],
		definition:
			"Oseba, ki je padla s čolna. Krmilo takoj do konca na stran padca, vrzi obroč in ne spusti pogleda z osebe; nato se v krogu vrni.",
		lesson: "covjek-u-moru",
	},
	{
		id: "williamsonov-okret",
		area: "pomorstvo-manevriranje",
		term: "Williamsonov obrat",
		definition:
			"Obrat, s katerim se velike ladje vrnejo na svojo sled, ko je nekdo padel v morje, ker za navaden krog potrebujejo veliko prostora. Čoln naredi navaden obrat v krogu.",
		lesson: "covjek-u-moru",
	},
	{
		id: "utc",
		area: "pomorstvo-manevriranje",
		term: "UTC",
		aka: ["koordinirani svetovni čas"],
		definition:
			"Svetovni čas, v katerem se objavljajo napovedi. Poleti je naš čas UTC plus 2 uri, pozimi pa UTC plus 1 ura.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "okretaji-u-minuti",
		area: "pomorstvo-manevriranje",
		term: "vrtljaji na minuto",
		aka: ["vrt/min", "rpm"],
		definition:
			"Število vrtljajev motorja v eni minuti, skrajšano vrt/min. Kaže ga števec vrtljajev na instrumentih.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "kilovat",
		area: "pomorstvo-manevriranje",
		term: "kilovat",
		aka: ["kW"],
		definition:
			"Enota za moč motorja. Plovilo, krajše od 2,5 m, je vseeno čoln, če imajo njegovi motorji skupaj več kot 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "hektopaskal",
		area: "pomorstvo-manevriranje",
		term: "hektopaskal",
		aka: ["hPa"],
		definition:
			"Enota za zračni tlak. Barometer meri tlak v hPa, nenaden padec tlaka pa napoveduje poslabšanje vremena in močan veter.",
		lesson: "elementi-vremena",
	},
	{
		id: "volt",
		area: "pomorstvo-manevriranje",
		term: "volt",
		aka: ["V"],
		definition:
			"Enota za električno napetost. Celica akumulatorja ima 2 V, šest celic daje 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "amper-sat",
		area: "pomorstvo-manevriranje",
		term: "amper-ura",
		aka: ["Ah"],
		definition:
			"Enota za kapaciteto akumulatorja. Zaporedna vezava sešteva napetost, vzporedna kapaciteto: dva akumulatorja po 12 V in 100 Ah dasta 24 V in 100 Ah oziroma 12 V in 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "megaherc",
		area: "pomorstvo-manevriranje",
		term: "megaherc",
		aka: ["MHz"],
		definition:
			"Enota za frekvenco radia. Pomorski VHF deluje od 156 do 174 MHz, kanal 16 pa je na 156,8 MHz.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "stupanj",
		area: "pomorstvo-manevriranje",
		term: "stopinja",
		aka: ["°"],
		definition:
			"Enota za kot, kurz in položaj na karti. Ena stopinja ima 60 minut, polni krog pa 360°.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kutna-minuta",
		area: "pomorstvo-manevriranje",
		term: "kotna minuta",
		aka: ["minuta", "'"],
		definition:
			"Šestdeseti del stopinje. Ena minuta širine je ena navtična milja, 1852 m. V položaju se piše z eno decimalko, na primer 43° 25,6' N.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "stupanj-celzijev",
		area: "pomorstvo-manevriranje",
		term: "stopinja Celzija",
		aka: ["°C", "Celzijeva stopinja"],
		definition:
			"Enota za temperaturo. Termometer meri temperaturo zraka v °C, pri dizlu pa se stisnjen zrak segreje na okoli 700 °C.",
		lesson: "elementi-vremena",
	},
];

export default terms;
