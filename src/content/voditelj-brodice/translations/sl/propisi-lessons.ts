import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "propisi-i-nadleznost",
		area: "propisi",
		order: 1,
		title: "Kateri predpisi veljajo in kdo jih izvaja",
		summary:
			"Kateri pravilniki urejajo čolne in voditelje čolnov ter kdo na morju skrbi za njihovo spoštovanje.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pravila plovbe izhajajo iz **hrvaškega pomorskega zakonika (Pomorski zakonik)** in pravilnikov, ki ga podrobneje urejajo.\n\nZa čolne sta danes pomembna dva pravilnika:\n\n- **Pravilnik o brodicama, čamcima i jahtama** (NN 13/20, sprememba NN 52/20): od 1. 2. 2020 določa tehnična pravila, območja plovbe, vpis, preglede in opremo.\n- **Stari Pravilnik o brodicama i jahtama** (NN 27/05 in spremembe): še vedno velja del o posadki, torej o kategorijah A, B in C ter pogojih in programih izpitov. Ta del velja do sprejetja novega predpisa o nazivih.\n\nPravilnik s pojmom **čamac** označuje vpisano plovilo za celinske vode, na primer reke in jezera (4. člen). Za morje uporablja pojma brodica in jahta. V vsakdanjem govoru in pri pravilih o lučeh pa čoln pomeni tudi čoln na vesla ali ladijski čoln.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kdo izvaja pravila?**\n\n- **Ministrstvo za morje, promet in infrastrukturo** sprejema predpise in organizira izpite.\n- **Pristaniške kapitanije** (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče in Dubrovnik) in njihove **izpostave** vpisujejo in pregledujejo čolne, izvajajo nadzor in sprejemajo prijave nezgod.\n- **Inšpektorji za varnost plovbe** pri kapitanijah izvajajo nadzor na morju (glej lekcijo Nezgode, prijava in nadzor).\n- **Hrvaški register ladij (HRB)** v Splitu pregleduje jahte.\n\nVsaka kapitanija je pristojna za svoje obalno območje.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Tehnična pravila za čolne: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
					"Kategorije A, B in C še vedno določa stari Pravilnik o brodicama i jahtama.",
					"Čolne nadzoruje pristaniška kapitanija ali njena izpostava, jahte pregleduje HRB.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Morski prostori (Pomorski zakonik)",
				columns: ["Prostor", "Kaj pomeni", "Pravice Hrvaške"],
				rows: [
					[
						"Notranje morske vode",
						"pristanišča, zalivi in morje med črto nizke vode in ravno temeljno črto (7. člen)",
						"suverenost",
					],
					[
						"Teritorialno morje",
						"pas v širini 12 NM od temeljne črte, vrisane na karti HHI Jadransko more (18. in 19. člen)",
						"suverenost",
					],
					[
						"Gospodarski pas",
						"morje od zunanje meje teritorialnega morja proti odprtemu morju (32. člen)",
						"suverene pravice in jurisdikcija (6. člen)",
					],
					[
						"Epikontinentalni pas",
						"morsko dno in podzemlje zunaj teritorialnega morja (42. člen)",
						"suverene pravice in jurisdikcija (6. člen)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Neškodljiv prehod:** tuje plovilo sme skozi hrvaško teritorialno morje po najkrajši običajni poti, brez prekinitve ali zamude. Ustavi se ali zasidra le zaradi redne plovbe, višje sile, stiske na morju ali nudenja pomoči drugim (20. in 21. člen).\n\nObmočja plovbe čolnov (I do IV) temeljijo na oddaljenosti od obale. O njih govori lekcija o območjih plovbe.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Uradni izpitni program za kategorijo B (točka 3.1) zahteva samo listine, vpis, usposobljenost posadke in pristojnosti kapitanij. Morski prostori so v programu za poveljnika jahte. Sedanje poimenovanje je gospodarski pas. ZERP (zaščiteni ekološko-ribolovni pas) je staro poimenovanje.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Napovedana reforma (računalniški del izpita in obvezno praktično usposabljanje za B) še ni sprejeta in ne velja. Do sprejetja pravilnika velja sedanja oblika izpita (HRT, 22. 6. 2026: javno posvetovanje še sledi). Več v lekciji Kako do dovoljenja.",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-031",
			},
		],
		cheatSheet: [
			"Tehnična pravila: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
			"Posadka in izpiti: del starega Pravilnika o brodicama i jahtama.",
			"Nadzor: pristaniške kapitanije in izpostave. Jahte pregleduje HRB.",
			"Reforma izpita je napovedana, vendar še ne velja.",
			"Notranje vode in teritorialno morje (12 NM): suverenost Hrvaške. Gospodarski in epikontinentalni pas: suverene pravice.",
		],
		source: "original",
	},
	{
		slug: "pojmovi",
		area: "propisi",
		order: 2,
		title: "Ladja, jahta, čoln",
		summary:
			"Kako se razlikujejo ladja, jahta in čoln ter katere posebne pojme uporablja predpis.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pravila, ki veljajo zate, so odvisna od vrste plovila. Najprej spoznaj poimenovanja.\n\n**Brodica** (čoln) je morsko plovilo, ki sme prevažati največ 12 potnikov. Trup je daljši od 2,5 m in dolg največ 15 m. Za brodico se šteje tudi manjše plovilo, če imajo njegovi motorji skupno moč nad 5 kW.",
			},
			{
				type: "table",
				level: "B",
				caption: "Trije osnovni pojmi",
				columns: ["Pojem", "Dolžina", "Potniki", "Namen"],
				rows: [
					[
						"Čoln (brodica)",
						"več kot 2,5 m, največ 15 m (ali več kot 5 kW)",
						"največ 12",
						"za osebne, gospodarske ali javne namene",
					],
					[
						"Jahta",
						"več kot 15 m",
						"poleg posadke največ 12",
						"šport in razvedrilo, tudi pri oddajanju v najem",
					],
					[
						"Ladja",
						"več kot 15 m",
						"ali ima dovoljenje za več kot 12",
						"vsa druga plovila, ki niso čolni ali jahte",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Še nekaj pojmov, ki se pojavljajo na izpitu:\n\n- **Gliser:** čoln, ki zaradi motornega pogona drsi po morski gladini.\n- **Osebno plovilo s pogonom na vodni curek** (vodni skuter, jet ski): čoln, krajši od 4 m, z vodno črpalko, na katerem oseba sedi, stoji ali kleči.\n- **Potnik:** vsaka oseba na plovilu razen otrok, mlajših od enega leta, in oseb, ki na plovilu delajo.\n- **Bruto tonaža (BT):** prostornina plovila, določena z izmero. Nima merske enote.\n\nMed čolne po tem predpisu **ne sodijo** kanuji, kajaki, gondole, vodna kolesa, deske za jadranje ali deskanje, plovila samo za tekmovanja in pomožni čolni drugih plovil.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Po namenu je čoln lahko:\n\n- **za osebne namene**: šport in razvedrilo brez zaslužka;\n- **za gospodarske namene**: prevoz potnikov ali tovora, ribiški in delovni čolni ter čolni za najem;\n- **za javne namene**: uporablja ga država, na primer policija ali kapitanija.",
			},
			{
				type: "example",
				level: "B",
				title: "Ali je to čoln (brodica)?",
				markdown:
					"Majhen gumenjak, dolg 2 m, ima izvenkrmni motor z močjo 3 kW. Je krajši od 2,5 m, motor pa ne presega 5 kW, zato se po predpisu **ne šteje za brodico**.\n\nNa plovilu, dolgem največ 2,5 m, se smeta hkrati prevažati največ **dve osebi**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Čoln (brodica): več kot 2,5 m in največ 15 m ali več kot 5 kW; največ 12 potnikov.",
					"Jahta: več kot 15 m, za šport in razvedrilo, poleg posadke največ 12 potnikov.",
					"Ladja: več kot 15 m ali ima dovoljenje za prevoz več kot 12 potnikov.",
					"Vodni skuter je čoln, krajši od 4 m, s pogonom na vodni curek.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-001",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-005",
			},
		],
		cheatSheet: [
			"Čoln (brodica): 2,5 do 15 m (ali več kot 5 kW), največ 12 potnikov.",
			"Jahta: več kot 15 m, šport in razvedrilo, največ 12 potnikov.",
			"Ladja: več kot 15 m ali več kot 12 potnikov.",
			"Plovilo do 2,5 m: največ dve osebi.",
			"Otrok, mlajši od enega leta, se ne šteje za potnika.",
		],
		source: "original",
	},
	{
		slug: "podrucja-i-ovlasti",
		area: "propisi",
		order: 3,
		title: "Območja plovbe in pooblastila A, B in C",
		summary:
			"Kako daleč od obale smeš pluti in kaj ti dovoljuje posamezna kategorija voditelja čolna.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Morje je razdeljeno na **območja plovbe** glede na oddaljenost od **najbližje obale celine ali otoka**. Oddaljenost merimo v navtičnih miljah (NM, 1 NM = 1852 m).\n\nManjša številka omogoča plovbo dlje od obale. Območje I zajema ves svet, območje IV pa pristanišča in zalive.",
			},
			{
				type: "visual",
				level: "common",
				visual: "navigation-areas-map",
				caption: "Povleci čoln stran od obale in poglej, v katerem območju je.",
				props: {
					rings: ["1", "3", "6", "12", "20"],
					showCertificate: true,
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Območja plovbe",
				columns: ["Območje", "Meja"],
				rows: [
					["I", "vsa morja"],
					["II", "do 20 NM od najbližje obale"],
					["III", "do 12 NM od najbližje obale"],
					["IIIa", "do 6 NM od obale"],
					["IIIb", "do 3 NM od obale"],
					["IIIc", "do 1 NM od obale"],
					[
						"IV",
						"pristanišča, zalivi, rečna ustja in reke, dokler so plovne z morja",
					],
				],
			},
			{
				type: "text",
				level: "A",
				markdown:
					"S **kategorijo A** (od dopolnjenih 15 let) smeš upravljati čoln **za osebno uporabo**, dolg **do 7 m**, z motorjem **do 15 kW**, v območjih **IIIa, IIIb, IIIc in IV**. To pomeni največ 6 NM od obale.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"S **kategorijo B** (od dopolnjenih 16 let) smeš upravljati čoln za osebno uporabo ali čoln, najet brez posadke, v območjih **III in IV** (do 12 NM od obale) ter voditi **jahto do 18 m** za osebno uporabo ali najeto brez posadke. B vključuje vse, kar dovoljuje A.\n\nKategorija B zadostuje tudi za nekatere gospodarske dejavnosti, denimo za prevoz potnikov na območjih IIIc in IV. Pogoji so odvisni od dejavnosti, območja plovbe in posadke.\n\nČoln z motorjem, močnejšim od **15 kW**, smeš upravljati šele, ko dopolniš **18 let**.\n\n**Vodni skuter** sme pluti samo v območju **IIIc**, in sicer v notranjih morskih vodah in teritorialnem morju Hrvaške.\n\n**Kategorija zasnove** plovila (A, B, C, D) je oznaka gradnje, ki se razlikuje od tvojega potrdila. Čoln kategorije zasnove D sme pluti samo v območju IV, kategorije C pa najdlje v območju III. Omejitve tvojega čolna so zapisane v vpisnem listu.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Za **kategorijo C** potrebuješ 18 let, zdravniško potrdilo in obvezno usposabljanje. Potrebuješ jo za plovbo dlje od 12 NM (območji I in II) in za nekatere čolne za gospodarske namene, na primer za prevoz potnikov v območju III. Čoln na vesla za osebno uporabo sme upravljati vsak, ki je starejši od 12 let.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Območja so določena po oddaljenosti od najbližje obale: II do 20 NM, III do 12 NM (pravilnik NN 13/20, 37. člen). Za jahte je meja kategorije B dolžina 18 m.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapomni si",
				items: [
					"II: 20 NM, III: 12 NM, IIIa: 6 NM, IIIb: 3 NM, IIIc: 1 NM, IV: pristanišča in zalivi.",
					"A: od 15 let, do 7 m in 15 kW, od IIIa do IV.",
					"B: od 16 let, III in IV, jahte do 18 m. Nad 15 kW šele pri 18 letih.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "propisi-009",
			},
			{
				type: "check",
				level: "A",
				questionId: "propisi-013",
			},
		],
		cheatSheet: [
			"II 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV pristanišča in zalivi.",
			"A: 15 let, čoln do 7 m in 15 kW, območja IIIa, IIIb, IIIc in IV.",
			"B: 16 let, območji III in IV, jahte do 18 m za osebno uporabo.",
			"Motor nad 15 kW: kategorija B in dopolnjenih 18 let.",
			"Vodni skuter: samo IIIc.",
		],
		source: "original",
	},
	{
		slug: "isprave-i-upis",
		area: "propisi",
		order: 4,
		title: "Listine, vpis in oznake čolna",
		summary:
			"Kaj moraš imeti na čolnu, kdaj ga vpišeš in kako razbereš njegovo oznako.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Med plovbo morata biti na čolnu vedno:\n\n1. **Vpisni list čolna**, ki je njegova osebna izkaznica. Kapitanija ga izda, ko čoln vpiše in s pregledom ugotovi, da je sposoben za plovbo.\n2. **Potrdilo o usposobljenosti** za voditelja čolna (tvoje dovoljenje).\n\nČe ima čoln postajo VHF, potrebuješ še dovoljenje za radijsko postajo (več v lekcijah o VHF).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Vpisni list med drugim vsebuje oznako in ime čolna, lastnika, namen, dolžino, motor in moč, največje število oseb, območje plovbe in veljavnost pregleda. Vpisane so tudi omejitve, na primer plovba samo v lepem vremenu.\n\n**Vpis je obvezen** za čoln, daljši od 2,5 m, ali za čoln z motorjem, močnejšim od 5 kW, če ima lastnik prebivališče ali sedež na Hrvaškem.",
			},
			{
				type: "table",
				level: "B",
				caption: "Oznaka čolna (ST je pristanišče vpisa, številka je NIB)",
				columns: ["Namen", "Primer oznake"],
				rows: [
					["Osebna uporaba", "ST 123456"],
					["Gospodarski nameni", "123456 ST"],
					["Čoln za javne namene", "RH 123456 ST"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**NIB** je nacionalna identifikacijska številka čolna. Pri čolnih za osebno uporabo so črke pristanišča vpisa pred številko, pri čolnih za gospodarske namene pa za njo.\n\nČoln z motorjem, močnejšim od **15 kW**, mora imeti veljavno **polico obveznega zavarovanja odgovornosti**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Zastava:** Drugi odstavek 1003. člena Pomorskega zakonika določa globo, če hrvaški čoln zastave ne izobesi na predpisani način. Iz tega izhaja splošna obveznost izobešanja hrvaške zastave. Pravilnik za ladje in jahte opisuje krmni drog, gafelj pri jadrnicah in primere, ko mora biti zastava izobešena podnevi. V kolikšni meri pravila o mestu in urah veljajo za čolne, ni izrecno določeno.\n\n**Tuj čoln** v hrvaškem teritorialnem morju in notranjih vodah izobeša zastavo svoje države in hrvaško zastavo, razen pri neškodljivem prehodu (Pomorski zakonik, 66. člen, drugi odstavek, NN 17/19). Običajno izobesi svojo zastavo na krmi, hrvaško pa spredaj na dvignjenem mestu. V tujih vodah pri izobešanju zastave države gostiteljice upoštevaj njena pravila in običaje.\n\nOb slovesnih priložnostih čoln **okrasiš** z zastavami signalnega kodeksa.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Pomorski zakonik (drugi odstavek 1003. člena) določa globo, če hrvaški čoln ne izobesi zastave v skladu z zakonikom in predpisom iz 180. člena. Pravilnik NN 126/07 (1., 2. in 4. člen) izrecno zajema ladje in jahte. Nazadnje preverjeno 21. 12. 2026. Pravila se lahko spremenijo.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Plovba brez vpisnega lista ali potrdila je prekršek. Sledi globa, lahko pa ti odvzamejo tudi potrdilo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Na čolnu vedno: vpisni list in potrdilo voditelja.",
					"ST 123456 je oznaka čolna za osebno uporabo, 123456 ST pa za gospodarske namene.",
					"Motor nad 15 kW: obvezno zavarovanje odgovornosti.",
					"Hrvaški čoln izobesi hrvaško zastavo. Pravilnik za ladje in jahte opisuje, kje in kdaj se zastava izobesi.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-020",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-021",
			},
		],
		cheatSheet: [
			"Vpisni list in potrdilo voditelja sta vedno na čolnu.",
			"Vpis: čoln, daljši od 2,5 m, ali moč nad 5 kW.",
			"Osebni nameni: ST 123456. Gospodarski nameni: 123456 ST. Javni nameni: RH 123456 ST.",
			"Več kot 15 kW: polica obveznega zavarovanja.",
			"Hrvaški čoln izobesi hrvaško zastavo. Pravilnik za ladje in jahte opisuje, kje in kdaj se zastava izobesi. Tuji čoln v hrvaških vodah izobesi obe zastavi, razen pri neškodljivem prehodu.",
		],
		source: "original",
	},
	{
		slug: "pregledi",
		area: "propisi",
		order: 5,
		title: "Pregledi čolna",
		summary:
			"Osnovni, redni in izredni pregled: kdaj je kateri potreben in kdo ga opravi.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Kapitanija s pregledom ugotovi, ali je čoln **sposoben za plovbo**. Pristaniška kapitanija ali njena izpostava opravi pregled proti plačilu. Jahte pregleduje **Hrvaški register ladij**, ki jim izda potrdilo o sposobnosti za plovbo.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tri vrste pregledov",
				columns: ["Pregled", "Kdaj"],
				rows: [
					["Osnovni", "pred vpisom v register"],
					[
						"Redni",
						"v predpisanih razmikih glede na namen, dolžino in starost čolna",
					],
					[
						"Izredni",
						"po nesreči, večjem popravilu ali predelavi, prehodu z osebne na gospodarsko uporabo ali spremembi območja, kadar je redni pregled odložen ali obstaja dvom o varnosti",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Redni pregled** za čolne do starosti 20 let:\n\n- čolni za gospodarske in javne namene: **vsaki 2 leti**, na suhem pa vsaka 4 leta;\n- čolni za osebno uporabo, daljši od **7 m** ali z motorjem, močnejšim od **15 kW**: **vsakih 5 let**, če imajo vsaj eno od naslednjega: stranišče, zaprto kuhinjo z vgrajeno plinsko napravo, izvedbo za večdnevno bivanje na morju, motor, vgrajen v podpalubje, ali vgrajen rezervoar za bencin (NN 52/20, dodatek 12, točka 4.2.3).\n\nPri čolnih, starejših od 20 let, je vsak redni pregled **na suhem**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Osnovni pregled je pred vpisom.",
					"Čolni za gospodarske in javne namene: redni pregled vsaki 2 leti.",
					"Po nesreči: izredni pregled pred nadaljnjo plovbo.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-026",
			},
		],
		cheatSheet: [
			"Osnovni pregled: pred vpisom.",
			"Redni pregled: čolni za gospodarske in javne namene vsaki 2 leti, čolni za osebne namene (daljši od 7 m ali nad 15 kW in z vsaj enim od naslednjega: stranišče, zaprta kuhinja s plinom, izvedba za večdnevno bivanje, motor v podpalubju, vgrajen rezervoar za bencin) vsakih 5 let.",
			"Čolni, starejši od 20 let: vsak redni pregled na suhem.",
			"Izredni pregled: po nesreči, predelavi ali prehodu na gospodarsko uporabo.",
			"Jahte pregleduje HRB.",
		],
		source: "original",
	},
	{
		slug: "nezgode-i-nadzor",
		area: "propisi",
		order: 6,
		title: "Nezgode, prijava in nadzor",
		summary:
			"Kaj moraš prijaviti kapitaniji, v kakšnem roku in kaj sme na morju storiti inšpektor.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Pomorska nesreča ali nezgoda** je na primer požar, eksplozija, trčenje, nasedanje, poškodba trupa v neurju, okvara motorja, zaradi katere potrebuješ vleko, ali onesnaženje morja.\n\n- **Nesrečo** (hujši dogodek) prijavi pristaniški kapitaniji ali njeni izpostavi **takoj**, brez odlašanja.\n- **Nezgodo** prijavi v največ **12 urah** od dogodka ali od trenutka, ko zanjo izveš.\n\nObveznost velja za voditelja in za vsakogar, ki izve za dogodek. Za prijavo uporabi obrazec s spletnega mesta ministrstva.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Po nesreči mora lastnik pred nadaljnjo plovbo zahtevati **izredni pregled**. Kapitanija preveri, ali je čoln sposoben za plovbo, in razišče, ali je kdo kršil predpise.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Nadzor na morju:** inšpektor kapitanije sme pregledati čoln, opremo, listine in posadko. Če najde pomanjkljivosti, ti določi rok za njihovo odpravo. Če čoln ogroža ljudi ali okolje, lahko prepove plovbo in odvzame vpisni list.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Alkohol in droge:** poveljnik, posadka in voditelj čolna ne smejo biti pod vplivom alkohola ali drugih snovi, ki spreminjajo stanje zavesti, v krvi pa smejo imeti **največ 0,5 g/kg alkohola** (Pomorski zakonik, 134. člen). Če inšpektor ugotovi kršitev, lahko člana posadke odstrani z dolžnosti, voditelju čolna pa prepove upravljanje za do 8 dni.",
			},
			{
				type: "example",
				level: "B",
				title: "Primer",
				markdown:
					"Zvečer je propeler udaril ob čer in se poškodoval, čoln pa je z lastnim pogonom pripeljal v pristanišče. To je nezgoda. Prijavi jo kapitaniji najpozneje 12 ur po dogodku in ne izpluj, dokler čoln ne prestane izrednega pregleda.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Nesrečo prijavi takoj. Nezgodo prijavi v največ 12 urah.",
					"Izredni pregled pred nadaljnjo plovbo.",
					"Inšpektor lahko prepove plovbo in odvzame vpisni list.",
					"Alkohol v krvi: največ 0,5 g/kg.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-024",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-044",
			},
		],
		cheatSheet: [
			"Nesrečo prijavi takoj, nezgodo pa v 12 urah.",
			"Dogodek prijavita voditelj in vsakdo, ki zanj izve.",
			"Po nesreči je obvezen izredni pregled.",
			"Inšpektor kapitanije preveri čoln, opremo, listine in posadko.",
			"Alkohol v krvi voditelja in posadke: največ 0,5 g/kg (134. člen Pomorskega zakonika).",
		],
		source: "original",
	},
	{
		slug: "plovidba-uz-obalu",
		area: "propisi",
		order: 7,
		title: "Plovba ob obali in kopališčih",
		summary:
			"Kako blizu obale smeš pluti, kje smeš glisirati in kako ravnaš v bližini potapljačev.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Poleti je ob obali veliko kopalcev, potapljačev in majhnih plovil. Predpis zato določa najmanjšo oddaljenost od obale glede na dolžino plovila.",
			},
			{
				type: "table",
				level: "B",
				caption: "Najmanjša oddaljenost od obale",
				columns: ["Plovilo", "Najmanjša oddaljenost"],
				rows: [
					["Plovila dolžine 30 m ali več in hidroplani (od obale)", "300 m"],
					["Plovila od 15 m do manj kot 30 m (od obale)", "150 m"],
					["Plovila, krajša od 15 m (od obale)", "50 m"],
					[
						"Glisiranje (gliserji, vodni skuterji)",
						"samo več kot 300 m od obale",
					],
					[
						"Ograja urejenega kopališča (od ograje)",
						"50 m (krajša od 15 m), 100 m (od 15 m do manj kot 30 m in hidroplani), 300 m (30 m in daljša)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Obali se smeš približati pri vplutju v pristanišče ali izplutju iz njega, pri sidranju ali pristajanju ob obali ali če to zahteva potek plovne poti. Upočasni toliko, da lahko hitro in brez težav zaviješ in se ustaviš. Čolni na vesla, kajaki, kanuji, vodna kolesa in deske smejo tudi bliže kot 50 m.\n\n**Hitrost:** če ni določeno drugače, v pasu do **300 m** od obale, v ozkih kanalih, na pristopih k pristaniščem in sidriščem pluj posebno previdno in največ z **8 vozli** (NN 52/25, 50. člen, 1. odstavek). Ponekod (npr. Pelješki kanal, Mali Ždrelac) veljajo posebne omejitve.\n\n**Sidranje:** Ne sidraj bliže kot **150 m** od obale naravnega kopališča. Ob urejenem kopališču izberi sidrišče tako, da plovilo med obračanjem okoli sidra ves čas ostane vsaj **50 m** od ograje (NN 52/25, 53. člen, deveti odstavek, 4. in 5. točka).\n\n**Privez ob obali:** noben del plovila, tudi spuščena sidrna veriga ali vrv, ne sme biti od obale oddaljen **70 m ali več**. Dolžino spuščene verige ali vrvi meri od skrajne točke premca ali krme do mesta, kjer veriga ali vrv vstopi v morje (53. člen, 7. odstavek. Sprememba NN 40/26 je mejo zvišala s 50 m na 70 m).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Vodni skuterji (jet ski)** sodijo med čolne, zato zanje veljajo ista pravila o oddaljenosti od obale in glisiranju kot za druge čolne (pravilnik NN 52/25, 49. in 50. člen).\n\nNa urejenem kopališču plavaj znotraj ograde iz boj in vrvi. Na naravnem kopališču je splošna meja 100 m od obale. Dlje lahko plavaš, če značilnosti kopališča, na primer plitvine ali grebeni, onemogočajo plovbo. Luška kapitanija lahko zunaj te meje odobri tudi organizirano športno dejavnost.\n\nČe greš v vodo s plovila, se lahko kopaš tik ob njem, če je varno zasidrano, je propeler izključen in kopanje ne ogroža plovbe ali kopalcev (NN 72/21, 53. člen).\n\nNa urejenem kopališču je plovba prepovedana, dovoljena sta le vodno kolo in deska za veslanje (pravilnik NN 72/21, 50. člen, 2. odstavek; NN 52/25, 49. člen, 5. odstavek). Velja tudi splošna dolžnost, da s plovilom ne ogrožaš drugih (49. člen, 8. odstavek pravilnika NN 52/25), zato ob kopalcih pluj počasi in ohranjaj razdaljo.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Pazi na stara gradiva.** Starejša gradiva (na primer iz leta 2013) učijo drugačna pravila: jahte 150 m, drugi čolni 50 m od obale. Danes se upošteva dolžina plovila (krajša od 15 m: 50 m, od 15 m do manj kot 30 m: 150 m, 30 m in daljša: 300 m), v pasu do 300 m od obale pa je največja hitrost 8 vozlov (pravilnik NN 52/25, 49. in 50. člen). Če izpraševalec omeni staro številko, odgovori po veljavnem predpisu in povej, da se je spremenil.",
			},
			{
				type: "visual",
				level: "B",
				visual: "coast-distance",
				caption: "Premakni drsnik in preveri, kako blizu obale smeš pluti.",
				props: {
					length: 12,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Potapljač** na površini za seboj vleče **rumeno ali oranžno bojo** s premerom najmanj 30 cm (NN 72/21, 51. člen). Ko jo vidiš, upočasni in jo obpluj v širokem loku. Potapljač je pod vodo, ni pa nujno neposredno pod bojo.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Potapljači in zastave:** boja, ki označuje mesto potapljanja, se razlikuje od boje, ki jo vleče potapljač. Mesto potapljanja označiš na sredini območja z **oranžno ali rdečo** bojo s premerom najmanj 30 cm ali s potapljaško zastavico (oranžen pravokotnik z belo diagonalo ali zastava **A** signalnega kodeksa; NN 47/99, 4. člen). Ponoči ima boja utripajočo luč, vidno najmanj 300 m daleč.\n\nOd potapljaške oznake ohranjaj razdaljo najmanj **50 m** (NN 52/25, 49. člen, 12. odstavek). Plovilo, ki opravlja potapljaška dela, kaže togo zastavo **A**, visoko najmanj 1 m (30. člen, 5. odstavek).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Velja Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, spremenjen z NN 40/26). Nazadnje preverjeno 21. 12. 2026. Pravila se lahko spremenijo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Plovilo, krajše od 15 m: najmanj 50 m od obale.",
					"Glisiranje samo več kot 300 m od obale.",
					"Do 300 m od obale: največ 8 vozlov.",
					"Boja, ki jo vleče potapljač: rumena ali oranžna, najmanj 30 cm.",
					"Boja mesta potapljanja: oranžna ali rdeča, najmanj 30 cm.",
					"Od potapljaške oznake ali zastave A ohranjaj najmanj 50 m razdalje.",
					"Na urejenem kopališču plavaj znotraj ograde. Na naravnem kopališču je splošna meja 100 m od obale.",
					"Na urejenem kopališču je plovba dovoljena samo z vodnim kolesom ali desko za veslanje.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-030",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-040",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-042",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-043",
			},
		],
		cheatSheet: [
			"Od obale: krajša od 15 m 50 m, od 15 m do manj kot 30 m 150 m, 30 m in daljša 300 m.",
			"Od ograje urejenega kopališča med plovbo: 50 m za plovila pod 15 m, 100 m za plovila od 15 m do manj kot 30 m in hidroplane ter 300 m za plovila dolžine 30 m ali več. Na sidru mora biti plovilo med obračanjem okoli sidra ves čas vsaj 50 m od ograje.",
			"Na urejenem kopališču plavaj znotraj ograde. Na naravnem kopališču je splošna meja 100 m od obale.",
			"Naravno kopališče: ne sidraj bliže kot 150 m od obale.",
			"Glisiranje samo več kot 300 m od obale.",
			"Hitrost: do 300 m od obale največ 8 vozlov.",
			"Boja, ki jo vleče potapljač: rumena ali oranžna, najmanj 30 cm. Boja mesta potapljanja: oranžna ali rdeča, najmanj 30 cm.",
			"Potapljaška oznaka ali zastava A: najmanj 50 m razdalje.",
		],
		source: "original",
	},
	{
		slug: "red-u-lukama",
		area: "propisi",
		order: 8,
		title: "Red v pristaniščih in kanalih",
		summary:
			"Kaj je v pristanišču prepovedano, kdaj točiš gorivo in kdo se komu umakne pri vhodu v pristanišče.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Za red v pristanišču skrbi **upravljavec pristanišča** (pristaniška uprava ali koncesionar). Red na morju in v pristaniščih nadzoruje **pristaniška kapitanija**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"V pristanišču je med drugim **prepovedano** (Pravilnik o redu u lukama, NN 72/21, 45. člen, 1. odstavek):\n\n- premikati, spreminjati ali odstranjevati tuje priveze in sidra, razen za preprečitev škode ali zaradi prihoda in odhoda plovil;\n- privezovati plovilo na objekte za varnost plovbe in naprave, ki niso namenjene privezu, ter hoditi po njih;\n- variti in kuriti na obali, na plovilu ali na priveznih napravah;\n- čistiti, strgati in barvati trup;\n- pustiti propeler v pogonu, razen za potreben manever.\n\nNekatera od teh opravil (premik tujih privezov, varjenje in kurjenje, strganje in barvanje, večja popravila, delovanje propelerja) lahko upravljavec pristanišča dovoli s soglasjem pristaniške kapitanije (45. člen, 3. odstavek).\n\n**Kopanje, plavanje in potapljanje** so brez izjem prepovedani v pristaniščih, na pristopih k pristaniščem ter v ozkih prehodih in kanalih, kjer poteka plovba (49. člen).\n\n**Glisiranje** in hitrost na pristopu k pristanišču določa splošni predpis, glej lekcijo Plovba ob obali in kopališčih.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Gorivo:** veljavni predpis ne zahteva izkrcanja potnikov, je pa to dobra praksa. Izkrcaj jih pred točenjem in jih vkrcaj šele, ko natočiš gorivo.\n\n**Na vhodu v pristanišče:** kdo komu odstopi pot, obravnava lekcija Ozki kanali in vhodi v pristanišča. Kanal ali ožino prečkaj **po najkrajši poti**, pravokotno na njuno smer. Predpis tega pravila ne določa (COLREG to zahteva pri sistemih ločene plovbe), zato ga upoštevaj kot dobro prakso.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Dobra praksa: gorivo natoči, ko se potniki izkrcajo.",
					"Plovilo do 20 m se znotraj 1 NM od vhoda v pristanišče umika večjemu plovilu.",
					"Plovilo, ki vpluje, ne sme ovirati plovila, ki izpluje.",
					"V pristanišču so prepovedani kopanje, potapljanje, kurjenje in privezovanje na plovne oznake.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "propisi-034",
			},
		],
		cheatSheet: [
			"Red v pristanišču zagotavlja upravljavec, nadzoruje ga kapitanija.",
			"V pristanišču so prepovedani kopanje in potapljanje (brez izjem), kurjenje, privez na plovne oznake in vrtenje propelerja zunaj manevra.",
			"Glisiranje samo več kot 300 m od obale. Do 300 m od obale in na pristopu k pristanišču največ 8 vozlov.",
			"Dobra praksa: gorivo toči brez potnikov na čolnu.",
			"Plovilo do 20 m: znotraj 1 NM od vhoda v pristanišče se umikaj večjim plovilom.",
			"Kanal prečkaj pravokotno, po najkrajši poti.",
		],
		source: "original",
	},
];

export default translation;
