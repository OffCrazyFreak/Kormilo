import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Što su pomorske karte i koje vrste postoje?",
		reworded: true,
		answer:
			"Pomorska karta je slika mora odozgo, s obalom, dubinama, opasnostima, svjetlima i oznakama. Kod nas je izdaje Hrvatski hidrografski institut u Splitu, u Merkatorovoj projekciji, pa stalni kurs crtaš kao ravnu crtu.\nPo mjerilu se karte dijele, od najsitnijih prema najkrupnijima, na:\n1. generalne\n2. kursne\n3. obalne\n4. planove luka\nŠto je broj u mjerilu manji, karta pokriva manje područje, ali s više detalja. Postoje i elektroničke karte, koje se prikazuju na zaslonu.",
		ref: "I.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Što radiš na pomorskoj karti?",
		reworded: true,
		answer:
			"Na karti pripremam i pratim plovidbu:\n1. čitam dubine, vrstu dna, svjetla, oznake, opasnosti i zabrane sidrenja\n2. ucrtavam poziciju broda, iz koordinata ili opažanjem objekata na obali\n3. crtam kurs od polazne do dolazne točke i očitavam ga na ruži kompasa pomoću dva trokuta\n4. mjerim udaljenost šestarom i prenosim je na skalu širine\n5. iz udaljenosti i brzine računam vrijeme plovidbe\n6. očitavam i crtam azimute i pramčane kutove te koordinate, prvo širinu (N), pa dužinu (E)\nKartu uz to ispravljam prema Oglasima za pomorce, jer neispravljena karta nije pouzdana.",
		ref: "I.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "Kako određuješ i ucrtavaš točku broda na karti?",
		reworded: true,
		answer:
			"Točku broda određujem na više načina:\n1. Iz dva ili tri istovremena azimuta na objekte ucrtane na karti. Kompasne azimute prvo ispravim za devijaciju i varijaciju. Brod je u sjecištu crta, a kod tri azimuta u malom trokutu.\n2. Radarom, iz azimuta i udaljenosti do jednog objekta.\n3. Pravilom 45° i 90°: objekt opazim pod pramčanim kutom 45°, pa opet kad je po boku (90°). Put prijeđen između ta dva opažanja jednak je udaljenosti objekta po boku.\n4. GPS-om.\n5. Zbrojenom pozicijom, iz kursa, brzine i vremena.\nKad imam koordinate, širinu nađem na bočnoj skali, a dužinu na gornjoj ili donjoj. Točka je ondje gdje se te dvije crte sijeku.",
		ref: "I.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Koje priručnike za navigaciju moraš poznavati?",
		reworded: true,
		answer:
			"Priručnike izdaje Hrvatski hidrografski institut:\n1. Peljar: opisuje luke, uvale, kanale i sidrišta, s uputama za uplovljavanje, vjetrovima, strujama i opskrbom.\n2. Popis svjetala i signala za maglu: za svako svjetlo daje poziciju, visinu, boju, period, domet, sektore i signal za maglu.\n3. Radio-služba: obalne radio postaje, kanali i upute za VHF promet.\n4. Tablice morskih mijena: vrijeme i visina plime i oseke.\n5. Oglasi za pomorce: mjesečni ispravci karata i priručnika.\nKartu za svoje područje biram iz Kataloga pomorskih karata.",
		ref: "I.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Što je kompas i koje vrste postoje?",
		reworded: true,
		answer:
			"Kompas je instrument koji pokazuje smjer, pa po njemu držiš kurs i uzimaš azimute. Razlikujem magnetski i zvrčni (žiro) kompas. Na brodici je magnetski.\nU kotlu od nemagnetskog materijala, u tekućini, pluta ruža s magnetskim štapićima. Kotao visi u kardanskom ovjesu, kurs se čita na pramčanici, a za noć ima rasvjetu.\nMagnetski kompas ima dvije pogreške: varijaciju, od Zemljina magnetizma, i devijaciju, od željeza i elektrike na brodu. Zato uz njega ne ostavljam mobitel, alat ni zvučnike.",
		ref: "I.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt: "Koja elektronska pomagala koristiš na brodici i čemu služe?",
		reworded: true,
		answer:
			"1. Radar: šalje radio valove i hvata odraz. Daje azimut i udaljenost obale i plovila, i u magli i noću.\n2. Dubinomjer: ultrazvučnim impulsom mjeri dubinu ispod sonde.\n3. Brzinomjer: mjeri brzinu kroz vodu.\n4. GPS: iz signala satelita daje poziciju, vrijeme i brzinu preko dna.\n5. Elektronička karta: pokazuje moju poziciju na karti u stvarnom vremenu i mora se ažurirati.\nElektronika može zakazati, zato uvijek imam papirnatu kartu i znam odrediti poziciju bez GPS-a.",
		ref: "I.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt: "Što su plovni putovi i balisaža, i kako radi IALA sustav?",
		reworded: true,
		answer:
			"Plovni putovi su kanali, prolazi i prilazi lukama kojima se plovi. Balisaža je sustav oznaka na njima: plutače, stupovi, svjetla i svjetionici. U Hrvatskoj ih postavlja Plovput, a pravila usklađuje IALA. IALA ima dvije regije koje se razlikuju po bojama lateralnih oznaka: u regiji A (Europa, Jadran) lijevo je crveno, a desno zeleno, u regiji B (Amerike, Japan, Koreja, Filipini) obrnuto.\n1. Lateralne: s mora prema luci lijevo crvena, desno zelena.\n2. Kardinalne (crno-žute): ime N, E, S ili W kaže s koje strane prolaziš.\n3. Usamljena opasnost: crna s crvenim pojasom i dvije crne kugle.\n4. Sigurne vode: crveno-bijele okomite pruge i crvena kugla.\n5. Posebna: žuta, sa žutim X.\n6. Nova opasnost: plavo-žute pruge i žuti križ.",
		correction:
			"Hrvatska je u regiji IALA A: pri uplovljavanju u luku crvena oznaka je s lijeve, a zelena s desne strane.",
		ref: "I.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Kako se dijele mehanički porivni uređaji?",
		reworded: true,
		answer:
			"Motore s unutarnjim izgaranjem na brodici dijelim:\n1. po smještaju na ugrađene (u trupu) i vanbrodske (na krmi)\n2. po gorivu na benzinske (Otto) i dizelske\n3. po načinu rada na dvotaktne i četverotaktne\n4. po broju cilindara na jednocilindrične i višecilindrične\nSnaga se najčešće prenosi vijkom, a skuter ima mlaznu pumpu. Sve češći su i električni motori.",
		ref: "II.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt: "Kako rade Diesel i Otto motor i kako u njima dolazi do paljenja?",
		reworded: true,
		answer:
			"Otto motor: rasplinjač ili ubrizgavanje pripremi smjesu benzina i zraka, klip je sabije, a pali je iskra svjećice blizu gornje mrtve točke.\nDizelski motor usisava samo zrak i toliko ga sabije da se jako zagrije. Visokotlačna pumpa tada kroz rasprskač ubrizga gorivo, koje se samo zapali, pa svjećica ne treba.\nČetverotaktni motor radi u četiri takta: usis, kompresija, ekspanzija i ispuh, za dva okretaja vratila. Dvotaktni sve obavi u jednom okretaju (izmjena medija i kompresija, pa izgaranje i ekspanzija) i umjesto ventila ima kanale. Snagu daje samo ekspanzija.",
		ref: "II.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"Koji su načini upućivanja motora i kako rade podmazivanje i hlađenje?",
		reworded: true,
		answer:
			"Prije paljenja provjerim gorivo i dovod goriva, ulje, hlađenje, akumulator i je li vijak slobodan. Benzinski motor u zatvorenom prostoru palim tek kad prostor provjetrim ventilatorom, jer su benzinske pare teže od zraka i iskra ih može zapaliti.\nUpućivanje: mali vanbrodski motor povlačenjem užeta ili elektropokretačem, mali dizel i ručno uz dekompresor, veći motori elektropokretačem iz akumulatora, a vrlo veliki komprimiranim zrakom. Ručica mjenjača mora biti u leru.\nPodmazivanje: dvotaktni motor dobiva ulje s gorivom kao mješavinu ili ga dozira iz spremnika. Četverotaktni ima ulje u karteru, a pumpa ga tjera kroz kanale.\nHlađenje:\n1. zračno, ventilatorom i rebrima\n2. vodeno izravno, morskom vodom kroz motor\n3. vodeno neizravno, slatkom vodom koju u hladnjaku hladi morska",
		ref: "II.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt: "Kako kontroliraš rad motora i koji instrumenti ti u tome služe?",
		reworded: true,
		answer:
			"Rad motora pratim instrumentima i vlastitim osjetilima.\n1. Manometar: tlak ulja.\n2. Termometar: temperatura rashladne tekućine.\n3. Brojač okretaja: okretaji u minuti.\n4. Voltmetar: napon akumulatora i punjenja.\n5. Ampermetar: struja punjenja ili potrošnje.\n6. Nivokaz: količina goriva.\nSlušam mijenja li se zvuk, gledam dim i kontrolni mlaz, a rukom provjeravam da izlazna voda nije vruća. Ako tlak ulja naglo padne, motor odmah gasim.",
		ref: "II.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Kako prepoznaješ i otklanjaš kvarove na motoru?",
		reworded: true,
		answer:
			"Kvar najavljuju pad tlaka ulja, napona ili okretaja, porast temperature, nestanak mlaza vode, neobičan zvuk, vibracije ili dim.\n1. Benzinski ne pali: provjerim gorivo, dovod, svjećice i sigurnosnu vrpcu.\n2. Dizel ne pali ili se gasi: očistim ili zamijenim filtere i provjerim akumulator.\n3. Pregrijavanje bez mlaza: smanjim gas, ugasim motor i pregledam ventil, usis i impeler.\n4. Pad tlaka ulja: odmah gasim.\n5. Jake vibracije: ugasim motor i pregledam vijak.\nVijak ili motor diram tek kad je ugašen i kad je izvučen ključ ili vrpca.",
		ref: "II.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Što moraš znati o akumulatorima i gorivu, i koje mjere opreza vrijede pri krcanju goriva?",
		reworded: true,
		answer:
			"Akumulator daje istosmjernu struju. Ćelija ima 2 V, pa šest ćelija daje 12 V. Serijski spoj zbraja napon, a paralelni kapacitet. Elektrolit držim oko 1 cm iznad ploča i dolijevam destiliranu vodu. Pri punjenju nastaje eksplozivni plin, zato prostor mora biti prozračen i bez iskri.\nBenzinske pare teže su od zraka i skupljaju se na dnu. Goriva nosim dovoljno, uz rezervu.\nPri točenju: brodicu čvrsto vežem, gasim motor, nitko ne puši, aparat je spreman, otvore zatvaram i odvodim statički elektricitet. Poslije provjetrim, pa tek onda palim motor. Dobra je praksa da putnici pritom siđu. Proliveno gorivo obrišem ili upijem i nikad ga ne ispirem vodom.",
		correction:
			"Iskrcaj putnike prije točenja: to je dobra praksa, a ne propis.",
		ref: "II.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Koje brodske instalacije postoje i čemu služe?",
		reworded: true,
		answer:
			"Brodske instalacije su svi vodovi i cijevi na brodici:\n1. električne instalacije: razvode struju do pokretača, svjetala i uređaja\n2. dovod goriva: od spremnika do motora\n3. uljni vodovi, npr. hidraulika upravljanja\n4. rashladna voda motora\n5. pitka i sanitarna voda\n6. cjevovodi kaljuže i otpadnih (crnih) tankova\nOdržavam ih čistima i ispravnima, a svaku mrlju ulja ili goriva odmah obrišem.",
		ref: "II.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koja sredstva za gašenje požara postoje na brodici?",
		reworded: true,
		answer:
			"Sredstva za gašenje su:\n1. prijenosni aparati i ugrađeni sustavi s prahom, pjenom ili CO2\n2. priručna sredstva: pijesak, deka ili mokra tkanina kojom prekrijem plamen\nZa malu brodicu najčešće je najbolji aparat s prahom. Brodica s nastambom mora imati prijenosni aparat od najmanje 1 kg praha, 3 kg CO2 ili 1,8 l pjene. Mlaz usmjerim u podnožje plamena. Zapaljeno gorivo i električne instalacije pod naponom ne gasim vodom.",
		ref: "II.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Kako sprječavaš izljevanje ulja u more?",
		reworded: true,
		answer:
			"Ulje i gorivo ne smiju u more. Motor, spremnik i cijevi držim nepropusnima i pratim tlak ulja.\n1. Otpadno ulje i filtere spremam u posudu za otpadno ulje i predajem na obali.\n2. Zauljenu vodu iz kaljuže ne pumpam u more, nego ulje upijem i predam u luci.\n3. Zalihe ulja držim tako da ne mogu iscuriti ni kad se ambalaža ošteti.\n4. Pri točenju pazim da se gorivo ne prolije, a proliveno obrišem i nikad ne ispirem.\nAko ipak dođe do izljeva, zaustavim izvor, ogradim mrlju, pokupim je upijačima i odmah javim lučkoj kapetaniji ili na 195.",
		ref: "II.9",
		source: "qa-doc-question",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt: "Kako zbrinjavaš otpadne vode i kućni otpad s brodice?",
		reworded: true,
		answer:
			"Sanitarne otpadne (crne) vode skupljam u tanku i praznim na uređaju u luci ili marini. Ventil otpadnog tanka na moru ne otvaram.\nSmeće, plastiku i staklo skupljam u vreću ili kantu i odlažem na obali.\nPravilnik o brodicama, čamcima i jahtama (NN 13/20) zabranjuje ispuštati ulje, sanitarne vode i smeće na bilo kojoj udaljenosti od obale. MARPOL za Sredozemlje dopušta samo usitnjene ostatke hrane na 12 NM ili dalje.",
		ref: "II.10",
		source: "qa-doc-question",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Koji propisi vrijede o plovidbi i redu u lukama?",
		reworded: true,
		answer:
			"Glavni propisi su Pomorski zakonik, Pravilnik o sigurnosti pomorske plovidbe (NN 52/25 i 40/26), Pravilnik o redu u lukama (NN 72/21) i pravila o izbjegavanju sudara. Red u luci provodi tijelo koje upravlja lukom, a nadzire lučka kapetanija.\nU luci se ne smije kupati ni roniti, ložiti vatru, dirati tuđe vezove ni vezati se za objekte sigurnosti plovidbe.\nOd obale se s plovilom kraćim od 15 m drži najmanje 50 m, od 15 m do manje od 30 m 150 m, a s 30 m i duljim 300 m.\nUz obalu do 300 m plovi se najviše 8 čvorova, a glisira samo dalje od 300 m. Brodica koja ulazi u luku ne smije ometati onu koja izlazi, ali plovilo do 20 m unutar 1 NM od ulaza sklanja se većem.",
		correction:
			"Plovila kraća od 15 m plove najmanje 50 m od obale, od 15 m do manje od 30 m 150 m, 30 m i dulja 300 m, a glisirati se smije samo dalje od 300 m. Zabrane u luci danas propisuje NN 72/21 (čl. 45. i 49): kupanje, plivanje i ronjenje, vatra, diranje tuđih vezova, a glisiranje i radio promet nisu na tom popisu.",
		ref: "III.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt: "Što propisuje Pravilnik o brodicama i jahtama?",
		reworded: true,
		answer:
			"Danas su pravila za brodice u dva propisa.\nStari Pravilnik o brodicama i jahtama (NN 27/05 i izmjene) još uređuje posadu: kategorije A, B i C, uvjete i programe ispita.\nTehnička pravila prešla su u Pravilnik o brodicama, čamcima i jahtama (NN 13/20 i 52/20):\n1. gradnju i tehničke zahtjeve\n2. područja plovidbe\n3. upis brodica\n4. preglede\n5. obaveznu opremu\n6. sprječavanje onečišćenja",
		correction:
			"Od 01.02.2020. tehnička pravila za brodice su u Pravilniku o brodicama, čamcima i jahtama (NN 13/20). Stari Pravilnik o brodicama i jahtama vrijedi još samo za posadu i ispite (kategorije A, B i C).",
		ref: "III.1.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Koje isprave moraš imati na brodici i što sadrži dozvola za plovidbu?",
		reworded: true,
		answer:
			"Na brodici u plovidbi moraju biti upisni list brodice i uvjerenje o osposobljenosti voditelja. Uz VHF postaju treba i dozvola za radijsku postaju, a brodica s motorom jačim od 15 kW mora imati valjanu policu obveznog osiguranja od odgovornosti.\nU upisnom listu, među ostalim, piše:\n1. oznaka i ime brodice\n2. vlasnik i namjena\n3. duljina, motor i snaga\n4. najveći broj osoba\n5. područje plovidbe i ograničenja\n6. do kada vrijedi pregled",
		correction:
			"Isprava se danas zove upisni list brodice, a ne dozvola za plovidbu. Redovni pregled je svake 2 godine za gospodarske i javne brodice, a svakih 5 godina za osobne brodice dulje od 7 m ili jače od 15 kW, ako imaju barem jedno od ovoga: zahod, zatvorenu kuhinju s ugrađenim plinskim uređajem, izvedbu za boravak više dana na moru, motor ugrađen u potpalublje ili ugrađeni spremnik benzina.",
		ref: "III.1.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Kakvu osposobljenost mora imati posada brodice?",
		reworded: true,
		answer:
			"Brodicom smije upravljati osoba s uvjerenjem o osposobljenosti.\nA, od 15 godina: brodica za osobne potrebe do 7 m i 15 kW, u područjima IIIa do IV.\nB, od 16 godina: brodica za osobne potrebe u područjima III i IV te jahta do 18 m za osobne potrebe ili iznajmljena bez posade. Brodicom s motorom jačim od 15 kW smije se upravljati tek s 18 godina.\nC, od 18 godina, uz liječničku potvrdu i obaveznu izobrazbu: plovidba dalje od 12 NM i dio gospodarskih brodica.\nBrodicom na vesla za osobne potrebe smije upravljati svatko stariji od 12 godina. Skuter smije samo u području IIIc.",
		correction:
			"Danas kategorija A pokriva brodice za osobne potrebe do 7 m i 15 kW (ne 6 m i 8 kW), u područjima IIIa, IIIb, IIIc i IV.",
		ref: "III.1.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Što je u nadležnosti lučkih kapetanija u odnosu na brodicu i posadu?",
		reworded: true,
		answer:
			"Lučka kapetanija i njezine ispostave za brodicu i posadu:\n1. upisuju brodicu i izdaju upisni list\n2. obavljaju osnovne, redovne i izvanredne preglede\n3. kod kapetanije se polaže ispit i preuzima uvjerenje za voditelja\n4. ovjeravaju radio dnevnik\n5. primaju prijave nesreća i nezgoda\n6. nadziru na moru brodicu, opremu, isprave i posadu\nInspektor može odrediti rok za uklanjanje nedostataka, zabraniti plovidbu i oduzeti upisni list, a voditelja pod utjecajem alkohola udaljiti od upravljanja.",
		ref: "III.1.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Koje su kategorije plovidbe?",
		reworded: true,
		answer:
			"Područja plovidbe određuju koliko daleko smiješ, mjereno od najbliže obale kopna ili otoka:\nI: sva mora\nII: do 20 NM\nIII: do 12 NM\nIIIa: do 6 NM\nIIIb: do 3 NM\nIIIc: do 1 NM\nIV: luke, zaljevi, ušća rijeka i rijeke dokle su plovne s mora\nPodručje brodice piše u upisnom listu. Od toga se razlikuju projektne kategorije A, B, C i D, koje opisuju gradnju plovila.",
		correction:
			"Područja II i III danas su određena udaljenošću: II do 20 NM, a III do 12 NM od najbliže obale kopna ili otoka (NN 13/20, čl. 37). Isprava se zove upisni list brodice.",
		ref: "III.1.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Koje vrste i tipove brodica i jahti razlikuješ?",
		reworded: true,
		answer:
			"Po namjeni: brodice za osobne, gospodarske i javne potrebe. Po pogonu: na vesla, jedra i motor. Po obliku trupa: deplasmanske, gliserske i katamarani.\nPoznati tipovi su pasara, gajeta, guc, leut i batana, a tu su i gliseri, skuteri, gumenjaci i jedrilice.\nNajčešći su materijali stakloplastika i drvo, a ima i gume, aluminija i čelika.\nBrodica je dulja od 2,5 m (ili ima motor jači od 5 kW), duga najviše 15 m i prevozi najviše 12 putnika. Jahta je dulja od 15 m, služi sportu i razonodi i uz posadu prima najviše 12 putnika.",
		ref: "III.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Po čemu se razlikuju tradicijske brodice kao što su gajeta i leut?",
		reworded: true,
		answer:
			"Razlikuju se najviše po obliku pramca, krme i dna.\n1. Gajeta: šiljast pramac i šiljasta krma, široka i stabilna, ribarska brodica.\n2. Guc: sličan gajeti, ali uži.\n3. Leut: šiljast pramac i krma, a na pramcu istaknut kljun (rilo).\n4. Pasara: šiljast pramac i ravno odsječena krma (zrcalo).\n5. Batana: ravno dno i ravna krma.",
		ref: "III.2.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koju opremu moraš imati na brodici?",
		reworded: true,
		answer:
			"Oprema ovisi o namjeni i području plovidbe. Za osobnu brodicu:\nSvugdje: sidro s užetom ili lancem i rezervno uže, bitve, 3 užeta za vez, uže za tegalj, svjetiljka, šibice ili upaljač, kablić s ispolcem, posuda za smeće, navigacijska svjetla noću i prsluk za svaku osobu.\nOd IIIc: kutija prve pomoći.\nOd IIIb: rezervno sidro i zvučno sredstvo.\nOd IIIa: kormilarenje u nuždi (jedrilica ili jedan ugrađeni motor).\nOd III: kolut, GNSS, osvijetljeni kompas, dalekozor, karte i pribor, Peljar i popis svjetala.\nU II i I: splav ili pomoćna brodica, VHF DSC, rakete, buktinje i dimni signal, a samo u I i EPIRB.\nRadarski reflektor treba brodici čija je najveća brzina veća od 20 čvorova u područjima od IIIc do I. Za sigurnost ga nosi kad ploviš noću ili u smanjenoj vidljivosti, u svakom području. Aparat za gašenje ovisi o nastambi i motoru, a posuda za otpadno ulje treba uz ugrađeni motor.",
		correction:
			"Prema tablici opreme u Pravilniku (NN 13/20) kutija prve pomoći treba od područja IIIc do III, a sredstvo za zvučno oglašavanje od IIIb dalje.",
		ref: "III.2.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Što je stabilnost brodice?",
		reworded: true,
		answer:
			"Stabilnost je sposobnost brodice da se sama vrati u uspravan položaj kad je nagne val, vjetar ili nagli zaokret.\nNajviše joj štete ljudi okupljeni na jednoj strani i teret koji klizi. Zato teže stvari stavljam nisko i u sredinu, teret raspoređujem ravnomjerno i učvršćujem, ljude rasporedim tako da brodica bude ravna i ne krcam više nego što dopušta upisni list.",
		ref: "III.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Što moraš znati o konopima, sidrima i uzlovima, i što je uzao?",
		reworded: true,
		answer:
			"Konopi služe za vez, sidrenje, tegalj i spašavanje. Danas su uglavnom od umjetnih vlakana. Čuvam ih od sunca i oštrih rubova, ispiram, sušim i mijenjam kad puknu niti.\nSidro se mora dobro ukopati, držati i lako izvući. Poznati tipovi su Danforth, Hall i mačak, a najmanju masu propisuje Pravilnik prema duljini trupa.\nUzao je način vezanja konopa koji drži pod opterećenjem, a lako se odveže.\n1. Pašnjak: omča koja se ne steže.\n2. Muški: spaja jednake konope.\n3. Zastavni: spaja konope različite debljine.\n4. Vrzni: brzi vez na stup.\n5. Osmica: zadebljanje na kraju.\n6. Sidreni: konop na sidro.",
		ref: "III.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Što moraš znati iz meteorologije?",
		reworded: true,
		answer:
			"Vrijeme opisuju temperatura, tlak, vlažnost, vidljivost, oblaci, oborine, vjetar i stanje mora. Mjerim ih termometrom, barometrom (hPa), higrometrom i anemometrom.\nVjetar puše iz višeg tlaka u niži. Anticiklona znači visok tlak i uglavnom lijepo vrijeme, ciklona nizak tlak, oblake i vjetar. Nagli pad tlaka najavljuje nevrijeme.\nMoram poznavati jadranske vjetrove, osobito buru, jugo i neveru, znakove po kojima dolaze, Beaufortovu ljestvicu, maglu, plimu i struje te gdje dobivam prognozu. Prije isplovljenja uvijek je provjerim.",
		correction:
			"Kad se zrak hladi, relativna vlažnost raste (zato nastaju rosa i magla), a ne pada.",
		ref: "III.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "Što moraš znati o vjetrovima, morskim strujama i valovima?",
		reworded: true,
		answer:
			"Vjetar se zove po smjeru odakle puše: N tramontana, NE bura, E levanat, SE jugo, S oštro, SW lebić, W ponente, NW maestral. Bura je hladna, suha i na udare, najopasnija. Jugo je toplo i vlažno, jača postupno. Maestral je ljetni dnevni vjetar, a nevera kratka jaka oluja. Snaga se izražava u čvorovima ili po Beaufortovoj ljestvici od 0 do 12.\nJadranska struja ulazi uz našu obalu prema sjeverozapadu i vraća se uz talijansku. Obično je slaba, jača u tjesnacima.\nVal ima visinu, dužinu i period. Živo more diže vjetar koji puše, a mrtvo more su dugi valovi bez vjetra.",
		ref: "III.5.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Što su plima i oseka?",
		reworded: true,
		answer:
			"Plima je periodično dizanje, a oseka spuštanje razine mora. Uzrokuje ih privlačenje Mjeseca i Sunca, s tim da Mjesec djeluje jače.\nNa Jadranu su male i mješovite: najčešće dvije plime i dvije oseke na dan, a katkad samo jedna. Razlika razina je oko 20 do 30 cm na jugu i 30 do 50 cm na sjeveru, najviše oko metra.\nNa razinu utječu i tlak i vjetar: uz jugo i nizak tlak more je više, uz buru i visok tlak niže. Vrijeme i visinu mijena nalazim u Tablicama morskih mijena.",
		ref: "III.5.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt: "Koja izvješća i upozorenja o vremenu postoje i gdje ih čuješ?",
		reworded: true,
		answer:
			"Pomorsku prognozu s upozorenjima na jak vjetar i nevrijeme izrađuje DHMZ, Pomorski meteorološki centar u Splitu.\nPrije isplovljenja čitam je na oglasnoj ploči lučke kapetanije ili na meteo.hr.\nNa moru je četiri puta dnevno, na hrvatskom i engleskom, emitiraju Rijeka radio, Split radio i Dubrovnik radio na svojim VHF kanalima, u objavljenim terminima po UTC.\nZa srednji Jadran snimljeno se izvješće neprekidno ponavlja na kanalu 67, na hrvatskom, engleskom, njemačkom i talijanskom.\nPlovila o opasnosti, na primjer o nevremenu jačem od prognoze, upozoravaju porukom SECURITE.",
		correction:
			"Danas obalne postaje emitiraju prognozu (u UTC): Rijeka radio 05:30, 12:30, 19:30 i 00:30, Split radio 05:45, 12:45, 19:45 i 00:45, Dubrovnik radio 06:20, 13:20, 20:20 i 01:20. Split radio emitira na kanalima 07, 21, 23, 28, 81 i 84.",
		ref: "III.5.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Koja su pravila o izbjegavanju sudara na moru?",
		reworded: true,
		answer:
			"Svako plovilo mora stalno osmatrati, voziti sigurnom brzinom i procjenjivati rizik sudara. Rizik postoji kad se smjer prema drugom plovilu ne mijenja, a udaljenost pada. Manevar mora biti pravodoban i jasan.\n1. Protukurs: oba motorna skreću udesno.\n2. Križanje motornih plovila: uklanja se ono koje drugo ima s desne strane.\n3. Pretjecanje: uklanja se ono koje pretječe.\n4. Jedrilice: uklanja se ona s vjetrom slijeva, a na istom boku ona u privjetrini.\n5. Motorno se uklanja jedrilici, ribaru koji lovi te nesposobnom ili ograničenom u manevru.\nU uskom kanalu drži se desnog ruba. U magli nitko nema prednost: usporiš i daješ signale.",
		correction:
			"Danas vrijedi: nema propisanog najmanjeg broja stupnjeva. Promjena kursa mora biti dovoljno velika i na vrijeme, da je drugo plovilo jasno primijeti.",
		ref: "IV.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Koja svjetla i dnevne znakove nose plovila?",
		reworded: true,
		answer:
			"Svjetla gore od zalaska do izlaska sunca i u slaboj vidljivosti: jarbolno bijelo (225°), bočna (po 112,5°) zeleno desno i crveno lijevo, krmeno bijelo (135°).\nMotorno: bočna, krmeno i jarbolno, a od 50 m dva jarbolna. Ispod 12 m smije bočna i bijelo kružno.\nJedrilica: bočna i krmeno, bez jarbolnog.\nKružna svjetla i danju crni znakovi:\n1. usidreno: bijelo (od 50 m dva); kugla\n2. nesposobno: dva crvena; dvije kugle\n3. nasukano: sidrena i dva crvena; tri kugle\n4. ograničeno manevriranjem: crveno-bijelo-crveno; kugla, dvostruki stožac, kugla\n5. ograničeno gazom: tri crvena; valjak\n6. koćar zeleno-bijelo, drugi ribar crveno-bijelo; dva stošca vrhovima zajedno\n7. peljar: bijelo-crveno; zastava H\nTegljač ima dva jarbolna (tri za tegalj dulji od 200 m) i žuto iznad krmenog. Jedrilica na motor danju ističe stožac vrhom dolje.\nNa nasukanom plovilu kraćem od 12 m dva dodatna crvena svjetla i tri kugle nisu obvezni.",
		correction:
			"Jedrenjak bilo koje duljine ima bočna i krmeno svjetlo (ispod 20 m smiju biti spojena u jedan fenjer na vrhu jarbola). Po želji smije na vrhu jarbola nositi dva kružna svjetla, gore crveno i dolje zeleno, ali ne uz spojeni fenjer (COLREG pravilo 25).",
		ref: "IV.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Kako manevriraš brodicom pri plovidbi, pristajanju, sidrenju i vezivanju?",
		reworded: true,
		answer:
			"Plovidba: pazim na vjetar, struju i valove. Pri vožnji krmom kormilo slabo djeluje, a desnokretni vijak zanosi krmu ulijevo. Val primam u pramac pod malim kutom.\nPristajanje: unaprijed objesim bokobrane i pripremim konope. Prilazim polako, po mogućnosti pramcem u vjetar ili struju.\nVezivanje: bokom s pramčanim, krmenim i špringom, ili u četverovez, krmom na obalu i pramcem na sidro ili mooring.\nSidrenje: provjerim dubinu, dno i zabrane, priđem uz vjetar, sidro spustim, popustim lanac i zavozim krmom da se ukopa. Po lijepom vremenu dajem 3 do 4 puta okomitu udaljenost od dna do pramčanog valjka, a kad puše, i više. Zatim po obali provjeravam drži li.",
		correction:
			"Za sidrenje po lijepom vremenu uzmi 3 do 4 puta okomitu udaljenost od dna do pramčanog valjka, a kad puše, daj i više.",
		ref: "IV.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Kako surađuješ sa službom za traganje i spašavanje (MRCC) u opasnosti i pri onečišćenju?",
		reworded: true,
		answer:
			"Traganje i spašavanje na moru vodi MRCC Rijeka, a pomažu lučke kapetanije i ispostave.\nU opasnosti ga zovem na 195 ili 112, ili javljam MAYDAY na VHF kanalu 16, s DSC uređajem prvo tipkom DISTRESS. Kažem tko sam, točnu poziciju, što se događa, kakvu pomoć trebam i koliko nas je. Zatim ostajem na vezi i slijedim upute.\nAko čujem tuđi poziv u pogibelji, pomažem koliko mogu bez ugrožavanja svojih ljudi i javljam središtu.\nOnečišćenje prijavljujem što prije, s točnom pozicijom, lučkoj kapetaniji ili na 195, i čekam upute.",
		correction:
			"MRCC Rijeku zoveš na 195, uz 112 i VHF kanal 16 (stariji broj 9155 više ne vrijedi).",
		ref: "IV.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Koje signale opasnosti poznaješ?",
		reworded: true,
		answer:
			"Radio i elektronika: MAYDAY glasom (kanal 16), DSC uzbuna, EPIRB i radarski odzivnik (SART).\nVizualni: crvena raketa s padobranom ili ručna buktinja, rakete s crvenim zvijezdama, narančasti dim, vatra na brodici, polagano dizanje i spuštanje raširenih ruku, zastave N i C te četverokutna zastava s kuglom ili sličnim predmetom iznad ili ispod nje.\nZvučni: neprekidno trubljenje i pucnji u razmacima od oko minute.\nSOS (tri kratka, tri duga, tri kratka) svjetlom ili zvukom.\nZa prepoznavanje iz zraka služe narančasto platno s crnim kvadratom i krugom te boja u moru. Ove signale dajem samo u stvarnoj pogibelji.",
		correction:
			"Prekrižena vesla nisu na međunarodnom popisu signala pogibelji (COLREG, Dodatak IV), pa su izostavljena iz odgovora.",
		ref: "IV.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Kako preživljavaš na moru?",
		reworded: true,
		answer:
			"U moru moram plutati i čuvati toplinu.\n1. Odmah obučem i napuhnem prsluk.\n2. U hladnoj vodi dišem polako i ne paničarim.\n3. Ne skidam odjeću i pokrivam glavu ako mogu.\n4. Ne plivam bez cilja, jer trošim snagu i hladim se.\n5. Ostajem uz brodicu ako pluta i hvatam se za ono što pluta.\n6. Privučem koljena prsima i prekrižim ruke, a u skupini se zbijemo.\nPothlađivanje počinje drhtanjem, pa dolaze smetenost i pospanost, zato pomoć treba pozvati što prije.",
		ref: "IV.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koja sredstva za spašavanje moraju postojati na brodici?",
		reworded: true,
		answer:
			"Sredstva za spašavanje ovise o namjeni i području plovidbe. Na osobnoj brodici:\n1. prsluk za svaku osobu, odobren i prave veličine, i za djecu\n2. kolut za spašavanje od područja III dalje\n3. splav za spašavanje ili pomoćna brodica u područjima II i I\nU II i I prsluk ima zviždaljku i svjetlo koje se samo upali, a isto vrijedi za brodice brže od 20 čvorova koje plove noću.\nOsobna su sredstva prsluk, kolut, odijelo i termozaštita, a zajednička čamac i splav.",
		correction:
			"Prema tablici opreme zviždaljka i samoupaljivo svjetlo na prsluku obavezni su u područjima II i I i na brodicama bržim od 20 čvorova koje plove noću.",
		ref: "IV.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koji su izvori ozljeda na brodici i što koristiš za prvu pomoć?",
		reworded: true,
		answer:
			"Izvori ozljeda:\n1. toplinski: vruća ispušna grana, požar, sunce\n2. mehanički: pad na mokroj palubi, udarac o opremu, prsti u konopu, vijak\n3. kemijski: kiselina iz akumulatora, ispušni plinovi, gorivo\nZa prvu pomoć imam kutiju prve pomoći (u I i II ormarić), na suhom i poznatom mjestu, s valjanim rokovima. Opekline dugo hladim vodom i pokrivam čistom gazom, kiselinu ispirem s puno vode, a pothlađenu osobu umatam u deke ili termo foliju. Kad treba, zovem 112 ili 195 ili se javljam na kanalu 16, a za liječnički savjet PAN PAN MEDICO.",
		ref: "IV.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Što je GMDSS i kako radi?",
		reworded: true,
		answer:
			"GMDSS je svjetski pomorski sustav za pogibelj i sigurnost, u punoj primjeni od 1999. Povezuje zemaljske i satelitske veze, tako da poziv u pogibelji uvijek nekamo stigne.\nDSC šalje digitalnu poruku na VHF kanalu 70, s MMSI brojem i pozicijom. Nakon DISTRESS tipke slijedi MAYDAY glasom na kanalu 16. EPIRB javlja pogibelj preko satelita, a SART se vidi na radaru spasioca.\nPodručja:\nA1: domet VHF obalne postaje s DSC-om\nA2: izvan A1, domet MF obalne postaje\nA3: izvan A1 i A2, u dometu satelitske službe koju brod ima\nA4: sve izvan A1, A2 i A3\nHrvatsko more je A1.",
		correction:
			"Danas vrijedi: A3 je područje izvan A1 i A2 u dometu priznate satelitske službe koju brod ima (Inmarsat otprilike od 70° sjeverno do 70° južno), a A4 je sve izvan A1, A2 i A3 (polarna područja iznad 70° N i S). Brod s priznatom satelitskom službom koja pokriva polarno područje (npr. Iridium) tamo je u A3.",
		ref: "D.1",
		source: "qa-doc-question",
	},
];

export default studyCards;
