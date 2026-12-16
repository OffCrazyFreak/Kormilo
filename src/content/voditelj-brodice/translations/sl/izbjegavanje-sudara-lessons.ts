import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "osmatranje-i-rizik-sudara",
		area: "izbjegavanje-sudara",
		order: 1,
		title: "Opazovanje in nevarnost trčenja",
		summary: "Kako pravočasno opaziš nevarnost in se pravilno odzoveš.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Pravila za izogibanje trčenju (COLREG) veljajo za vsa plovila na morju, od pedalina do tankerja. Preden ugotavljaš, kdo ima prednost, imaš tri osnovne naloge: **opazuj**, **pluj z varno hitrostjo** in **presodi, ali obstaja nevarnost trčenja**.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Opazovanje** pomeni, da ves čas gledaš in poslušaš dogajanje okoli sebe ter uporabljaš vse razpoložljive pripomočke (radar, VHF). Večina trčenj manjših plovil se zgodi, ker nekdo ni gledal.\n\n**Varna hitrost** je tista, pri kateri lahko pravočasno zaviješ ali se ustaviš. Odvisna je od vidljivosti, prometa, vetra, morja in tvojega plovila. Enotne hitrosti za vse razmere ni.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Spremljaj smer do drugega plovila. Če se ne spreminja, kurza vodita v isto točko.",
				props: {
					focus: "constant-bearing",
				},
			},
			{
				type: "remember",
				level: "common",
				title: "Kako prepoznaš nevarnost",
				items: [
					"Smer do plovila se ne spreminja in plovilo je vse bližje. Obstaja nevarnost trčenja.",
					"Premčni kot se hitro manjša: plovilo bo šlo pred tvojim premcem.",
					"Premčni kot hitro raste: plovilo bo šlo za tvojo krmo.",
					"V dvomu ravnaj, kot da nevarnost obstaja.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Odzovi se **pravočasno in jasno**. Zavij toliko, da drugo plovilo takoj opazi spremembo. Zaporedje majhnih zavojev ga lahko zmede. Po potrebi zmanjšaj hitrost ali se ustavi.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-001",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-003",
			},
		],
		cheatSheet: [
			"Opazuj z vidom, sluhom in vsemi razpoložljivimi sredstvi.",
			"Varno hitrost prilagodi razmeram.",
			"Smer se ne spreminja in razdalja se manjša: nevarnost trčenja.",
			"Odzovi se zgodaj in jasno ter se izogibaj več zaporednim majhnim spremembam.",
		],
		source: "original",
	},
	{
		slug: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		order: 2,
		title: "Srečanje v nasprotnih kurzih",
		summary:
			"Dve motorni plovili plujeta drugo proti drugemu. Obe zavijeta desno.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ko dve motorni plovili plujeta drugo proti drugemu, s premcema naravnost ali skoraj naravnost drugo proti drugemu, **obe zavijeta desno**. Mimo plujeta z levima bokoma drugo ob drugem.\n\nPri srečanju nima prednosti nobeno plovilo. Ukrepati morata obe.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Srečanje v nasprotnih kurzih: obe plovili zavijeta desno.",
				props: {
					situation: "head-on",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Kako je videti ponoči",
				markdown:
					"Proti tebi prihaja velika ladja. Vidiš obe bočni luči, rdečo in zeleno, ter dve beli jamborni luči naravnost drugo nad drugo. Če vidiš obe bočni luči, ti ladja pluje naravnost naproti, zato zavij desno.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Pri srečanju obe plovili zavijeta desno.",
					"Če ne veš, ali gre za srečanje ali križanje, ravnaj kot pri srečanju.",
					"Drugo plovilo mora jasno videti tvoj zavoj.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-008",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-009",
			},
		],
		cheatSheet: [
			"Premec proti premcu: obe motorni plovili zavijeta desno.",
			"Ponoči vidiš obe bočni luči.",
			"V dvomu ravnaj kot pri srečanju.",
		],
		source: "original",
	},
	{
		slug: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		order: 3,
		title: "Križanje kurzov",
		summary:
			"Kdo se umakne, ko se kurza križata, in kaj naredi plovilo s prednostjo.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ko se kurza dveh motornih plovil križata, **se umakne plovilo, ki ima drugo na svoji desni strani**. Drugo plovilo ima prednost.\n\nPonoči to zlahka prepoznaš: če na plovilu na svoji desni vidiš **rdečo** (levo) luč, se umakneš ti.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Poglej, kdo se umakne pri križanju, nato izberi druge primere in jih primerjaj.",
				props: {
					situation: "crossing",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Dve vlogi",
				columns: ["Plovilo, ki se umika", "Plovilo s prednostjo"],
				rows: [
					["drugo plovilo imaš na desni", "drugo plovilo imaš na levi"],
					["ukrepa zgodaj in jasno", "ohranja kurz in hitrost"],
					[
						"zavije desno in pluje za krmo drugega plovila",
						"spremlja, kako ravna drugo plovilo",
					],
					[
						"ne prečka smeri pred premcem drugega plovila",
						"če drugo plovilo ne ukrepa: pet kratkih signalov",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Tudi plovilo s prednostjo mora preprečiti trčenje. Če se drugo plovilo ne umika, daj **pet kratkih** signalov. Če še vedno ne ukrepa, se lahko tudi ti začneš umikati. Ko drugo plovilo samo ne more več preprečiti trčenja, **moraš** ukrepati. Pri tem ne zavijaj levo proti plovilu, ki ga imaš na levi strani.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Drugo plovilo je na desni: umakneš se ti.",
					"Vidiš rdečo luč: umakni se. Vidiš zeleno: ohrani kurz in spremljaj drugo plovilo.",
					"Umakneš se tako, da zaviješ desno in pluješ za krmo.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-015",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-016",
			},
		],
		cheatSheet: [
			"Umakne se plovilo, ki ima drugo plovilo na desni.",
			"Plovilo s prednostjo ohrani kurz in hitrost.",
			"Umakneš se desno, za krmo drugega plovila.",
			"Drugo plovilo ne ukrepa: daj pet kratkih signalov, nato se umakni tudi ti.",
		],
		source: "original",
	},
	{
		slug: "pretjecanje",
		area: "izbjegavanje-sudara",
		order: 4,
		title: "Prehitevanje",
		summary: "Kdor prehiteva, se vedno umika.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Prehitevaš, ko se drugemu plovilu približuješ od zadaj, iz smeri **več kot 22,5° za njegovo prečnico**. Ponoči takrat vidiš samo njegovo krmno luč, nobene od bočnih.\n\nPlovilo, ki prehiteva, se **vedno umika**, ne glede na to, ali je motorno, jadra ali spada v drugo skupino.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Sektor prehitevanja je za prečnico drugega plovila.",
				props: {
					situation: "overtaking",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Na odprtem morju lahko pluješ mimo po kateri koli strani, vendar ohrani razdaljo in **ne sekaj njegovega kurza pred premcem**, dokler ga povsem ne prehitiš. Plovilo, ki prehiteva, ostaneš, dokler ga ne prehitiš in se od njega ne oddaljiš, tudi če se kot medtem spremeni.\n\nV ozkem kanalu se za prehitevanje dogovoriš z zvočnimi signali.",
			},
			{
				type: "visual",
				level: "common",
				visual: "overtaking-zone",
				caption:
					"Premakni svoj čoln okoli drugega plovila in nato izvedi prehitevanje do konca.",
				props: {
					mode: "pass",
				},
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Kdor prehiteva, se umika.",
					"Jadrnica, ki prehiteva, nima prednosti.",
					"Plovilu, ki ga prehitevaš, ne sekaj kurza.",
					"V dvomu ravnaj kot pri prehitevanju.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-020",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-021",
			},
		],
		cheatSheet: [
			"Prehitevanje: približuješ se več kot 22,5° za prečnico.",
			"Plovilo, ki prehiteva, se vedno umika.",
			"Pluj mimo po kateri koli strani in ne sekaj kurza pred premcem.",
		],
		source: "original",
	},
	{
		slug: "jedrilice-medusobno",
		area: "izbjegavanje-sudara",
		order: 5,
		title: "Jadrnice med seboj in v odnosu do motornih plovil",
		summary:
			"Pravila o strani vetra in privetrju ter odnos med jadrnico in motornim plovilom.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Za dve jadrnici pod jadri je pravilo odvisno od tega, s katere strani imata veter. Stran vetra določiš po glavnem jadru. Veter prihaja s strani, **nasprotne** tisti, na kateri je glavno jadro.",
			},
			{
				type: "table",
				level: "common",
				caption: "Dve jadrnici",
				columns: ["Položaj", "Kdo se umakne"],
				rows: [
					["veter v različna boka", "jadrnica, ki ima veter z leve strani"],
					["veter v isti bok", "jadrnica v privetrju (bližje vetru)"],
					[
						"druga jadrnica je v privetrju in ne vidiš, s katere strani ima veter",
						"ti, če imaš veter z leve strani",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Poglej, katera jadrnica se umakne, ko veter piha v različna boka, in primerjaj z vetrom v isti bok.",
				props: {
					situation: "sail-opposite-tacks",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Veter v isti bok: umakne se jadrnica bližje vetru.",
				props: {
					situation: "sail-same-tack",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Motorno plovilo se umakne jadrnici** pod jadri. Dve izjemi: jadrnica, ki prehiteva, se umika. V ozkem kanalu pa jadrnica ne sme ovirati velike ladje, ki lahko pluje samo po kanalu.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Različna boka: umakne se jadrnica, ki ima veter z leve.",
					"Isti bok: umakne se jadrnica v privetrju.",
					"Motorno plovilo se umakne jadrnici, razen če jadrnica prehiteva.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-023",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-024",
			},
		],
		cheatSheet: [
			"Veter v različna boka: umakne se jadrnica, ki ima veter z leve.",
			"Veter v isti bok: umakne se jadrnica v privetrju.",
			"Privetrje je na nasprotni strani od glavnega jadra.",
			"Motorno plovilo se umakne jadrnici pod jadri.",
		],
		source: "original",
	},
	{
		slug: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		order: 6,
		title: "Kdo se komu umakne",
		summary:
			"Vrstni red plovil: težje ko se plovilo umakne, večjo prednost ima.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ko se srečajo različne vrste plovil, velja preprosto pravilo: **umakne se tisto, ki to lažje stori**. Motorno plovilo je najbolj okretno in se zato umakne skoraj vsem drugim.",
			},
			{
				type: "table",
				level: "common",
				caption: "Od največje prednosti do najmanjše",
				columns: ["Plovilo", "Komu se umakne"],
				rows: [
					[
						"Plovilo, ki ne more manevrirati, ali plovilo z omejeno sposobnostjo manevriranja",
						"nobenemu na tem seznamu",
					],
					["Ribiško plovilo med ribolovom", "obema zgoraj"],
					["Jadrnica pod jadri", "trem zgoraj"],
					["Motorno plovilo", "vsem zgoraj"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Plovila, **omejenega z ugrezom** (tri rdeče luči ali valj), ne smeš ovirati, razen če tvoje plovilo ne more manevrirati ali ima omejeno sposobnost manevriranja.\n\nZa prehitevanje in ozke kanale veljajo posebna pravila tudi tu: kdor prehiteva, se umika.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Na vrhu sta plovilo, ki ne more manevrirati, in plovilo z omejeno sposobnostjo manevriranja.",
					"Sledijo ribiško plovilo, jadrnica in motorno plovilo.",
					"Plovila, omejenega z ugrezom, ne oviraj.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-027",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-029",
			},
		],
		cheatSheet: [
			"Vrstni red: plovilo, ki ne more manevrirati, plovilo z omejeno sposobnostjo manevriranja, ribiško plovilo, jadrnica, motorno plovilo.",
			"Motorno plovilo se umakne vsem pred sabo na seznamu.",
			"Plovila, omejenega z ugrezom, ne oviraj.",
		],
		source: "original",
	},
	{
		slug: "uski-kanali-i-luke",
		area: "izbjegavanje-sudara",
		order: 7,
		title: "Ozki kanali in vhodi v pristanišča",
		summary:
			"Desni rob kanala, velike ladje in prednost pri izplutju iz pristanišča.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"V ozkem kanalu se drži **desnega roba**, kolikor je varno. Plovila, krajša od 20 m, jadrnice in ribiška plovila ne smejo ovirati ladje, ki lahko varno pluje samo v kanalu.\n\nNe prečkaj kanala, če bi to oviralo tako ladjo. V kanalu se zasidraj samo, če je nujno.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Ozki kanal: desni rob in signal pred ovinkom.",
				props: {
					situation: "narrow-channel",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Pred ovinkom, za katerega ne vidiš, daj **en dolg** signal. Za prehitevanje v kanalu se dogovoriš z zvočnimi signali. Prehitevaš samo s soglasjem.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Na izpitu se učiš, da ima **plovilo, ki izpluje iz pristanišča, prednost** pred plovilom, ki vpluje. Pravilo je zapisano v predpisu Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, 46. člen, 2. odstavek): plovila, ki vplujejo, ne smejo ovirati tistih, ki izplujejo. COLREG tega pravila ne vsebuje. Izjema velja zaradi velikosti: plovilo do **20 m** dolžine se mora v pristanišču in v polkrogu **1 NM** od vhoda umakniti večjemu plovilu (46. člen, 1. odstavek). Če s čolnom izpluješ, zato spusti naprej velik trajekt, ki vpluje. Če plovilo s prednostjo presodi, da drugo plovilo ne upošteva teh pravil, ga mora opozoriti z najmanj petimi kratkimi in hitrimi zvočnimi signali.",
			},
			{
				type: "visual",
				level: "common",
				visual: "harbour-entry",
				caption:
					"Vhod v pristanišče: velikost plovila ima prednost pred izplutjem.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Kanal: desni rob.",
					"Pod 20 m: v kanalu ne oviraj velike ladje.",
					"Plovilo, ki izpluje, ima prednost pred tistim, ki vpluje. Plovilo do 20 m se blizu vhoda vedno umakne večjemu.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Sheme ločene plovbe** so prometni pasovi za velike ladje, podobni avtocestam. Pluj v smeri pasu. Če ga moraš prečkati, izberi kurz čim bližje pravemu kotu. Plovilo, krajše od 20 m, in jadrnica ne smeta ovirati ladij na pasu.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-032",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-034",
			},
		],
		cheatSheet: [
			"V kanalu pluj ob desnem robu.",
			"Plovila, krajša od 20 m, in jadrnice v kanalu ne ovirajo velikih ladij.",
			"En dolg signal pred ovinkom.",
			"Izplutje iz pristanišča ima prednost (NN 52/25, 46. člen, 2. odstavek). S plovilom do 20 m se umakni večjemu v območju do 1 NM od vhoda (1. odstavek).",
		],
		source: "original",
	},
	{
		slug: "plovidba-u-smanjenoj-vidljivosti",
		area: "izbjegavanje-sudara",
		order: 8,
		title: "Plovba v megli",
		summary:
			"Ko se plovila ne vidijo, nima nobeno prednosti. Upočasni in se previdno umikaj.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"V megli, dežju ali snegu se plovila ne vidijo. Takrat **nobeno plovilo nima prednosti**. Vsako pluje z varno hitrostjo, prilagojeno vidljivosti, ima motor pripravljen na hiter manever in daje signale za meglo.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Če zaslišiš signal pred prečnico, upočasni do najmanjše hitrosti, pri kateri še lahko krmariš. Po potrebi se ustavi.",
					"Plovilo zaznaš samo na radarju pred prečnico: ne zavijaj levo, razen če ga prehitevaš.",
					"Plovilo je ob boku ali za prečnico: ne zavijaj proti njemu.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "sound-signal-player",
				caption: "Prepoznaj, kdo se oglaša v megli.",
				props: {
					set: "fog",
					mode: "quiz",
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Če z majhnim čolnom vpluješ v gosto meglo, upočasni, prižgi luči, oglašaj se z zvočnim signalom in pluj stran od plovnih poti velikih ladij.",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-037",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-036",
			},
		],
		cheatSheet: [
			"V megli nima nihče prednosti. Vsi se umikajo.",
			"Signal pred prečnico: upočasni ali se ustavi.",
			"Radarski stik spredaj: ne zavijaj levo.",
		],
		source: "original",
	},
];

export default translation;
