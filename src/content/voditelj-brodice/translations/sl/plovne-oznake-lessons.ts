import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "balisaza-i-iala",
		area: "plovne-oznake",
		order: 1,
		title: "Balisaža in IALA",
		summary:
			"Zakaj so na morju oznake, kdo jih postavlja in kaj pomeni regija IALA A.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Balisaža** je sistem oznak na morju: boje, stebri, luči in svetilniki. Kažejo ti plovno pot, nevarnosti in točke za orientacijo.\n\nPravila za oznake usklajuje **IALA**, mednarodno združenje svetilničarskih služb. Na Hrvaškem oznake postavlja in vzdržuje **Plovput** iz Splita.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Svet je razdeljen na dve **regiji**. Med seboj se razlikujeta samo po barvah leve in desne strani plovne poti.\n\n- **Regija A** (Evropa, Jadran): levo **rdeča**, desno **zelena**.\n- **Regija B** (Ameriki, Japonska, Koreja, Filipini): obratno.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Lateralne in kardinalne oznake so vrste oznak. Črki A in B označujeta regiji.",
			},
			{
				type: "table",
				level: "common",
				caption: "Pregled učne snovi",
				columns: ["Oznaka", "Kje se učiš o njej"],
				rows: [
					["Lateralna", "lekcija Lateralne oznake"],
					["Kardinalna", "lekcija Kardinalne oznake"],
					[
						"Osamljena nevarnost",
						"lekcija Osamljena nevarnost, varne vode in posebne oznake",
					],
					[
						"Varne vode",
						"lekcija Osamljena nevarnost, varne vode in posebne oznake",
					],
					[
						"Posebna",
						"lekcija Osamljena nevarnost, varne vode in posebne oznake",
					],
					[
						"Nova nevarnost",
						"lekcija Osamljena nevarnost, varne vode in posebne oznake",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Dotakni se oznake in poglej njene barve, vršni znak, luč in stran prehoda.",
				props: {
					focus: "all",
				},
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Jadran je v regiji IALA A: levo rdeča, desno zelena.",
					"Črki A in B označujeta regiji. Vrste oznak imajo svoja imena.",
					"Oznake na Hrvaškem postavlja Plovput, karte pa izdaja HHI.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-003",
			},
		],
		cheatSheet: [
			"Balisaža je sistem oznak na morju.",
			"Regija IALA A (Jadran): rdeča levo, zelena desno.",
			"Plovput postavlja in vzdržuje oznake.",
			"Šest vrst: lateralne, kardinalne, osamljena nevarnost, varne vode, posebne in nova nevarnost.",
		],
		source: "original",
	},
	{
		slug: "lateralne-oznake",
		area: "plovne-oznake",
		order: 2,
		title: "Lateralne oznake",
		summary:
			"Rdeča levo, zelena desno: oblike, vršni znaki, pristaniške luči in razcep kanala.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Lateralne oznake označujejo **levo in desno stran** kanala, prehoda ali vhoda v pristanišče.\n\nStrani veljata za **smer označevanja**, ki poteka z morja proti pristanišču. Ko vpluješ, pustiš rdečo oznako na levi in zeleno na desni. Pri izplutju je obratno.",
			},
			{
				type: "table",
				level: "common",
				caption: "Lateralne oznake v regiji A",
				columns: ["", "Leva stran", "Desna stran"],
				rows: [
					["Barva", "rdeča", "zelena"],
					["Oblika", "valj, steber ali drog", "stožec, steber ali drog"],
					["Vršni znak", "rdeč valj", "zelen stožec s konico navzgor"],
					["Luč", "rdeče", "zeleno"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption: "Obrni smer plovbe in poglej, kako se spremeni stran prehoda.",
				props: {
					focus: "lateral",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Za **pristaniške luči** velja isto pravilo. Gledano z morja proti vhodu je na levem valobranu **rdeča**, na desnem pa **zelena** luč. Vpluješ med njima.",
			},
			{
				type: "example",
				level: "common",
				title: "Kako si zapomniš",
				markdown:
					"Z morja se vračaš domov. Rdečo oznako imaš na levi, zeleno na desni. Ob izplutju iz pristanišča je obratno.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Razcep kanala:** kjer se kanal razcepi, oznaka kaže, kateri krak je glavni.\n\n- Rdeča s širokim zelenim pasom: pusti jo na levi, **glavni kanal je desno**.\n- Zelena s širokim rdečim pasom: pusti jo na desni, **glavni kanal je levo**.\n\nNjuna luč ima ritem **Fl(2+1)**: dva bliska, nato enega. Navadne lateralne oznake lahko imajo kateri koli drug ritem.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Po predpisu Pravilnik o sustavu obilježavanja plovnih putova (NN 39/20, 33. člen) in priročniku HHI Popis svjetala se **mostovi** označujejo tako: leva stran prehoda z rdečo štirikotno tablo in rdečo lučjo, desna z zelenim enakostraničnim trikotnikom (s konico navzgor) in zeleno lučjo, najvarnejši prehod pa z okroglo tablo z rdečimi in belimi navpičnimi progami in belo lučjo. Levo in desno določiš tako kot pri lateralnih oznakah, gledano z odprtega morja.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Vplutje: rdeča levo, zelena desno.",
					"Izplutje: obratno.",
					"Leva oznaka: rdeč valj. Desna: zelen stožec.",
					"Pristaniške luči z morja: rdeča levo, zelena desno.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-005",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-011",
			},
		],
		cheatSheet: [
			"Smer označevanja poteka z morja proti pristanišču.",
			"Levo: rdeča barva, valj in rdeča luč.",
			"Desno: zelena barva, stožec s konico navzgor in zelena luč.",
			"Razcep: osnovna barva kaže stran, luč ima ritem Fl(2+1), glavni kanal pa je na nasprotni strani.",
		],
		source: "original",
	},
	{
		slug: "kardinalne-oznake",
		area: "plovne-oznake",
		order: 3,
		title: "Kardinalne oznake",
		summary:
			"Črno-rumene oznake N, E, S in W: barve, stožci, luči in stran prehoda.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Kardinalna oznaka stoji ob nevarnosti (plitvini, čeri) in ti pove, **na kateri strani je varna voda**.\n\nIme oznake je stran prehoda: mimo **severne** oznake pluješ **severno** od nje, mimo južne južno, enako pa velja za vzhod in zahod. Severni kvadrant je med NW in NE, drugi sledijo v smeri urnega kazalca.",
			},
			{
				type: "visual",
				level: "common",
				visual: "cardinal-quadrant",
				caption:
					"Vodi čoln okoli nevarnosti in opazuj, katera oznaka se prikaže.",
				props: {
					mode: "explore",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Štiri kardinalne oznake",
				columns: ["Oznaka", "Stožci na vrhu", "Barve od zgoraj"],
				rows: [
					["Sever (N)", "oba s konico navzgor", "črna nad rumeno"],
					["Vzhod (E)", "z osnovama skupaj", "črna, rumeni pas, črna"],
					["Jug (S)", "oba s konico navzdol", "rumena nad črno"],
					["Zahod (W)", "s konicama skupaj", "rumena, črni pas, rumena"],
				],
			},
			{
				type: "example",
				level: "common",
				title: "Konice stožcev kažejo proti črni barvi",
				markdown:
					"Črna je tam, kamor kažejo konice stožcev. Sever: konici navzgor, črna zgoraj. Jug: konici navzdol, črna spodaj. Zahod: konici proti sredini, črni pas na sredini. Vzhod: konici navzven, črna zgoraj in spodaj.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Luči** kardinalnih oznak so vedno **bele** in hitro bliskajo (**Q** ali **VQ**, glej lekcijo Svetilniki in značilnost luči). Število bliskov sledi številčnici ure.",
			},
			{
				type: "table",
				level: "B",
				caption: "Luči kardinalnih oznak",
				columns: ["Oznaka", "Na uri", "Luč"],
				rows: [
					["Sever", "12", "neprekinjeno Q ali VQ"],
					["Vzhod", "3", "VQ(3) 5s ali Q(3) 10s"],
					["Jug", "6", "VQ(6)+LFl 10s ali Q(6)+LFl 15s"],
					["Zahod", "9", "VQ(9) 10s ali Q(9) 15s"],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Mimo oznake pluješ po strani, po kateri ima oznaka ime.",
					"Konice stožcev kažejo, kje je črna barva.",
					"Bela luč: 3 bliski za vzhod, 6 in dolg za jug, 9 za zahod, brez premora za sever.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-020",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-022",
			},
		],
		cheatSheet: [
			"Črno-rumene barve, na vrhu dva črna stožca.",
			"Ime kaže stran prehoda (mimo N pluješ severno).",
			"N konici navzgor, S navzdol, E osnovi skupaj, W konici skupaj.",
			"Bela luč po uri: N neprekinjeno, E 3, S 6 + dolg, W 9.",
		],
		source: "original",
	},
	{
		slug: "ostale-oznake",
		area: "plovne-oznake",
		order: 4,
		title: "Osamljena nevarnost, varne vode in posebne oznake",
		summary: "Druge vrste oznak in kako jih ločiš podnevi in ponoči.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "common",
				caption: "Druge oznake podnevi",
				columns: ["Oznaka", "Videz", "Vršni znak", "Pomen"],
				rows: [
					[
						"Osamljena nevarnost",
						"črna z enim ali več rdečimi pasovi",
						"dve črni krogli",
						"majhna nevarnost, obdana s plovno vodo",
					],
					[
						"Varne vode",
						"navpične rdeče in bele proge",
						"ena rdeča krogla",
						"voda okoli oznake je varna",
					],
					[
						"Posebna oznaka",
						"rumena, poljubne oblike",
						"rumeni X",
						"območje posebnega namena",
					],
					[
						"Nova nevarnost",
						"navpične modre in rumene proge",
						"rumeni pokončni križ",
						"nevarnost, ki je še ni na kartah",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption: "Primerjaj vršne znake: dve krogli, eno kroglo, X in križ.",
				props: {
					focus: "other",
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"**Osamljeno nevarnost** lahko obpluješ po kateri koli strani, vendar se ji ne približaj. **Novo nevarnost** obpluj v širokem loku. Na kartah še ni vrisana in pogosto gre za svežo razbitino.",
			},
			{
				type: "table",
				level: "B",
				caption: "Druge oznake ponoči",
				columns: ["Oznaka", "Luč"],
				rows: [
					["Osamljena nevarnost", "bela, Fl(2)"],
					[
						"Varne vode",
						"bela: Iso, Oc, en dolg blisk vsakih 10 s ali Morse A",
					],
					[
						"Posebna oznaka",
						"rumena, z ritmom, ki ga ni mogoče zamenjati z belimi lučmi drugih oznak",
					],
					[
						"Nova nevarnost",
						"izmenično modra in rumena (vsaka po 1 s, premor 0,5 s), po odločitvi kapitanije tudi racon Morse D",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Dve črni krogli: osamljena nevarnost (ponoči bela luč Fl(2)).",
					"Rdeče-bele navpične proge in rdeča krogla: varne vode.",
					"Rumena z rumenim X: posebna oznaka.",
					"Modro-rumena z rumenim križem: nova nevarnost.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "plovne-oznake-029",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-032",
			},
		],
		cheatSheet: [
			"Osamljena nevarnost: črno-rdeča oznaka, dve črni krogli, bela luč Fl(2).",
			"Varne vode: rdeče-bele navpične proge, rdeča krogla, Iso, Oc, LFl 10s ali Mo(A).",
			"Posebna oznaka: rumena, rumeni X, rumena luč.",
			"Nova nevarnost: modro-rumene proge, rumeni križ, modra in rumena luč.",
		],
		source: "original",
	},
	{
		slug: "karakteristike-svjetla",
		area: "plovne-oznake",
		order: 5,
		title: "Svetilniki in značilnost luči",
		summary:
			"Kako prebereš zapis luči na karti: barva, ritem, perioda, višina, domet in sektorji.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Vsaka pomorska luč ima svoj **ritem**, po katerem jo prepoznaš ponoči. Če zamenjaš dva svetilnika, lahko narobe določiš svoj položaj. Zato moraš znati prebrati zapis na karti.\n\nNa hrvaških kartah so barve zapisane s hrvaškimi črkami, ritem pa pogosto z mednarodno kratico.",
			},
			{
				type: "table",
				level: "B",
				caption: "Barve in ritmi",
				columns: ["Oznaka", "Pomen"],
				rows: [
					["B / C / Z / Ž", "bela / rdeča / zelena / rumena"],
					["F", "stalna luč, brez prekinitev"],
					[
						"Fl (HHI: Bl)",
						"blisk: svetloba traja krajši čas kot tema, manj kot 50 bliskov na minuto",
					],
					["Fl(4)", "skupina štirih bliskov"],
					["LFl (HHI: DBl)", "dolg blisk, najmanj 2 s"],
					["Oc (HHI: Pk)", "zatemnitvena luč: svetloba traja dlje od teme"],
					[
						"Iso (HHI: Izo)",
						"izofazna luč: svetloba in tema trajata enako dolgo",
					],
					[
						"Q / VQ (HHI: K / VK)",
						"hitri (50 do 79 na minuto) / zelo hitri (80 do 159 na minuto) bliski",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Preberimo zapis B C Bl(2) 8s 14m 12-9M",
				markdown:
					"- **B C**: luč je bela in rdeča (v različnih sektorjih)\n- **Bl(2)**: bliska v skupinah po dva\n- **8s**: skupina se ponovi vsakih 8 sekund\n- **14m**: luč je 14 m nad morjem\n- **12-9M**: bela je vidna 12 milj, rdeča 9 milj",
			},
			{
				type: "visual",
				level: "B",
				visual: "light-characteristic-reader",
				caption: "Vpiši ali izberi zapis luči in poglej, kako sveti.",
				props: {
					code: "B C Bl(2) 8s 14m 12-9M",
					showSectors: true,
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Sektorji:** mnoge luči nimajo enake barve v vseh smereh. Obarvani sektorji, najpogosteje rdeči, pokrivajo plitvine in čeri. Sektor, v katerem luči ne vidiš, je označen s "Pot" (zatemnitev).\n\nObarvani sektor lahko označuje nevarnost, beli pa lahko kaže plovno pot. Pred spremembo smeri na pomorski karti preveri svoj položaj, nevarnosti in meje sektorjev.',
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Vrstni red zapisa: barva, ritem, perioda, višina, domet.",
					"Iso: svetloba in tema trajata enako dolgo. Oc: več svetlobe. Fl: več teme.",
					"Več dometov sledi vrstnemu redu barv na začetku zapisa.",
					"Če se barva spremeni, pred spremembo smeri preveri položaj, nevarnosti in meje sektorjev.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-035",
			},
			{
				type: "check",
				level: "B",
				questionId: "plovne-oznake-038",
			},
		],
		cheatSheet: [
			"B bela, C rdeča, Z zelena, Ž rumena.",
			"Fl/Bl blisk, Oc/Pk zatemnitvena luč, Iso/Izo izofazna, LFl/DBl dolg blisk (2 s in več), Q/K hitri, VQ/VK zelo hitri.",
			"Zapis: barva, ritem, perioda (s), višina (m), domet (M).",
			"Na karti preveri meje sektorjev. Oznaka »Pot« pomeni, da v tem sektorju luči ne vidiš.",
		],
		source: "original",
	},
];

export default translation;
