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
		prompt: "Koji su taktovi četverotaktnog motora?",
		reworded: true,
		answer:
			"1. Usis: klip ide dolje, usisni ventil je otvoren i ulazi smjesa (kod dizela zrak).\n2. Kompresija: oba ventila zatvorena, klip ide gore i sabija.\n3. Ekspanzija (radni takt): smjesa izgara i plinovi guraju klip dolje. Samo ovaj takt daje snagu.\n4. Ispuh: ispušni ventil se otvara, klip ide gore i izbacuje plinove.",
		ref: "Vježba 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "Kako se podmazuje motor?",
		reworded: true,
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
			"Tko izbjegava koga kad se sretnu jedrilica i tegljač, te kod zavjetrine, privjetrine i desnog boka?",
		reworded: true,
		answer:
			"Tegljač koji je ograničen manevriranjem (svjetla crveno, bijelo, crveno) ima prednost pred jedrilicom, pa se jedrilica uklanja.\nDvije jedrilice: ako primaju vjetar u različite bokove, uklanja se ona kojoj vjetar puše slijeva. Ako primaju vjetar u isti bok, uklanja se ona u privjetrini (bliže vjetru). Stranu vjetra određuješ prema glavnom jedru: vjetar dolazi sa strane suprotne od one na kojoj je glavno jedro.\nKrižanje dvaju motornih plovila: uklanja se plovilo koje drugo ima s desne strane. Protukurs: oba skreću udesno.\nPlovilo koje izlazi iz luke ima prednost pred onim koje ulazi. Unutar 1 NM od ulaza u luku plovila do 20 m ipak se sklanjaju većima.",
		ref: "Vježba 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Kako gasiš vatru kod različitih vrsta požara?",
		reworded: true,
		answer:
			"Gasi odmah, prvo prijenosnim aparatom. Aparati su s prahom, pjenom ili CO2, a za malu brodicu najčešće je najbolji prah. Priručno sredstvo je pijesak, deka ili mokra tkanina kojom prekriješ plamen. Na aparatu piše za koje je vrste požara i dokad vrijedi.\nZapaljeno gorivo ili ulje ne gasi vodom, jer ga voda raznosi. Električne instalacije ne gasi vodom dok su pod naponom.\nMlaz usmjeri u podnožje plamena. Ako gori strojarnica, ne otvaraj poklopac širom, jer dovodiš zrak.",
		ref: "Vježba 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koju opremu moraš imati na brodici dugoj 7 m i više?",
		reworded: true,
		answer:
			"Današnji Pravilnik (NN 13/20 i NN 52/20) ne dijeli opremu po duljini, nego po području plovidbe. Brodica od 7 m nosi isto što i kraća u istom području. Duljina mijenja masu sidra (za 7 m glavno 9 kg, pomoćno 4 kg), uže za tegalj (4 duljine brodice) i bitvu (preko 6 m i na krmi).\nSvugdje: sidro s užetom ili lancem, 3 užeta za vez duljine kao brodica, a ne manje od 5 m, uže za tegalj, vodootporna svjetiljka, šibice ili upaljač, kablić s ispolcem, posuda za smeće, navigacijska svjetla noću, prsluk za svaku osobu, a uz ugrađeni motor posuda za otpadno ulje i upijač. Brodica s nastambom treba aparat za gašenje od najmanje 1 kg praha, 3 kg CO2 ili 1,8 l pjene, a otvorena brodica s izvanbrodskim benzinskim motorom jačim od 25 kW na krmenom zrcalu i prijenosnim spremnikom na otvorenom aparat od najmanje 2 kg praha, 5 kg CO2 ili 1,8 l pjene, u svim područjima.\nZa područje III (do 12 NM, tvoja kategorija B) još: kutija prve pomoći, rezervno sidro, zvučno sredstvo, kormilarenje u nuždi (jedrilica ili jedan ugrađeni motor), kolut za spašavanje, GNSS, osvijetljeni kompas, dalekozor, ažurirane karte, pribor za rad na karti, Peljar za male brodove i popis svjetala i signala za maglu. Radarski reflektor treba brodici čija je najveća brzina veća od 20 čvorova u područjima od IIIc do I. Za sigurnost ga nosi kad ploviš noću ili u smanjenoj vidljivosti, u svakom području.\nŠto se još mijenja oko 7 m: kategorija A smije voziti samo brodicu do 7 m i 15 kW, a osobna brodica dulja od 7 m ili jača od 15 kW ima redovni pregled svakih 5 godina ako ima barem jedno od ovoga: zahod, zatvorenu kuhinju s ugrađenim plinskim uređajem, izvedbu za boravak više dana na moru, motor ugrađen u potpalublje ili ugrađeni spremnik benzina.",
		ref: "Vježba 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt: "Koje instrumente imaš na instrument tabli i što pokazuju?",
		reworded: true,
		answer:
			"Manometar pokazuje tlak ulja. Termometar temperaturu rashladne tekućine (i ulja). Brojač okretaja broj okretaja u minuti. Voltmetar napon akumulatora i punjenja. Ampermetar jakost struje punjenja ili potrošnje. Nivokaz goriva koliko goriva ima.\nMotor pratiš i sluhom (promjena zvuka), vidom (dim, kontrolni mlaz) i opipom izlazne vode.\nNormalno je oko 60 do 80 °C i tlak ulja oko 3 bara, ovisno o motoru.",
		ref: "Vježba 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt: "Što napraviš kad se motor pregrijava?",
		answer:
			"Smanji gas na prazni hod, prati temperaturu i provjeri usis morske vode: je li ventil morske vode otvoren, a kod vanbrodskog ima li kontrolnog mlaza sa strane kućišta.\nAko voda ne izlazi (nema mlaza), temperatura i dalje raste ili se upozorenje na pregrijavanje ne gasi, ugasi motor i potraži uzrok. Često je to istrošen impeler ili začepljen usis morske vode (vrećica, alge).\nMotor se može pregrijavati i uz stalan kontrolni mlaz. Ako tlak ulja naglo padne, odmah ugasi motor.",
		ref: "Vježba 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Kako se vide svjetla brodice sprijeda i s boka, u svim kombinacijama?",
		reworded: true,
		answer:
			"Jarbolno svjetlo je bijelo i svijetli 225°, krmeno je bijelo 135°, a bočna svijetle po 112,5°: desno zeleno, lijevo crveno.\nSprijeda vidiš jarbolno, crveno i zeleno. S desnog boka jarbolno i zeleno, s lijevog jarbolno i crveno, straga samo krmeno.\nVidiš oba bočna svjetla zajedno: plovilo ide ravno prema tebi. Vidiš samo bijelo krmeno: gledaš ga straga.\nMotorna brodica kraća od 7 m čija je najveća brzina do 7 čvorova smije nositi samo bijelo kružno (bočna ako može). Motorno plovilo kraće od 12 m smije nositi bočna i bijelo kružno, od 12 do manje od 50 m jarbolno, bočna i krmeno, a od 50 m i više dva jarbolna (stražnje više).\nJedrilica na jedra nosi bočna i krmeno, bez jarbolnog. Ispod 20 m smije trobojnu svjetiljku na vrhu jarbola. Po želji smije dodati crveno iznad zelenog kružnog na vrhu jarbola, ali ne uz trobojnu.\nŽuto svjetlo iznad krmenog znači da plovilo nešto tegli.\nKružna svjetla jedno iznad drugog, odozgo prema dolje: dva crvena nesposoban za manevar, crveno-bijelo-crveno ograničen manevriranjem, tri crvena ograničen gazom, zeleno-bijelo koćar, crveno-bijelo ribar, bijelo-crveno peljar. Usidreno plovilo ima bijelo kružno svjetlo naprijed, a od 50 m još jedno straga, niže. Nasukano nosi svjetla sidrenja i dva crvena kružna u okomici.\nTegljač nosi dva jarbolna svjetla u okomici (tri ako je tegalj dulji od 200 m), bočna, krmeno i žuto svjetlo iznad krmenog.\nNa nasukanom plovilu kraćem od 12 m dva dodatna crvena svjetla i tri kugle nisu obvezni.",
		ref: "Vježba 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Očitaj poziciju broda",
		answer:
			"Pozicija je dva broja: prvo geografska širina (N), pa dužina (E), na primjer 43° 25,6' N, 16° 38,7' E. Jedan stupanj ima 60 minuta, a minute pišeš s jednom decimalom.\nSkala širine je uz lijevi i desni rub karte, skala dužine uz gornji i donji rub.",
		ref: "Vježba 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Očitaj kurs broda",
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
			"Redoslijed zapisa je boja, ritam, period (s), visina (m) i domet (M). Boje: B bijelo, C crveno, Z zeleno, Ž žuto.\nFl (Bl) bljesak, Oc (Pk) prekidno, Iso (Izo) svjetlo i tama jednako, LFl (DBl) dugi bljesak od najmanje 2 s, Q (K) brzi i VQ (VK) vrlo brzi bljeskovi.\nPrimjer: B C Bl(4) 10s 21m 15-10M znači bijelo i crveno svjetlo, grupe od četiri bljeska svakih 10 s, 21 m iznad mora, bijelo se vidi 15 milja i crveno 10 milja.\nBijeli sektor često označava siguran prilaz, ali ne jamči siguran prolaz cijelom duljinom. Prije promjene kursa na karti provjeri svoj položaj, granice sektora i opasnosti. Pot je sektor zatamnjenja, u kojem se svjetlo ne vidi.",
		ref: "Vježba 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Gdje smiju sidriti brodovi s opasnim teretom i kako je to označeno?",
		reworded: true,
		answer:
			"Na karti sidrište za brodove s opasnim teretom označava sidro u isprekidanom okviru. Crno uspravno sidro je sidrište za sve ostale brodove, a prekriženo sidro zabrana sidrenja.\nNa obali, na svakom kraju podmorskog kabela ili cjevovoda, stoji bijela ploča s crnim sidrom okrenutim naopako: ne sidri. Iznad kabela i cjevovoda sidrenje je zabranjeno, a ne sidri ni u plovnim putovima.\nSidrišta za brodove s opasnim teretom navodi i Peljar. Posebna pravila za brodicu kraj takvog sidrišta propis ne daje, pa sidriš kao inače: daj lanac duljine 3 do 4 puta veće od okomite udaljenosti od dna do pramčanog valjka po lijepom vremenu.",
		ref: "Vježba 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt: "Kako izgleda kardinalni sustav oznaka i koje bljeskove imaju?",
		reworded: true,
		answer:
			"Kardinalna oznaka stoji uz opasnost i kaže na kojoj je strani sigurna voda. Ime je strana prolaza: pored sjeverne prolaziš sjeverno.\nSjever: stošci oba vrhom gore, crno iznad žutog, bijelo svjetlo neprekidno (Q ili VQ).\nIstok: baza uz bazu, crno žuti pojas crno, 3 bljeska (VQ(3) 5s ili Q(3) 10s).\nJug: oba vrhom dolje, žuto iznad crnog, 6 bljeskova i dugi (VQ(6)+LFl 10s ili Q(6)+LFl 15s).\nZapad: vrh uz vrh, žuto crni pojas žuto, 9 bljeskova (VQ(9) 10s ili Q(9) 15s).\nVrhovi stožaca pokazuju gdje je crno. Broj bljeskova prati sat: 3, 6, 9, a sjever je 12.",
		ref: "Vježba 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt: "Kakvi su jugo, bura i maestral i po čemu ih prepoznaješ?",
		reworded: true,
		answer:
			"Bura (NE): hladna i suha, puše s kopna naglo i na udare (refule), može postati orkanska i najopasniji je vjetar na Jadranu. Najavljuje je bijela kapa oblaka na primorskim planinama, suh i proziran zrak i tlak koji raste. Čim vidiš znakove, odmah u najbliži zaklon.\nJugo (SE): topao i vlažan, puše s mora ujednačeno, jača postupno i diže velike duge valove, uz oblake i kišu. Najavljuju ga tlak koji pada, sumaglica na jugoistoku i sve više oblaka.\nMaestral (NW): ugodan ljetni vjetar, počinje prije podne, najjači je rano poslijepodne i slabi prema zalasku sunca. Redoviti maestral znači stabilno lijepo vrijeme. Noću ga zamijeni slabi burin s kopna.\nRazina mora: uz buru je niža (oseka), uz jugo viša (plima).",
		ref: "Vježba 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Kako svladavaš bočne valove pri ulasku u luku ili marinu?",
		reworded: true,
		answer:
			"Ni pri ulazu u luku ne dopuštaj da vjetar i val udaraju u bok, jer bočni val najlakše nagne i prevrne malu brodicu. Primaj ih koso u pramac (nikad okomito).\nAko je ulaz bočno na val, ne idi ravno, nego cik-cak (bordižanjem), tako da val stalno primaš koso.\nU luku ulaziš i iz nje izlaziš najmanjom sigurnom brzinom i paziš na konope koji plutaju, jer se mogu namotati na vijak. Ako ostaneš bez motora, zavlačno sidro drži pramac prema valu.\nSavjet za praksu, ne ispitno gradivo: bokobrane i konope pripremi prije ulaza, pričekaj zatišje između nizova većih valova i drži dovoljnu brzinu da brodica sluša kormilo.",
		ref: "Vježba 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Zavezati pašnjak i sidreni",
		answer:
			"Pašnjak je čvrsta omča na kraju konopa koja se ne steže, za vez na bitvu i za spašavanje osobe.\nVežeš ga ovako: na stojećem dijelu napravi malu petlju, slobodni kraj provuci kroz petlju odozdo, obiđi njime stojeći dio sa stražnje strane i vrati ga natrag kroz istu petlju pa zategni. Pomoć za pamćenje: zec izađe iz rupe, obiđe drvo i vrati se u rupu.\nSidreni uzao veže konop na kolut sidra ili škopac sidrenog lanca:\n1. Slobodni kraj provuci dvaput kroz kolut sidra ili škopac lanca. Drugi zavoj ostavi malo labav.\n2. Kraj prebaci preko stojećeg dijela i provuci ga ispod oba zavoja. To je prvi polu-uzao.\n3. Kraj još jednom obiđi oko stojećeg dijela i provuci ga kroz petlju koju si upravo napravio. To je drugi polu-uzao.\n4. Zategni, a kraj podveži tankim konopom uz stojeći dio, jer sidro ne odvezuješ svaki dan.\nOba uzla vježbaj na pravom konopu dok ti pokreti ne uđu u ruke.",
		ref: "Vježba 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Slovkati svoje ime",
		answer:
			"Kad je veza loša ili je riječ teška, svako slovo zamijeniš riječju iz međunarodne tablice. Nikad izmišljenim riječima.\nA Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nSlova Č, Ć, Đ, Š i Ž nema u tablici: sriči osnovno slovo i po potrebi reci da ima kvačicu. Brojke: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (pitanja često pišu samo prvi dio, na primjer nada, una, biso).\nPrimjer: Galeb je Golf, Alfa, Lima, Echo, Bravo. Govori polako i jasno.",
		ref: "Vježba 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Poslati SECURITE poruku",
		answer:
			"SECURITE je upozorenje o opasnosti za plovidbu, na primjer plutajući balvan ili ugašeno svjetlo.\nNajava ide na kanalu 16: SECURITE triput, svim postajama triput, ovdje i triput ime brodice, pa kažeš na kojem radnom kanalu daješ obavijest.\nSamu obavijest daješ na tom radnom kanalu: što je uočeno, gdje (pozicija) i kada, pa Gotovo.",
		ref: "Vježba 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "Koji su dijelovi radio stanice?",
		reworded: true,
		answer:
			"Brodska VHF postaja ima četiri dijela: primopredajnik (prima i odašilje), mikrotelefon (slušalica, mikrofon i tipka za govor), antenu i izvor napajanja (istosmjerna struja, obično akumulator od 12 V).\nGlavne kontrole: Volume (pali uređaj i mijenja glasnoću), Squelch (uklanja šum, okreni ga samo dok šum ne nestane), Dual watch (slušaš kanal 16 i još jedan), crvena tipka 16, tipka 1/25 W za snagu i PTT na mikrofonu.\nAntena je štapna i šalje i prima u svim smjerovima. Stavi je što više, a postaju nadohvat ruke s mjesta upravljanja. Provjera rada se nikad ne radi na kanalu 16.\nUz postaju trebaš dozvolu za radijsku postaju na plovilu (izdaje HAKOM) i radio dnevnik koji prije prve upotrebe ovjeri lučka kapetanija.",
		ref: "Vježba 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Koje kanale koriste ORP, marine i lučke kapetanije i kad dežuraju?",
		reworded: true,
		answer:
			"Obalne radijske postaje (Rijeka radio, Split radio, Dubrovnik radio) slušaju kanal 16 neprekidno. Split radio objavljuje radio oglase i prognozu na kanalima 07, 21, 23, 28, 81 i 84 četiri puta dnevno, u 05:45, 12:45, 19:45 i 00:45 UTC (lokalno vrijeme je zimi sat vremena, a ljeti dva sata kasnije). Snimljeno izvješće za srednji Jadran neprekidno se ponavlja na kanalu 67, na hrvatskom, engleskom, njemačkom i talijanskom (stariji priručnici navode svakih desetak minuta).\nLučka kapetanija: kanal 10, neprekidno (24 h). Ispostava kapetanije: kanal 10, u radno vrijeme.\nMarine i lučice: kanal 17, neprekidno, snaga do 1 W.\nLučke uprave (lučki operativni centar): kanal 09, neprekidno. Peljari: kanal 12, dežurstvo.",
		ref: "Vježba 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "Što je DSC i kako ga koristiš?",
		reworded: true,
		answer:
			"GMDSS je svjetski pomorski sustav za pogibelj i sigurnost. Hrvatsko more je područje A1, dakle dovoljan je VHF.\nDSC (digitalno selektivno pozivanje) šalje kratku digitalnu poruku na kanalu 70. Svaka postaja ima svoj MMSI od devet znamenki, prve tri su država (238 za Hrvatsku). Vrste poziva: Distress, Urgency, Safety, Routine i Ship's business.\nU pogibelji podigni poklopac tipke DISTRESS, po potrebi izaberi vrstu opasnosti, drži tipku nekoliko sekundi i odmah zatim na kanalu 16 izgovori MAYDAY glasom.\nLažnu uzbunu odmah poništi na kanalu 16: javi ime, pozivni znak i MMSI.\nKad primiš DSC poziv, uređaj se oglasi alarmom. Pogledaj zaslon: na obični pojedinačni poziv potvrdi DSC-om i prijeđi na kanal koji je poziv predložio, a na DSC pogibelj javi se na kanalu 16. U obalnom moru na DSC pogibelj prve reagiraju obalne postaje.",
		ref: "Vježba 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
