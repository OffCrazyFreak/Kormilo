import type { IStudyCard } from "@/content/types";

// Page 6 of the owner's Q&A doc: the list of exam topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt: "A kat - 7m 15Kw; B kat 30 BT2.",
		answer:
			"Kategorija A (od 15 godina): brodica za osobne potrebe duga do 7 m s motorom do 15 kW, u područjima IIIa, IIIb, IIIc i IV, dakle najviše 6 NM od obale.\nKategorija B (od 16 godina): područja III i IV, dakle do 12 NM od obale, i jahta do 18 m za osobne potrebe. B pokriva sve što smije A.\nBrodicom s motorom jačim od 15 kW smiješ upravljati tek s 18 godina.",
		correction:
			'Dokument piše "B kat 30 BT". Današnji propis tu granicu zamjenjuje duljinom jahte do 18 m.',
		ref: "Teme 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt: "Granice plovidbe , I, II, III, IIIa, IIIb, IIIc3.",
		answer:
			"I: sva mora. II: do 20 NM od najbliže obale. III: do 12 NM. IIIa: do 6 NM. IIIb: do 3 NM. IIIc: do 1 NM. IV: luke, zaljevi, ušća rijeka i rijeke dokle su plovne s mora.\nUdaljenost se mjeri od najbliže obale kopna ili otoka. 1 NM je 1852 m.",
		correction:
			'Dokument u trećem dijelu opisuje područje II kao "Jadransko more" i III kao unutarnje i teritorijalne vode. Danas se područja dijele po udaljenosti od obale (NN 13/20, čl. 37).',
		ref: "Teme 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Čvorovi : Pašnjak, muški, zastavni, osmica, vrzni.",
		answer:
			"Pašnjak: čvrsta omča na kraju konopa koja se ne steže, za vez na bitvu i spašavanje osobe.\nMuški uzao: spaja dva konopa iste debljine.\nZastavni uzao: spaja dva konopa različite debljine.\nOsmica: zadebljanje na kraju da konop ne isklizne kroz koloturnik ili rupu.\nVrzni uzao: brzi vez za stup, ogradu ili bitvu, i za vješanje bokobrana. Za duži vez osiguraj ga još jednim polu-uzlom.\nNa ispitu ćeš najčešće vezati pašnjak.",
		ref: "Teme 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Rad na karti: Pozicija oba načina, kurs, azimuti, udaljenost, čitanje svijetionika, oznake na kartama, sektori svijetionika, podvodni kabeli, konture obale, sidrišta, marine, pilotske stanice itd..",
		answer:
			"Pozicija: prvo širina (N), pa dužina (E), na primjer 43° 25,6' N, 16° 38,7' E. Ucrtaš je iz dva istovremena azimuta (sjecište crta) ili iz azimuta i udaljenosti na jedan objekt (radar).\nKurs je kut između sjevera i pramca, azimut je kut između sjevera i objekta. Oba se broje od 0° do 360° u smjeru kazaljke na satu.\nKurs s karte: jedan trokut položi na crtu kursa od polazne do dolazne točke, drugim ga klizi bez okretanja dok rub ne prođe središtem najbliže ruže, pa na rubu ruže očitaj kut. Da ne pogriješiš za 180°, zamisli pramac u središtu ruže okrenut kamo ploviš.\nPovratni kurs je kurs plus ili minus 180° (45° daje 225°).\nJedan krak šestara stavi na polaznu točku, drugi na dolaznu. Ne mijenjaj razmak i prenesi šestar na skalu širine uz lijevi ili desni rub karte, otprilike u visini rute. Očitaj milje i kabele.\nNikad ne mjeri na skali dužine, jer je minuta dužine kraća od milje.\n1 NM je 1852 m i jednaka je 1 minuti širine, a 1 kabel je desetina milje. Put je brzina puta vrijeme, a čvor je jedna milja na sat.\nSvjetionik: zapis ima boju, ritam, period, visinu i domet, a plovi se u bijelom sektoru.\nZnakovi: crvena vijugava crta je kabel, crveno-crna isprekidana cjevovod (iznad njih je zabranjeno sidrenje), crno sidro je sidrište. Dno označavaju slova M (mulj), P (pijesak), Š (šljunak), K (kamen), Šk (školjke), Hr (hrid).\nSektor svjetla u kojem se svjetlo ne vidi označen je s Pot (zatamnjenje), a crveni sektori pokrivaju plićine i hridi. Konture obale, marine i pilotske stanice naše lekcije ne opisuju posebno, pa njihove znakove pogledaj u legendi karte.",
		ref: "Teme 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt: "El. Uređaji, GPS, radar...",
		answer:
			"Radar mjeri azimut i udaljenost objekta i radi u magli i po mraku.\nDubinomjer radi na jeku ultrazvučnog impulsa koji se odbija od dna.\nBrzinomjer mjeri brzinu kroz vodu, a GPS brzinu preko dna.\nGPS (GNSS) daje poziciju izravno, ali zbrojenu poziciju moraš znati izračunati kad GPS zakaže: kurs, brzina i vrijeme od zadnje sigurne točke.\nElektroničke karte (ENC) ažuriraju se kao i papirnate.",
		ref: "Teme 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"IALA A sustav, lateralne i kardinalne oznake + usamljena opasnost, oznaka sigurn ih voda iposebne oznake.",
		answer:
			"IALA regija A (Jadran): crveno je lijevo, zeleno desno, gledano s mora prema luci.\nLateralne: lijevo crveno, valjak, crveno svjetlo. Desno zeleno, stožac vrhom gore, zeleno svjetlo.\nKardinalne: crno-žute s dva crna stošca. N vrhovi gore, S dolje, E baza uz bazu, W vrh uz vrh. Prolaziš sa strane po kojoj se oznaka zove. Svjetlo je bijelo i brzo bljeska, a broj bljeskova prati sat: E 3, S 6 i dugi, W 9, N neprekidno.\nUsamljena opasnost: crno-crvena, dvije crne kugle, bijelo svjetlo Fl(2).\nSigurne vode: crveno-bijele okomite pruge, crvena kugla.\nPosebne oznake: žute, žuti X, žuto svjetlo.\nNova opasnost: plavo-žute pruge, žuti križ.",
		ref: "Teme 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Svijetla na brodicama, dobro naučiti, prvo da li se krede, onda kako ju vidimo te nakon toga koje je to plovilo",
		answer:
			"Čitaj svjetla ovim redom: 1. Kreće li se plovilo? Usidreno ima samo bijelo kružno svjetlo (od 50 m dva). 2. Kako ga vidiš: koja svjetla i iz kojeg smjera. 3. Što je to plovilo.\nJarbolno svjetlo je bijelo i svijetli 225°, krmeno je bijelo 135°, a bočna svijetle po 112,5°: desno zeleno, lijevo crveno.\nSprijeda vidiš jarbolno, crveno i zeleno. S desnog boka jarbolno i zeleno, s lijevog jarbolno i crveno, straga samo krmeno.\nVidiš oba bočna svjetla zajedno: plovilo ide ravno prema tebi. Vidiš samo bijelo krmeno: gledaš ga straga.\nMotorno plovilo kraće od 12 m nosi bočna i bijelo kružno, 12 do 50 m jarbolno, bočna i krmeno, a od 50 m i više dva jarbolna (stražnje više).\nJedrilica na jedra nosi bočna i krmeno, bez jarbolnog. Ispod 20 m smije trobojnu svjetiljku na vrhu jarbola.\nŽuto svjetlo iznad krmenog znači da plovilo nešto tegli.\nKružna svjetla jedno iznad drugog, odozgo prema dolje: dva crvena nesposoban za manevar, crveno-bijelo-crveno ograničen manevriranjem, tri crvena ograničen gazom, zeleno-bijelo koćar, crveno-bijelo ribar, bijelo-crveno peljar. Usidreno plovilo ima bijelo kružno svjetlo naprijed, a od 50 m još jedno straga, niže.\nTegljač nosi dva jarbolna svjetla u okomici (tri ako je teglj dulji od 200 m), bočna, krmeno i žuto svjetlo iznad krmenog.",
		ref: "Teme 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Dnevne oznake, prva druga i predzadnja.",
		answer:
			"Svi dnevni znakovi su crni.\nKugle broje nevolju: jedna kugla je sidro, dvije kugle u okomici znače nesposoban za manevar, tri kugle nasukan.\nKugla, dvostruki stožac spojen bazama, kugla: ograničene sposobnosti manevriranja. Valjak: ograničen gazom.\nDva stošca spojena vrhovima: ribolov. Stožac vrhom prema dolje: jedrilica na motor.",
		ref: "Teme 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Zvučni signali + signal za smanjenu vidljivost",
		answer:
			"Kratki signal traje oko 1 s, dugi 4 do 6 s.\nKad se plovila vide: 1 kratki znači mijenjam kurs udesno, 2 kratka ulijevo, 3 kratka vozim krmom, 5 ili više kratkih ne razumijem tvoju namjeru, oprez. Jedan dugi javlja da dolaziš iza zavoja ili rta.\nSmanjena vidljivost, signal se ponavlja najmanje svake 2 minute: motorno plovilo u vožnji 1 dugi, motorno koje stoji 2 duga, jedrilica, ribar, tegljač, nesposoban ili ograničen manevriranjem ili gazom dugi i 2 kratka.\nUsidreno plovilo zvoni oko 5 s najmanje jednom u minuti. Nasukano daje 3 udarca zvona, zvonjavu i opet 3 udarca.",
		ref: "Teme 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Izbjegavanje sudara, kada se zna da će se desiti sudar, izbjegavanje po različitim kategorijama plovila + jedrilice.",
		answer:
			"Protukurs: oba motorna plovila skreću udesno.\nKrižanje kurseva dvaju motornih plovila: uklanja se plovilo koje drugo ima s desne strane. Skreće udesno i prolazi iza krme drugog. Plovilo s prednošću zadržava kurs i brzinu.\nPretjecanje: pretječeš kad prilaziš više od 22,5° iza poprečnice, i tada se uvijek ti uklanjaš.\nRedoslijed prednosti: nesposoban i ograničen manevriranjem, ribar, jedrilica pod jedrima, motorno plovilo. Motorno se uklanja svima iznad sebe.\nJedrilice: ako primaju vjetar u različite bokove, uklanja se ona kojoj vjetar puše slijeva. Ako u isti bok, uklanja se ona u privjetrini.\nAko se plovilo koje se mora ukloniti ne uklanja, plovilo s prednošću daje pet kratkih signala. Ako i tada ništa, smije manevrirati samo, a kad sudar ne može izbjeći samo ono drugo, mora. Tada ne skreće ulijevo prema plovilu koje mu je s lijeve strane.",
		ref: "Teme 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Kako dozvati u pomod, SAR službe",
		answer:
			"Vizualno: crvena raketa s padobranom ili buktinja, narančasti dim, polagano dižeš i spuštaš raširene ruke, SOS svjetlom ili zvukom, neprekidno trubljenje, pucnji svake minute.\nRadio: MAYDAY triput na kanalu 16, a s DSC uređajem prvo tipka DISTRESS.\nTelefon: MRCC Rijeka 195, uz to 112 i VHF kanal 16.\nMRCC Rijeka vodi traganje i spašavanje na moru. Pod-središnjice su lučke kapetanije u Puli, Rijeci, Senju, Zadru, Šibeniku, Splitu, Pločama i Dubrovniku. Opasnost i onečišćenje javi s točnom pozicijom i čekaj upute.",
		correction:
			"Dokument navodi telefon 9155. To je stari broj, danas MRCC Rijeku zoveš na 195.",
		ref: "Teme 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Oprema za spašavanje",
		answer:
			"Osobna sredstva: prsluk za spašavanje, kolut, odijelo, termozaštita. Zajednička: čamac i splav za spašavanje.\nPrsluk mora biti odobrenog tipa i prave veličine, za svaku osobu na brodici. U područjima II i I ima i zviždaljku i svjetlo.\nKolut za spašavanje treba od područja III dalje.",
		ref: "Teme 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Požar, ulazak vode, nasukavanje, MOB.",
		answer:
			"Požar: gasi odmah prijenosnim aparatom, ugasi motor i zatvori gorivo i plin, okreni brodicu da vjetar odnosi plamen i dim od ljudi, mlaz usmjeri u podnožje plamena. Gorivo i struju ne gasi vodom. Ako ne uspiješ: prsluci, signal pogibelji, napuštanje po naredbi voditelja.\nProdor vode: izbacuj vodu pumpom ili kablićem i zatvori rupu (čep, krpa, jastuk). Ako brodicu ne možeš spasiti, makni je s plovnog puta i nasukaj na pogodno dno, pazeći prvo na ljude.\nNasukavanje: ne vozi odmah punim gasom krmom. Prvo provjeri dno, štetu i prodire li voda.\nČovjek u moru (MOB): kormilo odmah na stranu pada i dozovi ostale, baci kolut, jedna osoba stalno pokazuje gdje je unesrećeni, označi poziciju, smanji brzinu i vrati se u krugu. Priđi polako pramcem u vjetar i val, a prije izvlačenja motor u ler ili ugasi. Ako ga izgubiš iz vida, MAYDAY na kanalu 16 ili 195.",
		ref: "Teme 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"Meteorologija, vjetar, ciklona, anticiklona, ku muloninbus, bura, jugo tramuntana, lebid, maestral, burin, nevere, magla, prognoza, plima i oseka.",
		answer:
			"N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral.\nVjetar se imenuje po smjeru odakle puše.\nBura (NE): hladna i suha, puše s kopna naglo i na udare (refule), najopasniji je vjetar na Jadranu. Najavljuje je bijela kapa oblaka na primorskim planinama, suh i proziran zrak i tlak koji raste. Čim vidiš znakove, odmah u najbliži zaklon.\nJugo (SE): topao i vlažan, puše s mora ujednačeno, jača postupno i diže velike duge valove, uz oblake i kišu. Najavljuju ga tlak koji pada, sumaglica na jugoistoku i sve više oblaka.\nMaestral (NW): ugodan ljetni vjetar, počinje prije podne, najjači je rano poslijepodne i slabi prema zalasku sunca. Redoviti maestral znači stabilno lijepo vrijeme. Noću ga zamijeni slabi burin s kopna.\nNevera je kratka i jaka ljetna oluja sa zapada uz grmljavinu. Donosi je kumulonimbus. Čim vidiš visoke tamne oblake na zapadu, u najbližu luku ili uvalu. Lebić (SW) čini nemirnima luke otvorene prema jugozapadu.\nAnticiklona je visok tlak i lijepo vrijeme. Ciklona je nizak tlak i ružno vrijeme, a vjetar kruži suprotno od kazaljke. Nagli pad tlaka znači nevrijeme.\nMagla je kad je vidljivost ispod 1 km, sumaglica 1 do 10 km.\nPlima i oseka nastaju od privlačenja Mjeseca i Sunca, a na Jadranu je razlika do otprilike 1 m.\nPrognoza: DHMZ i PMC Split. Prije isplovljenja pitaj lučku kapetaniju ili meteo.hr, a na moru slušaj Rijeka, Split i Dubrovnik radio na VHF-u. Termini su u UTC.",
		ref: "Teme 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt: "Propisi, odredbe u lukama!!! Pravni režim slika!!",
		answer:
			'Red u luci provodi tijelo koje upravlja lukom (lučka uprava, koncesionar), a nadzor ima lučka kapetanija.\nU luci je zabranjeno kupanje bez odobrenja kapetanije, glisiranje, ložiti vatru, vezati se za plovidbene oznake i držati vijak u pogonu kad ne manevriraš.\nGorivo se toči tek kad su se putnici iskrcali, a putnici se ukrcavaju tek kad je gorivo natočeno.\nPlovila do 20 m sklanjaju se većima u luci i unutar 1 NM od ulaza u luku.\nDo 300 m od obale i u uskim kanalima najviše 8 čvorova (NN 52/25).\nNaše lekcije ne govore o "pravnom režimu" (slika u dokumentu), pa to provjeri u Pomorskom zakoniku.',
		ref: "Teme 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt: "Pravila za plovidbu, 50m, 300m, plivač, ronioc, skuter.",
		answer:
			"Najmanja udaljenost od obale: plovilo kraće od 15 m 50 m, od 15 do 30 m 150 m, 30 m i dulje 300 m. Bliže smiješ samo pri uplovljavanju u luku, ulasku na sidrište ili pristajanju, i tada moraš usporiti toliko da možeš brzo skrenuti ili stati.\nGlisiranje samo dalje od 300 m od obale. Do 300 m od obale najviše 8 čvorova.\nPlivači i kupalište: ne sidri bliže od 150 m od obale prirodnog kupališta, a od ograde uređenog kupališta plovilo kraće od 15 m drži 50 m. U luci i kanalima kupanje je zabranjeno bez odobrenja kapetanije.\nRonilac na površini vuče žuti ili narančasti balon od najmanje 30 cm. Uspori i zaobiđi ga u širokom luku, jer je ronilac negdje ispod.\nSkuter smije samo u području IIIc, a svi na njemu nose prsluk i kacigu, uz sigurnosnu narukvicu.",
		ref: "Teme 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"Nacionalne zastave, upis plovila, registracija, pregledi, oznake i imena, oprema!!!",
		answer:
			"Upis je obavezan za brodicu dulju od 2,5 m ili s motorom jačim od 5 kW. Kapetanija izdaje upisni list, a on i uvjerenje voditelja uvijek moraju biti na brodici.\nOznaka: ST 123456 za osobnu brodicu, 123456 ST za gospodarsku, RH 123456 ST za javnu. Motor jači od 15 kW traži policu obveznog osiguranja.\nPregledi: osnovni prije upisa ili nakon obnove, redovni (gospodarske i javne svake 2 godine; osobne dulje od 7 m ili jače od 15 kW svakih 5 godina, ako imaju zahod, zatvorenu kuhinju s plinom, ležajeve za više dana, motor u potpalublju ili ugrađeni spremnik benzina), izvanredni nakon nesreće ili preinake. Brodice starije od 20 godina idu na redovni pregled na suhom.\nOprema ovisi o namjeni i području plovidbe: sidro s užetom, 3 užeta za vez, uže za tegalj, svjetiljka, prsluk za svaku osobu.\nZastave naše lekcije ne obrađuju, pa to provjeri u Pravilniku o brodicama, čamcima i jahtama.",
		ref: "Teme 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Različiti tipovi brodice (pročitati), stabilnost, gaz, manevriranje, sidrenje (dužina konopa,težina sidra), plovidba u nevremenu",
		answer:
			"Tipovi: pasara ima zrcalo na krmi, gajeta je široka sa šiljastim pramcem i krmom, guc je uža gajeta, leut ima istaknut kljun na pramcu, batana ima ravno dno i ravnu krmu.\nDimenzije su duljina, širina, visina i gaz. Stabilna je brodica koja se sama vraća u ravan položaj. Teret drži dolje, ravnomjerno i učvršćen.\nManevriranje: desnokretni vijak pri vožnji krmom zanosi krmu ulijevo, pa je lakše pristati lijevim bokom. Vožnjom krmom kormilo gotovo ne djeluje. Prilazi polako, pramcem u vjetar ili struju, a za vez bokom koristi pramčani, krmeni i špring.\nSidrenje: lanac ili konop 3 do 4 puta dubina po lijepom vremenu, više kad puše. Najbolje dno su mulj i pijesak. Težinu sidra naše lekcije ne navode, pa je provjeri u uputi proizvođača.\nNevrijeme: prsluci na sve, učvrsti teret, zatvori otvore, smanji brzinu. Primaj val u pramac pod malim kutom (do 30°) i izbjegavaj val u bok. Na znakove bure odmah u zaklon.",
		ref: "Teme 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"Motoristika, pročitati + brodska instalacija + akumulatori novih generacija, zaštita mora onečišenja (unutar 12 NM ništa u more)",
		answer:
			"Motori: ugrađeni ili vanbrodski, benzinski (Otto) ili dizelski, dvotaktni ili četverotaktni.\nAkumulator daje istosmjernu struju. Ćelija ima 2 V, šest ćelija daju 12 V. Serijski spoj zbraja napon, paralelni kapacitet. Elektrolit stoji oko 1 cm iznad ploča i dolijeva se destilirana voda. Punjenje stvara eksplozivni plin, pa prozračuj i bez iskri. Osim olovnih postoje čelični te suhi zatvoreni i gel akumulatori.\nBrodske instalacije su svi cijevni i električni vodovi: električni vodovi, dovod goriva, uljni vodovi, rashladna voda motora, pitka i sanitarna voda te cjevovodi otpadnih tankova i kaljuže. Pod u prostoru motora treba biti od protukliznog lima, a svaku mrlju ulja ili goriva odmah obriši.\nZaštita mora: ulje, gorivo i smeće ne idu u more (MARPOL). Posuda za otpadno ulje je obavezna, otpadne vode idu u tank i prazne se u luci.",
		correction:
			'Dokument piše "unutar 12 NM ništa u more". Za brodice vrijedi strože: Pravilnik (NN 13/20) zabranjuje ispuštanje ulja, sanitarnih otpadnih voda i smeća na bilo kojoj udaljenosti. MARPOL dopušta samo usitnjeni otpad od hrane na 12 NM ili dalje.',
		ref: "Teme 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"VHF + DSC, identifikacija, snaga odašiljanja (25, 5, 1 W), rad na 16 ili 70 kanalu, područje A1, radijski spektar 156 - 174 MHz, pravila komuniciranja, tablica radnih kanala, simplex duplex,fonetska abeceda, sastavni dijelovi stanice, kategorije poziva (routine call, MAYDAY, PANPAN, SECURITE, MAYDAY RELAY) Kada koristimo koji poziv ??",
		answer:
			"Stanica ima primopredajnik, mikrotelefon, antenu i napajanje (istosmjerno). Snaga je najviše 25 W, a uređaj mora moći prijeći na 1 W. Ručni uređaji imaju 1 do 5 W.\nSpektar je 156 do 174 MHz, kanali 1 do 28 i 60 do 88. Kanal 16 je za pogibelj, sigurnost i pozivanje, a kanal 70 je samo za DSC i nije za govor. Hrvatska je GMDSS područje A1. DSC poziv nosi MMSI od devet znamenki, prve tri su država (238 za Hrvatsku). Pozivni znak brodice je 9A i četiri znamenke, na primjer 9A2817.\nPoziv na 16 traje najviše jednu minutu, pa prelazite na radni kanal. Na jednom kanalu (simpleks) ne govori se istodobno, a riječ predaješ s Prijem (OVER). Duplex naše lekcije ne obrađuju.\nKoji poziv: MAYDAY kad su ljudi ili plovilo u neposrednoj životnoj opasnosti. PAN PAN kad je problem ozbiljan, ali bez neposredne opasnosti za život (kvar motora, ozljeda). SECURITE kad upozoravaš na opasnost za plovidbu. MAYDAY RELAY kad javljaš tuđu pogibelj. Rutinski poziv za sve ostalo.\nSlova sričeš po međunarodnoj tablici (Alfa, Bravo, Čarli...).",
		ref: "Teme 21",
		source: "qa-doc-question",
	},
];

export default studyCards;
