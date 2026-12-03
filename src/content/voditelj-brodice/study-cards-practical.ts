import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: practical tasks and topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-085",
		area: "motoristika",
		level: "B",
		prompt:
			"Vrste motora (dvotaktni i četverotaktni, benzin i dizel, objasni razlike)",
		answer:
			"Po smještaju: ugrađeni i vanbrodski. Po radu: dvotaktni i četverotaktni.\nBenzinski (Otto): smjesu zraka i goriva miješa rasplinjač ili ubrizgavanje, pali je iskra svjećice. Dizelski: usisava samo zrak, sabija ga da se zagrije, a gorivo ubrizgava rasprskač pa se samo zapali. Dizel nema svjećicu ni rasplinjač.\nČetverotaktni ima četiri takta i dva okretaja vratila za ciklus, ima ventile. Dvotaktni ima dva takta i jedan okretaj, nema ventila nego kanale u cilindru.",
		ref: "Vježba 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-086",
		area: "motoristika",
		level: "B",
		prompt: "Taktovi četverotaktnog motora",
		answer:
			"1. Usis: klip ide dolje, usisni ventil je otvoren i ulazi smjesa (kod dizela zrak).\n2. Kompresija: oba ventila zatvorena, klip ide gore i sabija.\n3. Ekspanzija (radni takt): smjesa izgara i plinovi guraju klip dolje. Samo ovaj takt daje snagu.\n4. Ispuh: ispušni ventil se otvara, klip ide gore i izbacuje plinove.",
		ref: "Vježba 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "Podmazivanje motora",
		answer:
			"Dvotaktni benzinski: ulje ide u gorivu kao mješavina, omjer piše u uputi proizvođača.\nČetverotaktni: ulje je u karteru, uljna pumpa ga tjera kroz kanale, a razinu provjeravaš mjernom šipkom.\nAko tlak ulja naglo padne, odmah ugasi motor.",
		ref: "Vježba 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-088",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Izbjegavanja sudara (jedrilica i tegljač - izbjegava jedrilica, zavjetrina i privjetrine, desni bok)",
		answer:
			"Tegljač koji je ograničen manevriranjem (svjetla crveno, bijelo, crveno) ima prednost pred jedrilicom, pa se jedrilica uklanja.\nDvije jedrilice: ako primaju vjetar u različite bokove, uklanja se ona kojoj vjetar puše slijeva. Ako primaju vjetar u isti bok, uklanja se ona u privjetrini (bliže vjetru). Stranu vjetra određuješ prema glavnom jedru: vjetar dolazi sa strane suprotne od one na kojoj je glavno jedro.\nKrižanje dvaju motornih plovila: uklanja se plovilo koje drugo ima s desne strane.",
		ref: "Vježba 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Gašenje vatre kod različitih vrsta požara",
		answer:
			"Gasi odmah, prvo prijenosnim aparatom. Aparati su s prahom, pjenom ili CO2, a za malu brodicu najčešće je najbolji prah. Priručno sredstvo je pijesak ili deka kojom prekriješ plamen. Na aparatu piše za koje je vrste požara i dokad vrijedi.\nZapaljeno gorivo ili ulje ne gasi vodom, jer ga voda raznosi. Električne instalacije ne gasi vodom dok su pod naponom.\nMlaz usmjeri u podnožje plamena. Ako gori strojarnica, ne otvaraj poklopac širom, jer dovodiš zrak.",
		ref: "Vježba 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Obaveza oprema za brodicu od 7+ metara",
		answer:
			"Oprema ovisi o namjeni i području plovidbe, a naše lekcije nemaju poseban popis opreme samo za brodice preko 7 m.\nOpće obavezno: sidro s užetom ili lancem, 3 užeta za vez, uže za tegalj, svjetiljka, šibice, prsluk za svaku osobu, posuda za smeće i (uz ugrađeni motor) posuda za otpadno ulje.\nŠto se mijenja oko 7 m: kategorija A smije voziti samo do 7 m, a osobna brodica dulja od 7 m ili jača od 15 kW ima redovni pregled svakih 5 godina ako ima zahod, zatvorenu kuhinju s plinom, ležajeve za više dana, motor u potpalublju ili ugrađeni spremnik benzina.",
		ref: "Vježba 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt: "Instrumenti na instrument tabli",
		answer:
			"Manometar pokazuje tlak ulja. Termometar temperaturu rashladne tekućine (i ulja). Brojač okretaja broj okretaja u minuti. Voltmetar napon akumulatora i punjenja. Ampermetar jakost struje punjenja ili potrošnje. Nivokaz goriva koliko goriva ima.\nMotor pratiš i sluhom (promjena zvuka), vidom (dim, kontrolni mlaz) i opipom izlazne vode.\nTočne vrijednosti piše u uputi proizvođača motora.",
		ref: "Vježba 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt:
			"Što napraviti kad se motor pregrijava (smanjiti gas, ne ugasiti motor da ne prestane hlađenje)",
		answer:
			"Smanji gas na prazni hod, prati temperaturu i provjeri usis morske vode: je li ventil morske vode otvoren, a kod vanbrodskog ima li kontrolnog mlaza sa strane kućišta.\nAko voda ne izlazi (nema mlaza) ili temperatura i dalje raste, ugasi motor i potraži uzrok. Često je to istrošen impeler ili začepljen usis morske vode (vrećica, alge).\nSavjet iz pitanja da motor ne gasiš vrijedi samo dok mlaz vode izlazi. Ako tlak ulja naglo padne, odmah ugasi motor.",
		ref: "Vježba 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Svijetla, sve moguće kombinacije od naprijed i s boka",
		answer:
			"Jarbolno svjetlo je bijelo i svijetli 225°, krmeno je bijelo 135°, a bočna svijetle po 112,5°: desno zeleno, lijevo crveno.\nSprijeda vidiš jarbolno, crveno i zeleno. S desnog boka jarbolno i zeleno, s lijevog jarbolno i crveno, straga samo krmeno.\nVidiš oba bočna svjetla zajedno: plovilo ide ravno prema tebi. Vidiš samo bijelo krmeno: gledaš ga straga.\nMotorno plovilo kraće od 12 m nosi bočna i bijelo kružno, 12 do 50 m jarbolno, bočna i krmeno, a od 50 m i više dva jarbolna (stražnje više).\nJedrilica na jedra nosi bočna i krmeno, bez jarbolnog. Ispod 20 m smije trobojnu svjetiljku na vrhu jarbola.\nŽuto svjetlo iznad krmenog znači da plovilo nešto tegli.\nKružna svjetla jedno iznad drugog, odozgo prema dolje: dva crvena nesposoban za manevar, crveno-bijelo-crveno ograničen manevriranjem, tri crvena ograničen gazom, zeleno-bijelo koćar, crveno-bijelo ribar, bijelo-crveno peljar. Usidreno plovilo ima bijelo kružno svjetlo naprijed, a od 50 m još jedno straga, niže.\nTegljač nosi dva jarbolna svjetla u okomici (tri ako je teglj dulji od 200 m), bočna, krmeno i žuto svjetlo iznad krmenog.",
		ref: "Vježba 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Ocitaj poziciju broda",
		answer:
			"Pozicija je dva broja: prvo geografska širina (N), pa dužina (E), na primjer 43° 25,6' N, 16° 38,7' E. Jedan stupanj ima 60 minuta, a minute pišeš s jednom decimalom.\nSkala širine je uz lijevi i desni rub karte, skala dužine uz gornji i donji rub.",
		ref: "Vježba 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Ocitaj kurs broda",
		answer:
			"Kurs je kut između sjevera i pramca, azimut je kut između sjevera i objekta. Oba se broje od 0° do 360° u smjeru kazaljke na satu.\nKurs s karte: jedan trokut položi na crtu kursa od polazne do dolazne točke, drugim ga klizi bez okretanja dok rub ne prođe središtem najbliže ruže, pa na rubu ruže očitaj kut. Da ne pogriješiš za 180°, zamisli pramac u središtu ruže okrenut kamo ploviš.\nPovratni kurs je kurs plus ili minus 180° (45° daje 225°).",
		ref: "Vježba 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-096",
		area: "karte-navigacija",
		level: "common",
		prompt: "Izmjeri udaljenost",
		answer:
			"Jedan krak šestara stavi na polaznu točku, drugi na dolaznu. Ne mijenjaj razmak i prenesi šestar na skalu širine uz lijevi ili desni rub karte, otprilike u visini rute. Očitaj milje i kabele.\nNikad ne mjeri na skali dužine, jer je minuta dužine kraća od milje.\n1 NM je 1852 m i jednaka je 1 minuti širine, a 1 kabel je desetina milje. Put je brzina puta vrijeme, a čvor je jedna milja na sat.",
		ref: "Vježba 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-097",
		area: "plovne-oznake",
		level: "B",
		prompt: "Pročitaj oznaku svjetla",
		answer:
			"Redoslijed zapisa je boja, ritam, period (s), visina (m) i domet (M). Boje: B bijelo, C crveno, Z zeleno, Ž žuto.\nFl (Bl) bljesak, Oc (Pk) prekidno, Iso (Izo) svjetlo i tama jednako, LFl (DBl) dugi bljesak od najmanje 2 s, Q (K) brzi i VQ (VK) vrlo brzi bljeskovi.\nPrimjer: B C Bl(4) 10s 21m 15-10M znači bijelo i crveno svjetlo, grupe od četiri bljeska svakih 10 s, 21 m iznad mora, bijelo se vidi 15 milja i crveno 10 milja.",
		ref: "Vježba 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Sidrenje za brodove sa opasnim teretom",
		answer:
			"Na karti sidrište za brodove s opasnim teretom označava crveno uspravno sidro u okviru. Crno uspravno sidro je preporučeno sidrište, a crveno prekriženo sidro zabrana sidrenja.\nNaše lekcije ne daju više o sidrenju takvih brodova. Za sve sidrenje vrijedi: ne sidri se iznad kabela i cjevovoda ni u plovnim putovima.",
		ref: "Vježba 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt: "Kardinalni sustav oznaka (naučiti i bljeskove)",
		answer:
			"Kardinalna oznaka stoji uz opasnost i kaže na kojoj je strani sigurna voda. Ime je strana prolaza: pored sjeverne prolaziš sjeverno.\nSjever: stošci oba vrhom gore, crno iznad žutog, bijelo svjetlo neprekidno (Q ili VQ).\nIstok: baza uz bazu, crno žuti pojas crno, 3 bljeska (VQ(3) 5s ili Q(3) 10s).\nJug: oba vrhom dolje, žuto iznad crnog, 6 bljeskova i dugi (VQ(6)+LFl 10s ili Q(6)+LFl 15s).\nZapad: vrh uz vrh, žuto crni pojas žuto, 9 bljeskova (VQ(9) 10s ili Q(9) 15s).\nVrhovi stožaca pokazuju gdje je crno. Broj bljeskova prati sat: 3, 6, 9, a sjever je 12.",
		ref: "Vježba 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt: "Jugo, bura i maestral (značajke, naznake)",
		answer:
			"Bura (NE): hladna i suha, puše s kopna naglo i na udare (refule), najopasniji je vjetar na Jadranu. Najavljuje je bijela kapa oblaka na primorskim planinama, suh i proziran zrak i tlak koji raste. Čim vidiš znakove, odmah u najbliži zaklon.\nJugo (SE): topao i vlažan, puše s mora ujednačeno, jača postupno i diže velike duge valove, uz oblake i kišu. Najavljuju ga tlak koji pada, sumaglica na jugoistoku i sve više oblaka.\nMaestral (NW): ugodan ljetni vjetar, počinje prije podne, najjači je rano poslijepodne i slabi prema zalasku sunca. Redoviti maestral znači stabilno lijepo vrijeme. Noću ga zamijeni slabi burin s kopna.",
		ref: "Vježba 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Savladavanje bočnih valova pri ulasku u luku/marinu",
		answer:
			"Naše lekcije ne obrađuju posebno ulaz u luku s bočnim valom, pa vrijede opća pravila.\nIzbjegavaj val u bok, jer ga bočni val najlakše nagne i prevrne malu brodicu. Primaj val i vjetar u pramac pod malim kutom (do 30°) i smanji brzinu tako da pramac ne udara u svaki val.\nPrije prilaza pripremi bokobrane i konope, prilazi polako i po mogućnosti pramcem u vjetar.",
		ref: "Vježba 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Zavezati pašnjak i sidreni",
		answer:
			"Pašnjak je čvrsta omča na kraju konopa koja se ne steže, za vez na bitvu i za spašavanje osobe.\nVežeš ga ovako: na stojećem dijelu napravi malu petlju, slobodni kraj provuci kroz petlju odozdo, obiđi njime stojeći dio sa stražnje strane i vrati ga natrag kroz istu petlju pa zategni. Pomoć za pamćenje: zec izađe iz rupe, obiđe drvo i vrati se u rupu.\nSidreni uzao služi za vezanje konopa za kolut (oko) sidra. Korake za sidreni uzao naše lekcije ne opisuju, pa ga vježbaj uz voditelja tečaja.",
		ref: "Vježba 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Slovkati svoje ime",
		answer:
			"Kad je veza loša ili je riječ teška, svako slovo zamijeniš riječju iz međunarodne tablice. Nikad izmišljenim riječima.\nA Alfa, B Bravo, C Čarli, D Delta, E Eko, F Fokstrot, G Golf, H Hotel, I Indija, J Džulijet, K Kilo, L Lima, M Majk, N November, O Oskar, P Papa, Q Kvibek, R Romio, S Siera, T Tango, U Juniform, V Viktor, W Viski, X Iksrej, Y Jenki, Z Zulu.\nSlova Č, Ć, Đ, Š i Ž nema u tablici: sriči osnovno slovo i po potrebi reci da ima kvačicu. Brojke: nada, una, biso, tera, karte, panta, soksi, sete, okto, nove.\nPrimjer: Galeb je Golf, Alfa, Lima, Eko, Bravo. Govori polako i jasno.",
		ref: "Vježba 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Poslati SECURITE poruku",
		answer:
			"SECURITE je upozorenje o opasnosti za plovidbu, na primjer plutajući balvan ili ugašeno svjetlo.\nNajava ide na kanalu 16: SECURITE triput, svim postajama triput, ovdje i triput ime brodice, pa kažeš na kojem radnom kanalu daješ obavijest.\nSamu obavijest daješ na tom radnom kanalu: što si vidio, gdje (pozicija) i kada, pa Gotovo.",
		ref: "Vježba 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "Dijelovi radio stanice",
		answer:
			"Brodska VHF postaja ima četiri dijela: primopredajnik (prima i odašilje), mikrotelefon (slušalica, mikrofon i tipka za govor), antenu i izvor napajanja (istosmjerna struja, obično akumulator od 12 V).\nGlavne kontrole: Volume (pali uređaj i mijenja glasnoću), Squelch (uklanja šum, okreni ga samo dok šum ne nestane), Dual watch (slušaš kanal 16 i još jedan), crvena tipka 16, tipka 1/25 W za snagu i PTT na mikrofonu.\nAntenu stavi što više, a postaju nadohvat ruke s mjesta upravljanja. Provjera rada se nikad ne radi na kanalu 16.",
		ref: "Vježba 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt: "Kanali ORM, Marina, Lučkih Kapetanija (i vrijeme dezuranja)",
		answer:
			"Obalne radijske postaje (Rijeka radio, Split radio, Dubrovnik radio) slušaju kanal 16 neprekidno. Redovite objave i kanali: Rijeka radio 04, 19, 20, 23, 24, 81, 85 (05:30, 12:30, 19:30, 00:30 UTC), Split radio 07, 21, 23, 28, 81, 84 (05:45, 12:45, 19:45, 00:45 UTC), Dubrovnik radio 04, 07, 28, 85 (06:20, 13:20, 20:20, 01:20 UTC).\nLučka kapetanija: kanal 10, neprekidno (24 h). Ispostava kapetanije: kanal 10, u radno vrijeme.\nMarine i lučice: kanal 17, neprekidno, snaga do 1 W.\nLučke uprave (lučki operativni centar): kanal 09, neprekidno. Peljari: kanal 12, dežurstvo.\nTočne kanale i termine za svoje područje provjeri u priručniku Radio služba ili na stranicama Plovputa.",
		ref: "Vježba 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "DSC",
		answer:
			"GMDSS je svjetski pomorski sustav za pogibelj i sigurnost. Hrvatsko more je područje A1, dakle dovoljan je VHF.\nDSC (digitalno selektivno pozivanje) šalje kratku digitalnu poruku na kanalu 70. Svaka postaja ima svoj MMSI od devet znamenki. Vrste poziva: Distress, Urgency, Safety, Routine i Ship's business.\nU pogibelji podigni poklopac tipke DISTRESS, po potrebi izaberi vrstu opasnosti, drži tipku nekoliko sekundi i odmah zatim na kanalu 16 izgovori MAYDAY glasom.\nLažnu uzbunu odmah poništi na kanalu 16: javi ime, pozivni znak i MMSI.",
		ref: "Vježba 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
