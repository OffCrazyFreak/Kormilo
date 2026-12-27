import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kaj so pomorske karte in katere vrste poznamo?",
		reworded: true,
		answer:
			"Pomorska karta prikazuje morje od zgoraj, z obalo, globinami, nevarnostmi, lučmi in oznakami. Na Hrvaškem jo izdaja Hrvatski hidrografski institut v Splitu v Mercatorjevi projekciji, zato stalen kurz narišeš kot ravno črto.\nPo merilu delimo karte od najmanjšega do največjega merila na:\n1. generalne karte\n2. kurzne karte\n3. obalne karte\n4. načrte pristanišč\nManjše ko je število v merilu, manjše območje zajema karta in več podrobnosti ima. Obstajajo tudi elektronske karte, ki se prikažejo na zaslonu.",
		ref: "I.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kaj počneš na pomorski karti?",
		reworded: true,
		answer:
			"Na karti pripravim in spremljam plovbo:\n1. Berem globine, vrste dna, luči, oznake, nevarnosti in prepovedi sidranja.\n2. Vrišem položaj plovila po koordinatah ali z opazovanjem objektov na obali.\n3. Narišem kurz od začetne do ciljne točke in ga odčitam na kompasni roži z dvema trikotnikoma.\n4. Izmerim razdaljo s šestilom in jo prenesem na skalo širine.\n5. Iz razdalje in hitrosti izračunam čas plovbe.\n6. Odčitam in narišem azimute, premčne kote ter koordinate, najprej širino (N), nato dolžino (E).\nKarto tudi popravljam po Oglasih za pomorce, ker nepopravljena karta ni zanesljiva.",
		ref: "I.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "Kako določiš in vrišeš položaj plovila na karto?",
		reworded: true,
		answer:
			"Položaj plovila določim na več načinov:\n1. Z dvema ali tremi sočasnimi azimuti do objektov na karti. Kompasne azimute najprej popravim za deviacijo in variacijo. Plovilo je v presečišču črt, pri treh azimutih pa v majhnem trikotniku.\n2. Z radarjem, iz azimuta in razdalje do enega objekta.\n3. Po pravilu 45° in 90°: objekt opazujem pod premčnim kotom 45° in ponovno, ko je ob boku (90°). Pot med opazovanjema je enaka razdalji do objekta ob boku.\n4. Z GPS-om.\n5. S seštetim položajem iz kurza, hitrosti in časa.\nČe imam koordinate, najdem širino na stranski skali in dolžino na zgornji ali spodnji. Položaj je tam, kjer se črti sekata.",
		ref: "I.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Katere priročnike za navigacijo moraš poznati?",
		reworded: true,
		answer:
			"Priročnike izdaja Hrvatski hidrografski institut:\n1. Peljar: opisuje pristanišča, zalive, kanale in sidrišča, z navodili za vplutje ter podatki o vetrovih, tokovih in oskrbi.\n2. Popis svjetala i signala za maglu: za vsako luč navaja položaj, višino, barvo, periodo, domet, sektorje in signal za meglo.\n3. Radio-služba: obalne radijske postaje, kanali in navodila za promet VHF.\n4. Tablice morskih mijena: čas in višina plime in oseke.\n5. Oglasi za pomorce: mesečni popravki kart in priročnikov.\nKarto za svoje območje izberem iz Kataloga pomorskih karata.",
		ref: "I.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Kaj je kompas in katere vrste poznamo?",
		reworded: true,
		answer:
			"Kompas je naprava, ki kaže smer, zato z njim držiš kurz in meriš azimute. Ločimo magnetni in žiroskopski kompas. Na čolnu je magnetni.\nV nemagnetnem ohišju plava v tekočini kompasna roža z magnetnimi paličicami. Ohišje visi v kardanskem vpetju, kurz bereš na premčni črti, ponoči pa uporabljaš osvetlitev.\nMagnetni kompas ima dve napaki: variacijo zaradi Zemljinega magnetizma in deviacijo zaradi železa in elektrike na plovilu. Zato ob njem ne puščam telefona, orodja ali zvočnikov.",
		ref: "I.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Katere elektronske pripomočke uporabljaš na čolnu in čemu so namenjeni?",
		reworded: true,
		answer:
			"1. Radar: pošilja radijske valove in sprejema odboj. Poda azimut in razdaljo do obale in plovil, tudi v megli in ponoči.\n2. Globinomer: z ultrazvočnim impulzom meri globino pod sondo.\n3. Merilnik hitrosti: meri hitrost skozi vodo.\n4. GPS: iz satelitskih signalov poda položaj, čas in hitrost čez dno.\n5. Elektronska karta: kaže moj položaj na karti v realnem času in jo je treba posodabljati.\nElektronika lahko odpove, zato imam vedno papirnato karto in znam določiti položaj brez GPS-a.",
		ref: "I.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt: "Kaj so plovne poti in balisaža ter kako deluje sistem IALA?",
		reworded: true,
		answer:
			"Plovne poti so kanali, prehodi in pristopi do pristanišč, po katerih poteka plovba. Balisaža je sistem oznak na njih: boje, stebri, luči in svetilniki. Na Hrvaškem jih postavlja Plovput, pravila pa usklajuje IALA. IALA ima dve regiji, ki se razlikujeta po barvah lateralnih oznak. V regiji A (Evropa, Jadran) je levo rdeča in desno zelena, v regiji B (Ameriki, Japonska, Koreja, Filipini) pa obratno.\n1. Lateralne: z morja proti pristanišču levo rdeča in desno zelena.\n2. Kardinalne (črno-rumene): ime N, E, S ali W pove, po kateri strani pluješ mimo.\n3. Osamljena nevarnost: črna z rdečim pasom in dvema črnima kroglama.\n4. Varne vode: rdeče-bele navpične proge in rdeča krogla.\n5. Posebna oznaka: rumena, z rumenim X.\n6. Nova nevarnost: modro-rumene proge in rumeni križ.",
		correction:
			"Hrvaška je v regiji IALA A. Pri vplutju v pristanišče je rdeča oznaka na levi, zelena na desni.",
		ref: "I.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Kako delimo mehanske pogonske naprave?",
		reworded: true,
		answer:
			"Motorje z notranjim zgorevanjem na čolnu delimo:\n1. po namestitvi na vgrajene (v trupu) in izvenkrmne (na krmi)\n2. po gorivu na bencinske (Otto) in dizelske\n3. po delovanju na dvotaktne in štiritaktne\n4. po številu valjev na enovaljne in večvaljne\nMoč se najpogosteje prenaša s propelerjem, vodni skuter pa ima vodno reaktivno črpalko. Vse pogostejši so tudi električni motorji.",
		ref: "II.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"Kako delujeta dizelski in Ottov motor in kako pri njiju pride do vžiga?",
		reworded: true,
		answer:
			"Ottov motor: uplinjač ali vbrizg pripravi mešanico bencina in zraka, bat jo stisne, vžge pa jo iskra vžigalne svečke blizu zgornje mrtve točke.\nDizelski motor vsesa samo zrak in ga toliko stisne, da se močno segreje. Visokotlačna črpalka nato skozi šobo vbrizga gorivo, ki se vžge samo, zato ne potrebuje vžigalne svečke.\nŠtiritaktni motor deluje v štirih taktih (sesanje, stiskanje, raztezanje in izpuh) v dveh vrtljajih gredi. Dvotaktni vse opravi v enem vrtljaju (izmenjava plinov in stiskanje, nato zgorevanje in raztezanje) in ima namesto ventilov kanale. Moč daje samo raztezanje.",
		ref: "II.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt: "Kako zaženeš motor in kako delujeta mazanje in hlajenje?",
		reworded: true,
		answer:
			"Pred zagonom preverim gorivo in dovod goriva, olje, hlajenje, akumulator in ali je propeler prost. Bencinski motor v zaprtem prostoru zaženem šele, ko prostor prezračim z ventilatorjem, ker so bencinski hlapi težji od zraka in jih lahko vžge iskra.\nZagon: majhen izvenkrmni motor zaženem s potegom vrvi ali električnim zaganjalnikom, majhen dizelski tudi ročno z dekompresorjem, večje motorje z električnim zaganjalnikom na akumulator, zelo velike pa s stisnjenim zrakom. Prestavna ročica mora biti v prostem teku.\nMazanje: dvotaktni motor dobiva olje v mešanici z gorivom ali pa ga dozira iz posode. Štiritaktni ima olje v karterju, črpalka pa ga potiska skozi kanale.\nHlajenje:\n1. zračno, z ventilatorjem in rebri\n2. neposredno vodno, z morsko vodo skozi motor\n3. posredno vodno, s sladko vodo, ki jo v hladilniku hladi morska voda",
		ref: "II.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"Kako spremljaš delovanje motorja in katere instrumente uporabljaš?",
		reworded: true,
		answer:
			"Delovanje motorja spremljam z instrumenti in čutili.\n1. Manometer: tlak olja.\n2. Termometer: temperatura hladilne tekočine.\n3. Merilnik vrtljajev: vrtljaji na minuto.\n4. Voltmeter: napetost akumulatorja in polnjenja.\n5. Ampermeter: tok polnjenja ali porabe.\n6. Merilnik ravni: količina goriva.\nPoslušam, ali se zvok spreminja, opazujem dim in kontrolni curek ter z roko preverim, da izstopna voda ni vroča. Če tlak olja nenadoma pade, motor takoj ugasnem.",
		ref: "II.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Kako prepoznaš in odpraviš okvare motorja?",
		reworded: true,
		answer:
			"Okvaro lahko napove padec tlaka olja, napetosti ali vrtljajev, dvig temperature, izginotje vodnega curka, nenavaden zvok, tresljaji ali dim.\n1. Bencinski motor ne vžge: preverim gorivo, dovod, svečke in varnostno vrvico.\n2. Dizelski motor ne vžge ali se ugaša: očistim ali zamenjam filtre in preverim akumulator.\n3. Pregrevanje brez curka: zmanjšam plin, ugasnem motor ter pregledam ventil, zajem vode in rotor črpalke.\n4. Padec tlaka olja: motor takoj ugasnem.\n5. Močni tresljaji: ugasnem motor in pregledam propeler.\nPropelerja ali motorja se dotaknem šele, ko je motor ugasnjen in je izvlečen ključ ali varnostna vrvica.",
		ref: "II.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Kaj moraš vedeti o akumulatorjih in gorivu ter kateri previdnostni ukrepi veljajo pri točenju goriva?",
		reworded: true,
		answer:
			"Akumulator daje enosmerni tok. Ena celica ima 2 V, šest celic pa 12 V. Zaporedna vezava sešteva napetost, vzporedna kapaciteto. Elektrolit ohranjam približno 1 cm nad ploščami in dolivam destilirano vodo. Med polnjenjem nastaja eksploziven plin, zato mora biti prostor prezračen in brez isker.\nBencinski hlapi so težji od zraka in se nabirajo na dnu. Vzamem dovolj goriva in še rezervo.\nPri točenju čoln trdno privežem, ugasnem motor, nihče ne kadi, gasilnik je pripravljen, zaprem odprtine in odvedem statično elektriko. Po točenju prezračim prostor in šele nato zaženem motor. Dobra praksa je, da se potniki medtem izkrcajo. Razlito gorivo obrišem ali vpijem in ga nikoli ne spiram z vodo.",
		correction:
			"Pred točenjem naj se potniki izkrcajo. To je dobra praksa brez zakonske obveznosti.",
		ref: "II.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Katere napeljave so na čolnu in čemu so namenjene?",
		reworded: true,
		answer:
			"Napeljave vključujejo vse vode in cevi na čolnu:\n1. električna napeljava: dovaja tok do zaganjalnika, luči in naprav\n2. dovod goriva: od rezervoarja do motorja\n3. oljni vodi, npr. hidravlika krmiljenja\n4. hladilna voda motorja\n5. pitna in sanitarna voda\n6. cevi kaluže in rezervoarjev za odpadne (črne) vode\nOhranjam jih čiste in brezhibne. Madež olja ali goriva takoj obrišem.",
		ref: "II.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Katera sredstva za gašenje požara so na čolnu?",
		reworded: true,
		answer:
			"Sredstva za gašenje so:\n1. prenosni gasilniki in vgrajeni sistemi s prahom, peno ali CO2\n2. priročna sredstva: pesek, odeja ali mokra tkanina, s katero pokrijem plamen\nZa majhen čoln je najpogosteje najboljši gasilnik na prah. Čoln s kabino mora imeti prenosni gasilnik z najmanj 1 kg prahu, 3 kg CO2 ali 1,8 l pene. Curek usmerim v vznožje plamena. Gorečega goriva in električnih napeljav pod napetostjo ne gasim z vodo.",
		ref: "II.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Kako preprečuješ izlitje olja v morje?",
		reworded: true,
		answer:
			"Olje in gorivo ne smeta v morje. Skrbim za tesnjenje motorja, rezervoarja in cevi ter spremljam tlak olja.\n1. Odpadno olje in filtre shranim v posodo za odpadno olje in oddam na obali.\n2. Oljnate vode iz kaluže ne črpam v morje. Olje vpijem in oddam v pristanišču.\n3. Zaloge olja shranim tako, da se ne morejo izliti niti ob poškodbi embalaže.\n4. Pri točenju pazim na razlitje. Razlito gorivo obrišem in nikoli ne spiram.\nČe pride do izlitja, ustavim vir, omejim madež, ga poberem z vpojnimi sredstvi in takoj obvestim pristaniško kapitanijo ali pokličem 195.",
		ref: "II.9",
		source: "qa-doc-question",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt: "Kako ravnaš z odpadnimi vodami in gospodinjskimi odpadki s čolna?",
		reworded: true,
		answer:
			"Sanitarno odpadno (črno) vodo zbiram v rezervoarju in ga izpraznim na napravi v pristanišču ali marini. Na morju ne odpiram ventila odpadnega rezervoarja.\nSmeti, plastiko in steklo zbiram v vreči ali posodi ter jih oddam na obali.\nPravilnik o brodicama, čamcima i jahtama (NN 13/20) prepoveduje izpuščanje olja, sanitarne vode in smeti na kateri koli oddaljenosti od obale. MARPOL v Sredozemlju dovoljuje samo zdrobljene ostanke hrane na razdalji 12 NM ali več.",
		ref: "II.10",
		source: "qa-doc-question",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Kateri predpisi veljajo za plovbo in red v pristaniščih?",
		reworded: true,
		answer:
			"Glavni predpisi so Pomorski zakonik, Pravilnik o sigurnosti pomorske plovidbe (NN 52/25 in 40/26), Pravilnik o redu u lukama (NN 72/21) ter pravila o izogibanju trčenjem. Za red v pristanišču skrbi upravljavec, nadzoruje ga pristaniška kapitanija.\nV pristanišču se ne smeš kopati ali potapljati, kuriti ognja, posegati v tuje priveze ali se privezati na objekte za varnost plovbe.\nS plovilom, krajšim od 15 m, pluj vsaj 50 m od obale, z dolžino od 15 m do manj kot 30 m 150 m, z dolžino 30 m ali več pa 300 m.\nDo 300 m od obale pluj z največ 8 vozli. Glisiranje je dovoljeno samo več kot 300 m od obale. Čoln, ki vpluje v pristanišče, ne sme ovirati tistega, ki izpluje. Plovilo do 20 m se mora v območju do 1 NM od vhoda umakniti večjemu.",
		correction:
			"Plovila, krajša od 15 m, plujejo najmanj 50 m od obale, od 15 m do manj kot 30 m 150 m, dolga 30 m ali več pa 300 m. Glisiranje je dovoljeno samo več kot 300 m od obale. Prepovedi v pristanišču danes določa NN 72/21 (45. in 49. člen): kopanje, plavanje in potapljanje, ogenj ter poseganje v tuje priveze. Glisiranja in radijskega prometa na tem seznamu ni.",
		ref: "III.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt: "Kaj določa Pravilnik o brodicama i jahtama?",
		reworded: true,
		answer:
			"Za čolne danes veljata dva predpisa.\nStari Pravilnik o brodicama i jahtama (NN 27/05 in spremembe) še ureja posadko: kategorije A, B in C ter pogoje in programe izpitov.\nTehnična pravila so bila prenesena v Pravilnik o brodicama, čamcima i jahtama (NN 13/20 in 52/20):\n1. gradnja in tehnične zahteve\n2. območja plovbe\n3. vpis čolnov\n4. pregledi\n5. obvezna oprema\n6. preprečevanje onesnaževanja",
		correction:
			"Od 1. 2. 2020 so tehnična pravila za čolne v predpisu Pravilnik o brodicama, čamcima i jahtama (NN 13/20). Stari Pravilnik o brodicama i jahtama še velja samo za posadko in izpite (kategorije A, B in C).",
		ref: "III.1.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Katere listine moraš imeti na čolnu in kaj vsebuje dovoljenje za plovbo?",
		reworded: true,
		answer:
			"Med plovbo morata biti na čolnu vpisni list in potrdilo o usposobljenosti voditelja. Za postajo VHF potrebuješ dovoljenje za radijsko postajo. Za motor, močnejši od 15 kW, potrebuješ veljavno polico obveznega zavarovanja odgovornosti.\nV vpisnem listu so med drugim:\n1. oznaka in ime čolna\n2. lastnik in namen\n3. dolžina, motor in moč\n4. največje število oseb\n5. območje plovbe in omejitve\n6. veljavnost pregleda",
		correction:
			"Listina se danes imenuje vpisni list čolna. Redni pregled je vsaki 2 leti za gospodarske in javne čolne ter vsakih 5 let za osebne čolne nad 7 m ali nad 15 kW, če imajo vsaj eno od naslednjega: stranišče, zaprto kuhinjo z vgrajeno plinsko napravo, izvedbo za večdnevno bivanje na morju, motor v podpalubju ali vgrajen rezervoar za bencin.",
		ref: "III.1.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Kakšno usposobljenost mora imeti posadka čolna?",
		reworded: true,
		answer:
			"Čoln sme upravljati oseba s potrdilom o usposobljenosti.\nA, od 15 let: čoln za osebno uporabo do 7 m in 15 kW na območjih od IIIa do IV.\nB, od 16 let: čoln za osebno uporabo na območjih III in IV ter jahta do 18 m za osebno uporabo ali najem brez posadke. Čoln z motorjem, močnejšim od 15 kW, lahko upravljaš šele pri 18 letih.\nC, od 18 let, z zdravniškim potrdilom in obveznim usposabljanjem: plovba dlje od 12 NM in del gospodarskih čolnov.\nČoln na vesla za osebno uporabo sme upravljati vsak, ki je starejši od 12 let. Vodni skuter je dovoljen samo na območju IIIc.",
		correction:
			"Kategorija A danes zajema čolne za osebno uporabo do 7 m in 15 kW (prejšnji meji sta bili 6 m in 8 kW), na območjih IIIa, IIIb, IIIc in IV.",
		ref: "III.1.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Kakšne pristojnosti imajo pristaniške kapitanije pri čolnih in posadki?",
		reworded: true,
		answer:
			"Pristaniška kapitanija in njene izpostave:\n1. vpišejo čoln in izdajo vpisni list\n2. opravljajo osnovne, redne in izredne preglede\n3. organizirajo izpite in izdajajo potrdila za voditelja\n4. overjajo radijski dnevnik\n5. sprejemajo prijave nesreč in nezgod\n6. na morju nadzorujejo čoln, opremo, listine in posadko\nInšpektor lahko določi rok za odpravo pomanjkljivosti, prepove plovbo in odvzame vpisni list. Voditelju pod vplivom alkohola lahko prepreči upravljanje.",
		ref: "III.1.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Katera območja plovbe poznamo?",
		reworded: true,
		answer:
			"Območja plovbe določajo, kako daleč lahko pluješ od najbližje obale kopnega ali otoka:\nI: vsa morja\nII: do 20 NM\nIII: do 12 NM\nIIIa: do 6 NM\nIIIb: do 3 NM\nIIIc: do 1 NM\nIV: pristanišča, zalivi, rečna ustja in reke, dokler so plovne z morja\nObmočje čolna je zapisano v vpisnem listu. Projektne kategorije A, B, C in D opisujejo gradnjo plovila.",
		correction:
			"Območji II in III sta danes določeni z razdaljo: II do 20 NM in III do 12 NM od najbližje obale kopnega ali otoka (NN 13/20, 37. člen). Listina se imenuje vpisni list čolna.",
		ref: "III.1.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Katere vrste in tipe čolnov in jaht ločimo?",
		reworded: true,
		answer:
			"Po namenu ločimo čolne za osebno, gospodarsko in javno uporabo. Po pogonu ločimo čolne na vesla, jadra in motor. Po obliki trupa ločimo izpodrivna plovila, gliserje in katamarane.\nZnani tipi so pasara, gajeta, guc, leut in batana, poleg njih pa gliserji, vodni skuterji, napihljivi čolni in jadrnice.\nNajpogostejša materiala sta stekloplastika in les. Uporabljajo se tudi guma, aluminij in jeklo.\nČoln je daljši od 2,5 m (ali ima motor, močnejši od 5 kW), dolg največ 15 m in prevaža največ 12 potnikov. Jahta je daljša od 15 m, namenjena športu in razvedrilu ter poleg posadke sprejme največ 12 potnikov.",
		ref: "III.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Po čem se razlikujejo tradicionalni čolni, kot sta gajeta in leut?",
		reworded: true,
		answer:
			"Razlikujejo se predvsem po obliki premca, krme in dna.\n1. Gajeta: koničasta premec in krma, širok in stabilen ribiški čoln.\n2. Guc: podoben gajeti, vendar ožji.\n3. Leut: koničasta premec in krma ter poudarjen kljun na premcu.\n4. Pasara: koničast premec in ravno odrezana krma (krmno zrcalo).\n5. Batana: ravno dno in ravna krma.",
		ref: "III.2.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Katero opremo moraš imeti na čolnu?",
		reworded: true,
		answer:
			"Oprema je odvisna od namena in območja plovbe. Za osebni čoln velja:\nPovsod: sidro z vrvjo ali verigo in rezervna vrv, bitve, 3 privezne vrvi, vlečna vrv, svetilka, vžigalice ali vžigalnik, vedro z zajemalko, posoda za smeti, navigacijske luči ponoči in rešilni jopič za vsako osebo.\nOd IIIc: komplet prve pomoči.\nOd IIIb: rezervno sidro in zvočna naprava.\nOd IIIa: krmiljenje v sili (jadrnica ali en vgrajen motor).\nOd III: rešilni obroč, GNSS, osvetljen kompas, daljnogled, karte in pribor, Peljar in popis luči.\nV II in I: splav ali pomožni čoln, VHF DSC, rakete, bakle in dimni signal, v I pa še EPIRB.\nČoln z največjo hitrostjo nad 20 vozlov potrebuje radarski reflektor na območjih od IIIc do I. Zaradi varnosti ga imej na čolnu na vsakem območju, kadar pluješ ponoči ali ob zmanjšani vidljivosti. Gasilnik je odvisen od kabine in motorja, posodo za odpadno olje pa potrebuješ pri vgrajenem motorju.",
		correction:
			"Po tabeli opreme v pravilniku (NN 13/20) je komplet prve pomoči potreben od območja IIIc do III, naprava za zvočne signale pa od IIIb naprej.",
		ref: "III.2.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Kaj je stabilnost čolna?",
		reworded: true,
		answer:
			"Stabilnost je sposobnost čolna, da se sam vrne v pokončen položaj, ko ga nagnejo val, veter ali nenaden zavoj.\nNajbolj jo ogrožajo ljudje, zbrani na eni strani, in tovor, ki drsi. Težje stvari zato postavim nizko in na sredino, tovor enakomerno razporedim in pritrdim, ljudi razporedim tako, da je čoln raven, in ostanem v mejah, ki jih dovoljuje vpisni list.",
		ref: "III.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Kaj moraš vedeti o vrveh, sidrih in vozlih ter kaj je vozel?",
		reworded: true,
		answer:
			"Vrvi so namenjene privezu, sidranju, vleki in reševanju. Danes so večinoma iz umetnih vlaken. Varujem jih pred soncem in ostrimi robovi, jih spiram, sušim in zamenjam, ko se vlakna pretrgajo.\nSidro se mora dobro zakopati, držati in iti zlahka iz dna. Znani tipi so Danforth, Hall in mačje sidro. Najmanjšo maso predpisuje pravilnik glede na dolžino trupa.\nVozel je način vezanja vrvi, ki drži pod obremenitvijo in ga lahko razvežeš.\n1. Pašnjak: zanka, ki se ne zategne.\n2. Moški vozel: poveže enaki vrvi.\n3. Zastavni vozel: poveže vrvi različnih debelin.\n4. Vrzni vozel: hiter privez na steber.\n5. Osmica: odebelitev na koncu.\n6. Sidrni vozel: privez vrvi na sidro.",
		ref: "III.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Kaj moraš vedeti o meteorologiji?",
		reworded: true,
		answer:
			"Vreme opisujejo temperatura, tlak, vlažnost, vidljivost, oblaki, padavine, veter in stanje morja. Za merjenje uporabljam termometer, barometer (hPa), higrometer in anemometer.\nVeter piha iz območja višjega tlaka v območje nižjega. Anticiklon pomeni visok tlak in večinoma lepo vreme, ciklon pa nizek tlak, oblake in veter. Nenaden padec tlaka napoveduje neurje.\nPoznati moram jadranske vetrove, zlasti burjo, jugo in nevero, njihove znake, Beaufortovo lestvico, meglo, plimo in tokove ter vedeti, kje dobim vremensko napoved. Pred izplutjem jo vedno preverim.",
		correction:
			"Ko se zrak hladi, relativna vlažnost raste. Tako nastajata rosa in megla.",
		ref: "III.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "Kaj moraš vedeti o vetrovih, morskih tokovih in valovih?",
		reworded: true,
		answer:
			"Veter dobi ime po smeri, iz katere piha: N tramontana, NE burja, E levanat, SE jugo, S oštro, SW lebič, W ponente, NW maestral. Burja je hladna, suha in sunkovita ter je najnevarnejša. Jugo je topel in vlažen ter se postopoma krepi. Maestral je poletni dnevni veter, nevera pa kratka močna nevihta. Jakost izražamo v vozlih ali po Beaufortovi lestvici od 0 do 12.\nJadranski tok vstopa ob hrvaški obali proti severozahodu in se vrača ob italijanski. Navadno je šibek, v ožinah pa močnejši.\nVal ima višino, dolžino in periodo. Živo morje dviga veter, ki pravkar piha. Mrtvo morje so dolgi valovi brez vetra.",
		ref: "III.5.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Kaj sta plima in oseka?",
		reworded: true,
		answer:
			"Plima je periodično dviganje gladine morja, oseka pa spuščanje. Povzroča ju privlačnost Lune in Sonca, pri čemer ima Luna večji vpliv.\nNa Jadranu sta majhni in mešani: najpogosteje sta dve plimi in dve oseki na dan, včasih pa le po ena. Razlika v gladini je na jugu približno 20 do 30 cm, na severu 30 do 50 cm, največ približno en meter.\nNa gladino vplivata tudi tlak in veter. Ob jugu in nizkem tlaku je morje višje, ob burji in visokem tlaku nižje. Čas in višino plime in oseke najdem v publikaciji Tablice morskih mijena.",
		ref: "III.5.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt: "Katera vremenska poročila in opozorila poznamo in kje jih slišiš?",
		reworded: true,
		answer:
			"Pomorsko vremensko napoved z opozorili pred močnim vetrom in neurji pripravlja DHMZ, Pomorski meteorološki centar v Splitu.\nPred izplutjem jo preberem na oglasni deski pristaniške kapitanije ali na meteo.hr.\nNa morju jo štirikrat na dan v hrvaščini in angleščini oddajajo Rijeka radio, Split radio in Dubrovnik radio na svojih kanalih VHF ob objavljenih urah v UTC.\nZa srednji Jadran se posneto poročilo neprekinjeno ponavlja na kanalu 67 v hrvaščini, angleščini, nemščini in italijanščini.\nPlovila na nevarnost, na primer neurje, močnejše od napovedanega, opozorijo s sporočilom SECURITE.",
		correction:
			"Danes obalne postaje oddajajo napoved ob naslednjih urah (UTC): Rijeka radio 05:30, 12:30, 19:30 in 00:30, Split radio 05:45, 12:45, 19:45 in 00:45, Dubrovnik radio 06:20, 13:20, 20:20 in 01:20. Split radio oddaja na kanalih 07, 21, 23, 28, 81 in 84.",
		ref: "III.5.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Katera pravila veljajo za izogibanje trčenju na morju?",
		reworded: true,
		answer:
			"Vsako plovilo mora stalno opazovati okolico, pluti z varno hitrostjo in ocenjevati nevarnost trčenja. Nevarnost obstaja, ko se smer do drugega plovila ne spreminja in se razdalja manjša. Manever mora biti pravočasen in jasen.\n1. Nasprotna kurza: obe motorni plovili zavijeta desno.\n2. Križanje motornih plovil: umakne se tisto, ki ima drugo na desni.\n3. Prehitevanje: umakne se tisto, ki prehiteva.\n4. Jadrnice: pri vetru v različna boka se umakne jadrnica z vetrom z leve, pri vetru v isti bok pa jadrnica v privetrju.\n5. Motorno plovilo se umakne jadrnici, ribiškemu plovilu med ribolovom ter plovilu, ki ne more manevrirati ali je pri tem omejeno.\nV ozkem kanalu se držiš desnega roba. V megli nima nihče prednosti. Upočasniš in daješ signale.",
		correction:
			"Najmanjše število stopinj ni predpisano. Kurz moraš spremeniti dovolj zgodaj in dovolj izrazito, da drugo plovilo to jasno opazi.",
		ref: "IV.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Katere luči in dnevne znake imajo plovila?",
		reworded: true,
		answer:
			"Luči gorijo od sončnega zahoda do vzhoda in ob slabi vidljivosti: bela jamborna (225°), bočni (vsaka 112,5°), zelena na desni in rdeča na levi, ter bela krmna (135°).\nMotorno plovilo: bočni, krmna in jamborna, od 50 m dve jamborni. Pod 12 m sme imeti bočni in belo krožno.\nJadrnica: bočni in krmna, brez jamborne.\nKrožne luči in podnevi črni znaki:\n1. Zasidrano: bela (od 50 m dve) in krogla.\n2. Ne more manevrirati: dve rdeči in dve krogli.\n3. Nasedlo: sidrne luči, dve rdeči in tri krogle.\n4. Omejeno manevriranje: rdeča-bela-rdeča ter krogla, dvojni stožec, krogla.\n5. Omejeno z ugrezom: tri rdeče in valj.\n6. Plovilo z vlečno mrežo zelena-bela, drugo ribiško plovilo rdeča-bela. Dva stožca, staknjena s konicama.\n7. Pilotsko plovilo: bela-rdeča in zastava H.\nVlačilec ima dve jamborni (tri za vleko, daljšo od 200 m) in rumeno luč nad krmno. Jadrnica na motor podnevi izobesi stožec s konico navzdol.\nNasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		correction:
			"Jadrnica katere koli dolžine ima bočni in krmno luč (pri dolžini pod 20 m so lahko združene v eni svetilki na vrhu jambora). Po želji ima na vrhu jambora dve krožni luči, rdečo zgoraj in zeleno spodaj. Teh luči ne sme uporabljati skupaj z združeno svetilko (COLREG, pravilo 25).",
		ref: "IV.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Kako upravljaš čoln pri plovbi, pristajanju, sidranju in privezovanju?",
		reworded: true,
		answer:
			"Plovba: pazim na veter, tok in valove. Pri vzvratni plovbi krmilo slabo deluje, desnosučni propeler pa zanese krmo v levo. Valove sprejemam v premec pod majhnim kotom.\nPristajanje: vnaprej obesim bokobrane in pripravim vrvi. Približujem se počasi, po možnosti s premcem v veter ali tok.\nPrivez: z bokom s premčno vrvjo, krmno vrvjo in špringom ali na štiritočkovni privez, s krmo k obali in s premcem na sidro oziroma stalni privez.\nSidranje: preverim globino, dno in prepovedi, se približam proti vetru, spustim sidro, popustim verigo in zapeljem vzvratno, da se sidro zakoplje. V lepem vremenu spustim 3- do 4-kratnik navpične razdalje od dna do premčnega valja, ob vetru več. Nato po obalnih točkah preverjam, ali sidro drži.",
		correction:
			"Pri sidranju v lepem vremenu spusti 3- do 4-kratnik navpične razdalje od dna do premčnega valja. Če piha, spusti več.",
		ref: "IV.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Kako v nevarnosti in ob onesnaženju sodeluješ s službo za iskanje in reševanje (MRCC)?",
		reworded: true,
		answer:
			"Iskanje in reševanje na morju vodi MRCC Rijeka, pomagajo pa pristaniške kapitanije in njihove izpostave.\nV nevarnosti pokličem 195 ali 112 ali oddam MAYDAY na kanalu VHF 16, z napravo DSC pa najprej pritisnem tipko DISTRESS. Povem, kdo sem, natančen položaj, kaj se dogaja, kakšno pomoč potrebujem in koliko nas je. Nato ostanem na zvezi in upoštevam navodila.\nČe slišim klic v sili drugega plovila, pomagam, kolikor lahko brez ogrožanja svojih ljudi, in obvestim center.\nOnesnaženje čim prej sporočim pristaniški kapitaniji ali na 195, navedem natančen položaj in počakam na navodila.",
		correction:
			"MRCC Rijeka pokličeš na 195, na voljo pa sta tudi 112 in kanal VHF 16. Starejša številka 9155 ne velja več.",
		ref: "IV.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Katere signale v sili poznaš?",
		reworded: true,
		answer:
			"Radio in elektronika: glasovni MAYDAY (kanal 16), alarm DSC, EPIRB in radarski odzivnik (SART).\nVidni: rdeča raketa s padalom ali ročna bakla, rakete z rdečimi zvezdami, oranžni dim, ogenj na čolnu, počasno dvigovanje in spuščanje razširjenih rok, zastavi N in C ter štirikotna zastava s kroglo ali podobnim predmetom nad ali pod njo.\nZvočni: neprekinjeno trobljenje in streli v presledkih približno ene minute.\nSOS (trije kratki, trije dolgi, trije kratki) s svetlobo ali zvokom.\nZa prepoznavanje iz zraka služita oranžno platno s črnim kvadratom in krogom ter barvilo v morju. Te signale uporabljam samo v resnični stiski.",
		correction:
			"Prekrižanih vesel ni na mednarodnem seznamu signalov v sili (COLREG, Priloga IV), zato jih odgovor izpušča.",
		ref: "IV.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Kako preživiš v morju?",
		reworded: true,
		answer:
			"V morju moram ostati na gladini in ohranjati toploto.\n1. Takoj si nadenem in napihnem rešilni jopič.\n2. V hladni vodi počasi diham in se ne prepustim paniki.\n3. Oblačila obdržim in si po možnosti pokrijem glavo.\n4. Ne plavam brez cilja, saj porabljam moč in se hladim.\n5. Ostanem ob čolnu, če plava, in se primem plavajočega predmeta.\n6. Kolena pritegnem k prsim in prekrižam roke. V skupini se stisnemo skupaj.\nPodhladitev se začne z drgetanjem, nato se pojavita zmedenost in zaspanost, zato je treba pomoč poklicati čim prej.",
		ref: "IV.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Katera reševalna sredstva moraš imeti na čolnu?",
		reworded: true,
		answer:
			"Reševalna sredstva so odvisna od namena in območja plovbe. Na osebnem čolnu potrebuješ:\n1. odobren rešilni jopič prave velikosti za vsako osebo, tudi za otroke\n2. rešilni obroč od območja III naprej\n3. rešilni splav ali pomožni čoln na območjih II in I\nNa območjih II in I ima jopič piščalko in luč, ki se prižge sama. Enako velja za čolne, hitrejše od 20 vozlov, ki plujejo ponoči.\nOsebna sredstva so jopič, obroč, obleka in toplotna zaščita, skupna pa čoln in splav.",
		correction:
			"Po tabeli opreme sta piščalka in samodejna luč na jopiču obvezni na območjih II in I ter na čolnih, hitrejših od 20 vozlov, ki plujejo ponoči.",
		ref: "IV.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Kateri so viri poškodb na čolnu in kaj uporabljaš za prvo pomoč?",
		reworded: true,
		answer:
			"Viri poškodb:\n1. Toplotni: vroč izpušni kolektor, požar, sonce.\n2. Mehanski: padec na mokrem krovu, udarec ob opremo, prsti v vrvi, propeler.\n3. Kemični: kislina iz akumulatorja, izpušni plini, gorivo.\nZa prvo pomoč imam komplet prve pomoči (na območjih I in II omarico) na suhem in znanem mestu, z opremo v veljavnem roku. Opekline dolgo hladim z vodo in pokrijem s čisto gazo. Kislino sperem z veliko vode. Podhlajeno osebo zavijem v odeje ali toplotno folijo. Po potrebi pokličem 112 ali 195 ali se oglasim na kanalu 16. Za zdravniški nasvet uporabim PAN PAN MEDICO.",
		ref: "IV.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Kaj je GMDSS in kako deluje?",
		reworded: true,
		answer:
			"GMDSS je svetovni pomorski sistem za stisko in varnost, v polni uporabi od leta 1999. Povezuje zemeljske in satelitske zveze, da klic v sili vedno doseže neko postajo.\nDSC pošlje digitalno sporočilo na kanalu VHF 70 s številko MMSI in položajem. Po pritisku gumba DISTRESS sledi glasovni MAYDAY na kanalu 16. EPIRB sporoči stisko prek satelita, SART pa se prikaže na radarju reševalca.\nObmočja:\nA1: doseg obalne postaje VHF z DSC\nA2: zunaj A1, v dosegu obalne postaje MF\nA3: zunaj A1 in A2, v dosegu satelitske službe, ki jo plovilo uporablja\nA4: vse zunaj A1, A2 in A3\nHrvaško morje je v območju A1.",
		correction:
			"Danes je A3 območje zunaj A1 in A2, v dosegu priznane satelitske službe, ki jo plovilo uporablja (Inmarsat približno od 70° severno do 70° južno). A4 je vse zunaj A1, A2 in A3 (polarna območja nad 70° N in S). Plovilo s priznano satelitsko službo, ki pokriva polarno območje (npr. Iridium), je tam v območju A3.",
		ref: "D.1",
		source: "qa-doc-question",
	},
];

export default translation;
