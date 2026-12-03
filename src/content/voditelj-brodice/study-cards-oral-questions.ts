import type { IStudyCard } from "@/content/types";

// Page 7 of the Q&A doc: oral questions that candidates reported. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Svjetla na brodu (po noći, naravno)",
		answer:
			"Jarbolno svjetlo je bijelo i svijetli 225°, krmeno je bijelo 135°, a bočna svijetle po 112,5°: desno zeleno, lijevo crveno.\nSprijeda vidiš jarbolno, crveno i zeleno. S desnog boka jarbolno i zeleno, s lijevog jarbolno i crveno, straga samo krmeno.\nVidiš oba bočna svjetla zajedno: plovilo ide ravno prema tebi. Vidiš samo bijelo krmeno: gledaš ga straga.\nMotorno plovilo kraće od 12 m nosi bočna i bijelo kružno, 12 do 50 m jarbolno, bočna i krmeno, a od 50 m i više dva jarbolna (stražnje više).\nJedrilica na jedra nosi bočna i krmeno, bez jarbolnog. Ispod 20 m smije trobojnu svjetiljku na vrhu jarbola.\nŽuto svjetlo iznad krmenog znači da plovilo nešto tegli.\nKružna svjetla jedno iznad drugog, odozgo prema dolje: dva crvena nesposoban za manevar, crveno-bijelo-crveno ograničen manevriranjem, tri crvena ograničen gazom, zeleno-bijelo koćar, crveno-bijelo ribar, bijelo-crveno peljar. Usidreno plovilo ima bijelo kružno svjetlo naprijed, a od 50 m još jedno straga, niže.\nTegljač nosi dva jarbolna svjetla u okomici (tri ako je teglj dulji od 200 m), bočna, krmeno i žuto svjetlo iznad krmenog.",
		ref: "Usmeni 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Izbjegavanje sudara na moru. Pravo prvenstva, jedrilica, brod, tegljač, ...",
		answer:
			"Redoslijed prednosti: nesposoban za manevar i ograničen manevriranjem, ribar koji lovi, jedrilica pod jedrima, motorno plovilo. Motorno plovilo se uklanja svima iznad sebe.\nTegljač nosi dva jarbolna svjetla u okomici i žuto iznad krmenog. Kad zbog tegla ne može manevrirati, pokazuje crveno, bijelo, crveno (ograničen manevriranjem) i tada mu se uklanjaju ribar, jedrilica i motorno plovilo.\nMotorno plovilo se uklanja jedrilici pod jedrima, osim kad jedrilica pretječe.\nPlovilo ograničeno gazom (tri crvena svjetla ili valjak) ne smiješ ometati.\nKrižanje dvaju motornih plovila: uklanja se plovilo koje drugo ima s desne strane. Protukurs: oba udesno. Pretjecanje: uklanja se plovilo koje pretječe.",
		ref: "Usmeni 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "Koliko blizu se smiješ približiti obali?",
		answer:
			"Ovisi o duljini plovila: kraće od 15 m ne bliže od 50 m, od 15 do 30 m ne bliže od 150 m, 30 m i dulje ne bliže od 300 m.\nGlisiranje samo dalje od 300 m. Uz ogradu uređenog kupališta plovilo kraće od 15 m drži 50 m, a sidriti se ne smije bliže od 150 m od prirodnog kupališta.\nBliže smiješ samo pri uplovljavanju u luku, ulasku na sidrište ili pristajanju, uz usporavanje. Do 300 m od obale najviše 8 čvorova.",
		ref: "Usmeni 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt: "Što znači oznaka sidra kada je sidro nacrtano naopako?",
		answer:
			"Na obali bijela ploča s crnim sidrom okrenutim naopako stoji na svakom kraju podmorske instalacije (kabela ili cjevovoda). Znači: ne sidri se.\nNa karti istu stvar kažu crvena vijugava crta (kabel) i crveno-crna isprekidana crta (cjevovod): iznad njih su zabranjeni sidrenje i koćarenje.\nOstali znakovi sidra na karti: crno uspravno sidro je preporučeno sidrište, crveno prekriženo sidro zabrana sidrenja, crveno sidro u okviru sidrište za brodove s opasnim teretom.",
		ref: "Usmeni 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt:
			"Što signalizira plutača u moru žute ili narančaste boje (ronioca tj. podvodnog ribolovca).",
		answer:
			"Ispod nje je ronilac. Ronilac na površini vuče žuti ili narančasti balon promjera najmanje 30 cm.\nUspori i zaobiđi ga u širokom luku: ronilac je negdje ispod, a ne nužno točno ispod balona.",
		ref: "Usmeni 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Dat će ti oznaku za svjetionik i trebaš mu je tumačiti (koja je boja svjetla, koliko daleko se vidi, te na kojoj je nadmorskoj visini). Tu trebaš objasniti oznake za svjetionike.",
		answer:
			"Redoslijed zapisa je boja, ritam, period (s), visina (m) i domet (M). Boje: B bijelo, C crveno, Z zeleno, Ž žuto.\nRitmovi: F stalno, Fl (Bl) bljesak, Oc (Pk) prekidno, Iso (Izo) svjetlo i tama jednako, LFl (DBl) dugi bljesak od najmanje 2 s, Q (K) brzi i VQ (VK) vrlo brzi bljeskovi.\nPrimjer: B C Bl(4) 10s 21m 15-10M. Svjetlo je bijelo i crveno (u različitim sektorima), bljeska u grupama od četiri, grupa se ponavlja svakih 10 s, svjetlo je 21 m iznad mora, a bijelo se vidi 15 milja, crveno 10 milja.\nPlovi u bijelom sektoru. Ako svjetlo promijeni boju, promijeni kurs i vrati se u bijelo.",
		ref: "Usmeni 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Ruža vjetrova zna često biti.",
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nVjetar se imenuje po smjeru odakle puše.\nBura je hladna i suha s kopna, jugo toplo i vlažno s mora, maestral ljetni vjetar s mora i znak lijepog vremena.\nRuža na karti služi za kurs i azimut: 0° je sjever, 90° istok, 180° jug, 270° zapad, u smjeru kazaljke.",
		ref: "Usmeni 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Bilo je pitanja koja vrsta morskog dna je najpogodnija za sidrenje te koje sidro bi upotrijebili za to?",
		answer:
			"Mulj i pijesak su najbolje dno, jer se sidro lijepo ukopa. Šljunak drži slabije, dobro samo po mirnom vremenu. Kamen je najgore: sidro ne drži ili se zaglavi. Vrstu dna vidiš na karti po slovima M, P, Š, K.\nDanforth je plosnato sidro s dva široka kraka, dobro u pijesku i mulju. Hall ima pomične krake i ide na veće brodove. Mačak ima četiri kraka i ide na male brodice.",
		ref: "Usmeni 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koliko konopa moras imati na brodu?",
		answer:
			"Na svim područjima plovidbe najmanje 3 užeta za vez (svako najmanje 5 m) i uže za tegalj, uz sidro sa sidrenim užetom ili lancem.\nZa vez bokom koriste se pramčani, krmeni i špring.",
		ref: "Usmeni 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Što je nužna oprema na brodu, a što je poželjno još imati?",
		answer:
			"Svugdje: sidro sa sidrenim užetom ili lancem, 3 užeta za vez i uže za tegalj, vodootporna svjetiljka, šibice ili upaljač, posuda za smeće.\nPrsluk za svaku osobu (IV do III). Kutija prve pomoći od IIIc, zvučno sredstvo od IIIb, kolut za spašavanje, GNSS, kompas, dalekozor i ažurirane karte od III. Rakete s padobranom, ručne buktinje i dimni signal u II i I.\nBrodica s ugrađenim motorom ima i posudu za otpadno ulje i upijač. Skuter ima sigurnosnu narukvicu.\nŠto je poželjno povrh obaveznog, naše lekcije ne navode. Točan popis za svoju brodicu provjeri u Pravilniku.",
		ref: "Usmeni 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Koji su radni kanali za radio-telefoniju?",
		answer:
			"Kanali su 1 do 28 i 60 do 88, a kanal 70 je samo DSC.\nKanal 16 (156,8 MHz): pogibelj, sigurnost i pozivanje, obalne postaje ga slušaju neprekidno.\nLučka kapetanija 10, marine 17 (snaga do 1 W), lučke uprave 09, peljari 12.\nRadni kanal dogovoriš pozivom na 16, a poziv na 16 smije trajati najviše jednu minutu.",
		ref: "Usmeni 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "Simuliraj mi pravilno javljanje u slučaju opasnosti...",
		answer:
			"MAYDAY šalješ samo kad su ljudi ili plovilo u neposrednoj životnoj opasnosti, na primjer i kad čovjek padne u more. Kanal 16, snaga 25 W, odluku donosi voditelj.\nRedom: 1. MAYDAY triput. 2. Ovdje i triput ime brodice, pa pozivni znak. 3. MAYDAY i jednom ime i pozivni znak. 4. Pozicija. 5. Vrsta opasnosti. 6. Vrsta pomoći koju trebaš. 7. Broj osoba i ostale važne informacije. 8. Prijem (OVER).\nMožeš ga javiti i telefonom: MRCC Rijeka 195 ili 112. Ako imaš DSC, prvo pritisni crvenu tipku DISTRESS, pa odmah MAYDAY glasom na kanalu 16.\nPrimjer: MAYDAY, MAYDAY, MAYDAY. Ovdje brodica Galeb, Galeb, Galeb, pozivni znak Nove Najn Alfa Biso Tu Okto Eit Una Uan Sete Seven. MAYDAY, brodica Galeb, 9A2817. Pozicija 43 stupnja 20 minuta sjever, 016 stupnjeva 18 minuta istok. Požar u prostoru motora, ne možemo ga ugasiti. Trebamo hitnu pomoć. Na brodici su četiri osobe. Prijem.",
		ref: "Usmeni 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt: "Znaju pitati određivanje kursa s trokutima",
		answer:
			"Kurs je kut između sjevera i pramca, azimut je kut između sjevera i objekta. Oba se broje od 0° do 360° u smjeru kazaljke na satu.\nKurs s karte: jedan trokut položi na crtu kursa od polazne do dolazne točke, drugim ga klizi bez okretanja dok rub ne prođe središtem najbliže ruže, pa na rubu ruže očitaj kut. Da ne pogriješiš za 180°, zamisli pramac u središtu ruže okrenut kamo ploviš.\nPovratni kurs je kurs plus ili minus 180° (45° daje 225°).",
		ref: "Usmeni 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "Izračun udaljenosti na nautičkoj karti",
		answer:
			"Jedan krak šestara stavi na polaznu točku, drugi na dolaznu. Ne mijenjaj razmak i prenesi šestar na skalu širine uz lijevi ili desni rub karte, otprilike u visini rute. Očitaj milje i kabele.\nNikad ne mjeri na skali dužine, jer je minuta dužine kraća od milje.\n1 NM je 1852 m i jednaka je 1 minuti širine, a 1 kabel je desetina milje. Put je brzina puta vrijeme, a čvor je jedna milja na sat.",
		ref: "Usmeni 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Konop za vježbanje čvorova nisam čuo da pitaju. Ikad.",
		answer:
			"To je iskustvo jednog kandidata. Ispitivači ipak mogu tražiti uzao, pa na ispitu ćeš vjerojatno vezati jedan ili dva, najčešće pašnjak.\nPašnjak je čvrsta omča na kraju konopa koja se ne steže, za vez na bitvu i za spašavanje osobe.\nVežeš ga ovako: na stojećem dijelu napravi malu petlju, slobodni kraj provuci kroz petlju odozdo, obiđi njime stojeći dio sa stražnje strane i vrati ga natrag kroz istu petlju pa zategni. Pomoć za pamćenje: zec izađe iz rupe, obiđe drvo i vrati se u rupu.",
		ref: "Usmeni 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "Što je azimut?",
		answer:
			"Azimut je kut između smjera sjevera i smjera prema nekom objektu, na primjer svjetioniku. Broji se od 0° do 360° u smjeru kazaljke na satu.\nKurs je kut između sjevera i pramca brodice.",
		ref: "Usmeni 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "Određivanje azimuta (dovoljno je bilo pokazati princip)",
		answer:
			"Azimut je kut od sjevera do objekta. Na karti ga čitaš istim postupkom kao kurs: dva trokuta prenesi crtu do središta najbliže ruže i očitaj kut na rubu ruže.\nKompasni azimut prvo ispravi za devijaciju i varijaciju, pa tek onda crtaj, i to kao crtu od objekta. Dva istovremena azimuta na dva objekta daju poziciju u sjecištu crta, a najbolje je kad se crte sijeku blizu pravog kuta.",
		ref: "Usmeni 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Situacija je sljedeća: U brod prodire voda. Vani nevrijeme. Što napraviti? (radio, mayday, pozicija, ...)",
		answer:
			"Svi odmah oblače prsluke. Izbacuj vodu pumpom ili kablićem i zatvori rupu (čep, krpa, jastuk), provjeri otvorene ventile.\nPreko VHF-a na kanalu 16 javi MAYDAY s pozicijom, opasnošću, pomoći koju trebaš i brojem osoba. Ako imaš DSC, pritisni DISTRESS. Možeš zvati i MRCC Rijeka 195 ili 112.\nAko brodicu ne možeš spasiti, makni je s plovnog puta i nasukaj na pogodno dno. Napuštanje naređuje voditelj, a uzimaš sve što pluta.",
		ref: "Usmeni 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt:
			"Situacija je sljedeća: Motor se pokvari i ugasi. Što ćeš napraviti?",
		answer:
			"Prvo pazi da te vjetar ili struja ne nose na obalu ili hrid, i ako je dovoljno plitko, usidri se. Zatim mirno traži kvar: provjeri redom gorivo, dovod goriva, ulje, hlađenje, akumulator i je li vijak slobodan.\nAko ne možeš pokrenuti motor, a nema neposredne opasnosti za ljude, javi PAN PAN na kanalu 16: pozicija, kvar i traženu pomoć (na primjer tegalj), broj osoba.",
		ref: "Usmeni 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt: "Pročitaj ime otoka, ali pomoću međunarodne tablice sricanja slova",
		answer:
			"Sričeš po međunarodnoj tablici: A Alfa, B Bravo, C Čarli, D Delta, E Eko, F Fokstrot, G Golf, H Hotel, I Indija, J Džulijet, K Kilo, L Lima, M Majk, N November, O Oskar, P Papa, Q Kvibek, R Romio, S Siera, T Tango, U Juniform, V Viktor, W Viski, X Iksrej, Y Jenki, Z Zulu.\nOtok Vis: Viktor, Indija, Siera.\nČ, Ć, Đ, Š i Ž nema u tablici: sriči osnovno slovo i po potrebi reci da ima kvačicu.",
		ref: "Usmeni 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt: "Sto napraviti s otpadnim uljem iz motora? Gdje ga odložiti?",
		answer:
			"Otpadno ulje i filteri idu u posudu za otpadno ulje na brodici, a predaješ ih na obali. Posuda za otpadno ulje je obavezna kod ugrađenog motora.\nZauljenu vodu iz kaljuže ne pumpaj u more: upij ulje i predaj ga u luci.\nAko ulje iscuri u more: zaustavi izvor, ogradi mrlju, pokupi upijačima i odmah javi lučkoj kapetaniji ili na 195.",
		ref: "Usmeni 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt:
			"Koja je procedura punjenja broda s gorivom? (bitno je da svi putnici moraju napustiti brod, itd.)",
		answer:
			"1. Pristani i čvrsto veži brodicu. 2. Ugasi motor i sve što može iskriti. 3. Iskrcaj putnike, na brodici ostaje samo posada. 4. Zabrani pušenje i otvoreni plamen. 5. Stavi aparat za gašenje u pripravu. 6. Zatvori otvore na palubi. 7. Odvedi statički elektricitet. 8. Toči, a voditelj je cijelo vrijeme uz mjesto točenja. 9. Nakon točenja provjetri prostor motora i spremnika. 10. Tek onda upali motor i ukrcaj putnike.\nProliveno gorivo nikad ne ispiri vodom: pobriši ga suhom krpom ili upijačem.",
		ref: "Usmeni 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: 'Što sve mora imati "brodski cockpit"? Nabrojati sve oko kormila.',
		answer:
			"Dokument ne daje popis, pa ovo je sastavljeno iz lekcija.\nOko kormila: kormilo, ručica mjenjača (prije paljenja u leru), sigurnosna vrpca na vanbrodskom motoru, instrumenti motora i VHF postaja nadohvat ruke s mjesta upravljanja.\nInstrumenti: manometar (tlak ulja), termometar, brojač okretaja, voltmetar, ampermetar i nivokaz goriva.\nUz to magnetski kompas s nemagnetskim kotlom, kardanskim ovjesom, pramčanicom i rasvjetom. Mobitel i željezo drži dalje od kompasa.",
		ref: "Usmeni 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
