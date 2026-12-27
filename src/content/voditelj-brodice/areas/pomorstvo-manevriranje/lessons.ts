import type { ILesson } from "@/content/types";

const lessons: ILesson<"pomorstvo-manevriranje">[] = [
	{
		slug: "tipovi-brodica",
		area: "pomorstvo-manevriranje",
		order: 1,
		title: "Tipovi brodica i gradnja",
		summary:
			"Pasara, gajeta, leut i ostale: po čemu ih prepoznaješ i od čega se grade.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Brodice dijelimo na više načina:\n\n- po **namjeni**: osobne, gospodarske, javne;\n- po **pogonu**: vesla, jedra, motor;\n- po **obliku trupa**: deplasmanske (plove kroz vodu), gliserske (izdignu se i klize po površini), katamarani;\n- po **tipu**, a tu su naše tradicijske brodice.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tradicijski tipovi brodica",
				columns: ["Tip", "Kako ga prepoznaješ"],
				rows: [
					[
						"Pasara",
						"ravno odsječena krma (zrcalo), šiljast pramac; česta brodica za izlete",
					],
					[
						"Gajeta",
						"šiljast pramac i šiljasta krma, široka i stabilna; ribarska",
					],
					["Guc", "sličan gajeti, ali uži"],
					["Leut", "šiljast pramac i krma, na pramcu istaknut kljun (rilo)"],
					["Batana", "ravno dno i ravna krma; mala ribarska brodica"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-types",
				caption:
					"Tipovi brodica: dodirni tip i usporedi trup sa strane i odozgo",
				props: { type: "gajeta" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Uz njih su tu **gliseri**, **skuteri** i **jedrilice**.\n\n**Materijali:** najčešće **stakloplastika** i **drvo**. Manje brodice rade se od **gume** (gumenjaci, često s tvrdim dnom i zračnim cijevima, tubusima), a ima i aluminija, čelika i vodootporne šperploče.\n\nDrvene brodice mogu imati daske slagane jednu uz drugu ili preklopljene, a gumene se lijepe.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Pasara ima zrcalo, ravno odsječenu krmu.",
					"Gajeta i leut imaju šiljast pramac i krmu.",
					"Batana ima ravno dno.",
					"Najčešći materijali: stakloplastika i drvo.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-001" },
		],
		cheatSheet: [
			"Pasara: zrcalo na krmi.",
			"Gajeta: šiljast pramac i krma, široka.",
			"Guc: uža gajeta; leut: istaknut kljun na pramcu.",
			"Batana: ravno dno, ravna krma.",
			"Materijali: stakloplastika, drvo, guma, aluminij.",
		],
		source: "original",
	},
	{
		slug: "dimenzije-i-stabilnost",
		area: "pomorstvo-manevriranje",
		order: 2,
		title: "Dimenzije i stabilnost",
		summary:
			"Duljina, širina, visina i gaz, i zašto brodica ne smije biti krivo nakrcana.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Glavne dimenzije",
				columns: ["Dimenzija", "Što mjeri"],
				rows: [
					[
						"Duljina trupa",
						"od krajnje pramčane do krajnje krmene točke trupa, bez kormila, kosnika i krmenih platformi",
					],
					["Širina", "najveća udaljenost između bokova"],
					["Visina", "od kobilice do palube ili ruba boka"],
					["Gaz", "od kobilice do vodene linije, koliko je brodica uronjena"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-dimensions",
				caption: "Duljina, širina, visina i gaz na brodici",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Stabilnost** je sposobnost brodice da se sama vrati u uspravan položaj kad je val, vjetar ili naglo skretanje nagne.\n\nNajveći neprijatelj stabilnosti male brodice su **ljudi koji se rasporede na jednu stranu** ili svi odjednom ustanu. Isto vrijedi za teret koji klizi.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Kako krcati:\n\n- teret rasporedi ravnomjerno po duljini i širini;\n- **teže stvari dolje**, lakše gore;\n- učvrsti teret da se ne pomiče;\n- ne krcaj više ljudi ni tereta nego što piše u upisnom listu.\n\nGospodarske brodice imaju na oba boka ucrtanu **teretnu vodenu liniju**. Ako je ona pod vodom, brodica je prekrcana.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Plovidba nagnuta na jedan bok ili s pramcem previše uronjenim ili izdignutim je opasna, neudobna i troši više goriva. Prije isplovljenja rasporedi ljude tako da brodica bude ravna.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Gaz je udaljenost od kobilice do vodene linije.",
					"Teže stvari idu dolje i u sredinu.",
					"Kod male brodice najopasnije je kad su ljudi na jednoj strani.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-005" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-007" },
		],
		cheatSheet: [
			"Dimenzije: duljina, širina, visina, gaz.",
			"Stabilnost: brodica se sama vraća u ravan položaj.",
			"Teret dolje, ravnomjerno, učvršćen.",
			"Gospodarske brodice: teretna vodena linija na oba boka.",
		],
		source: "original",
	},
	{
		slug: "konopi",
		area: "pomorstvo-manevriranje",
		order: 3,
		title: "Konopi i briga o njima",
		summary: "Od čega su konopi, kako ih čuvati i kad ih baciti.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Na brodici konopima vežeš brodicu, sidriš se, tegliš i spašavaš. Danas su gotovo svi konopi od **umjetnih vlakana**: jaki su, ne trunu i ne upijaju puno vode. Mnogi i plutaju, pa ne završe u vijku.\n\n**Čelična užad** viđaš na ribarskim i teretnim brodicama i na jedrilicama. Konopi od biljnih vlakana danas su rijetki jer trunu.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Kako čuvati konop:\n\n- skloni ga od **sunca**, jer UV zrake slabe vlakna;\n- isperi ga i osuši prije spremanja;\n- ne vuci ga preko oštrih rubova;\n- slagaj ga u krug da se ne zapetlja.\n\nKad vidiš **puknute niti**, istrošen dio ili tvrdo, ispucalo mjesto, konop zamijeni.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapamti",
				items: [
					"Konopi su danas od umjetnih vlakana.",
					"Sunce i trenje su glavni neprijatelji konopa.",
					"Puknute niti znače: zamijeni konop.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-009",
			},
		],
		cheatSheet: [
			"Konopi od umjetnih vlakana: jaki, ne trunu.",
			"Čelična užad: ribarske, teretne brodice i jedrilice.",
			"Čuvaj od sunca i oštrih rubova.",
			"Puknute niti: konop odmah zamijeni.",
		],
		source: "original",
	},
	{
		slug: "uzlovi",
		area: "pomorstvo-manevriranje",
		order: 4,
		title: "Uzlovi koje moraš znati",
		summary:
			"Pašnjak, muški, zastavni, vrzni, sidreni uzao i osmica: kako se vežu i čemu služe.",
		level: "common",
		minutes: 9,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Na ispitu ćeš vjerojatno vezati jedan ili dva uzla, najčešće **pašnjak**. Dobar pomorski uzao drži pod opterećenjem, a lako se odveže kad ga rasteretiš.\n\nDva naziva koja ćeš čuti: **slobodni kraj** je kraj konopa kojim vežeš, a **stojeći dio** je ostatak konopa.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Pašnjak korak po korak",
				props: { knot: "pasnjak" },
			},
			{
				type: "example",
				level: "common",
				title: "Pašnjak u četiri koraka",
				markdown:
					'1. Na stojećem dijelu napravi malu petlju ("rupu"). Dio prema slobodnom kraju leži preko stojećeg dijela.\n2. Slobodni kraj provuci kroz rupu odozdo prema gore.\n3. Kraj provuci iza stojećeg dijela.\n4. Vrati kraj kroz istu rupu prema dolje i zategni.\n\nPomoć za pamćenje: zec izađe iz rupe, obiđe drvo i vrati se u rupu.',
			},
			{
				type: "table",
				level: "common",
				caption: "Koji uzao za što",
				columns: ["Uzao", "Čemu služi"],
				rows: [
					[
						"Pašnjak",
						"čvrsta omča na kraju konopa koja se ne steže; za vez na bitvu, spašavanje osobe",
					],
					["Muški uzao", "spaja dva konopa iste debljine"],
					[
						"Zastavni uzao",
						"spaja dva konopa različite debljine, ili konop s omčom zastave",
					],
					[
						"Vrzni uzao",
						"brzi vez za stup, ogradu ili bitvu; vješanje bokobrana",
					],
					[
						"Sidreni uzao",
						"vezanje konopa za kolut (oko) sidra ili za škopac sidrenog lanca",
					],
					[
						"Osmica",
						"zadebljanje na kraju da konop ne isklizne kroz koloturnik ili rupu",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Usporedi: muški, zastavni i vrzni uzao",
				props: { knot: "muski", compare: ["muski", "zastavni", "vrzni"] },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					'Muški uzao vežeš ovako: desni kraj preko lijevog, pa lijevi preko desnog. Ako oba puta prebaciš isti kraj na istu stranu, dobiješ "ženski" uzao koji lako popusti. Vrzni uzao može skliznuti kad se opterećenje stalno mijenja, pa ga za duži vez osiguraj još jednim polu-uzlom.',
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Zastavni uzao korak po korak: zavoj radiš na debljem konopu, a tanji obavija oko njega",
				props: { knot: "zastavni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Vrzni uzao korak po korak",
				props: { knot: "vrzni" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Osmica korak po korak",
				props: { knot: "osmica" },
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Sidreni uzao korak po korak: drži i kad konop stalno vuče i popušta",
				props: { knot: "sidreni" },
			},
			{
				type: "example",
				level: "common",
				title: "Sidreni uzao u četiri koraka",
				markdown:
					"1. Slobodni kraj provuci **dvaput** kroz kolut sidra ili škopac lanca. Drugi zavoj ostavi malo labav.\n2. Kraj prebaci preko stojećeg dijela i provuci ga **ispod oba zavoja**. To je prvi polu-uzao.\n3. Kraj još jednom obiđi oko stojećeg dijela i provuci ga kroz petlju koju si upravo napravio. To je drugi polu-uzao.\n4. Zategni, a kraj podveži tankim konopom uz stojeći dio, jer sidro ne odvezuješ svaki dan.\n\nUzao vježbaj na pravom konopu dok ti pokreti ne uđu u ruke.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Najčešće se traže muški, pašnjak, vrzni i zastavni uzao. Uz njih vježbaj osmicu, plutačni (za prsten plutače), sidreni i štipni uzao.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapamti",
				items: [
					"Pašnjak: omča koja se ne steže.",
					"Muški: dva jednaka konopa. Zastavni: dva različita.",
					"Vrzni: brzo na stup ili bokobran. Sidreni: konop na sidro.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-010",
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-012",
			},
		],
		cheatSheet: [
			"Pašnjak: nepomična omča, ključni ispitni uzao.",
			"Muški uzao: dva konopa iste debljine.",
			"Zastavni uzao: dva konopa različite debljine.",
			"Vrzni uzao: brzi vez na stup ili bokobran.",
			"Sidreni uzao: dva zavoja kroz kolut sidra, dva polu-uzla, kraj podvezan.",
			"Osmica: kraj ne isklizne.",
		],
		source: "original",
	},
	{
		slug: "sile-vijak-kormilo",
		area: "pomorstvo-manevriranje",
		order: 5,
		title: "Sile na brodicu, vijak i kormilo",
		summary:
			"Što gura tvoju brodicu i kako vijak pri vožnji krmom zakreće krmu.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Kad manevriraš, na brodicu djeluju dvije vrste sila:\n\n- **vanjske**: vjetar, struja, valovi i plitko more;\n- **unutarnje**, kojima ti upravljaš: vijak, kormilo, sidro i konopi.\n\nDobar voditelj vanjske sile koristi kad mu pomažu i umanjuje ih kad mu smetaju.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kormilo** djeluje jer voda struji preko njega. Kad voziš naprijed, mlaz vijka udara u kormilo i brodica dobro sluša. Kad voziš **krmom** (unatrag), kormilo gotovo da i ne djeluje.\n\nKlasično kormilo zakreće se do otprilike 35 stupnjeva u svaku stranu.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Izboj krme.** Vijak koji se pri vožnji naprijed vrti udesno zove se **desnokretni**. Kad s njim voziš krmom, krma se zanosi **ulijevo**. Lijevokretni vijak krmu zanosi udesno.\n\nZato je s desnokretnim vijkom lakše pristati **lijevim bokom**: kratka vožnja krmom na kraju zaustavi brodicu i privuče krmu obali.",
			},
			{
				type: "visual",
				level: "B",
				visual: "propeller-walk",
				caption: "Promijeni vijak i vožnju i gledaj kamo ide krma.",
				props: { propeller: "desnokretni", gear: "krmom" },
			},
			{
				type: "example",
				level: "B",
				title: "Dva motora",
				markdown:
					"Brodica s dva vijka obično ima vijke koji se vrte prema van, pa se izboj poništava. Okret u mjestu ulijevo: **desni motor naprijed, lijevi krmom**. Udesno obrnuto.\n\nNeke brodice imaju i **pramčani potiskivač** (bow thruster), mali vijak u pramcu koji gura pramac lijevo ili desno.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Vanjske sile: vjetar, struja, valovi, plitko more.",
					"Vožnja krmom: kormilo slabo djeluje.",
					"Desnokretni vijak krmom zanosi krmu ulijevo, pa pristaješ lijevim bokom.",
					"Okret udesno s dva motora: lijevi naprijed, desni krmom.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-015" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-016" },
		],
		cheatSheet: [
			"Vanjske sile: vjetar, struja, valovi, plitko more.",
			"Unutarnje sile: vijak, kormilo, sidro, konopi.",
			"Desnokretni vijak krmom: krma ide ulijevo.",
			"Lakše pristajanje: bokom suprotnim od smjera vrtnje vijka.",
			"Dva vijka, okret udesno: lijevi naprijed, desni krmom.",
		],
		source: "original",
	},
	{
		slug: "pristajanje-i-vez",
		area: "pomorstvo-manevriranje",
		order: 6,
		title: "Pristajanje i vez",
		summary:
			"Kako se pripremiti, prići obali i vezati brodicu s tri konopa ili u četverovez.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Prije pristajanja sve pripremi na vrijeme: **bokobrane** objesi na stranu kojom pristaješ, konope složi na pramac i krmu, a posadi reci tko što radi. Nitko ne skače na obalu dok brodica ne stane.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Prilazi **polako**, s malo gasa, jer polako uvijek možeš popraviti, a brzo ne možeš. Kad god možeš, prilazi **pramcem u vjetar** ili struju: tako lakše stojiš na mjestu i imaš kontrolu.\n\nAko vjetar puše jako s obale ili prema obali, a ne možeš sigurno prići, okreni se na sidru i pristani krmom.",
			},
			{
				type: "table",
				level: "B",
				caption: "Konopi za vez bokom",
				columns: ["Konop", "Čemu služi"],
				rows: [
					["Pramčani", "drži pramac uz obalu"],
					["Krmeni", "drži krmu uz obalu"],
					["Špring", "sprječava da brodica klizi naprijed ili natrag uz obalu"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Brodica se može vezati:\n\n- **bokom** uz obalu ili uz drugo plovilo;\n- u **četverovez**: krma vezana za obalu, a pramac na sidru ili na plutači (mooringu). Tako stane više plovila uz istu obalu, i to je najčešći vez u našim lukama i marinama.\n\nPri isplovljavanju koristi motor, kormilo i konope zajedno. Na primjer, uz špring možeš odmaknuti pramac ili krmu od obale.",
			},
			{
				type: "visual",
				level: "B",
				visual: "mooring-lines",
				caption: "Prebaci između veza bokom i četverovezom.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Pripremi bokobrane i konope prije prilaza.",
					"Prilazi polako, po mogućnosti pramcem u vjetar.",
					"Vez bokom: pramčani, krmeni i špring.",
					"Četverovez: krma na obalu, pramac na sidro ili plutaču.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-018" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-019" },
		],
		cheatSheet: [
			"Bokobrani i konopi spremni prije prilaza.",
			"Prilaz polako, pramcem u vjetar ili struju.",
			"Tri konopa: pramčani, krmeni, špring.",
			"Četverovez: krma obala, pramac sidro ili mooring.",
		],
		source: "original",
	},
	{
		slug: "sidrenje",
		area: "pomorstvo-manevriranje",
		order: 7,
		title: "Sidrenje",
		summary:
			"Gdje se sidriti, koliko teško sidro trebaš, koliko lanca dati i kako provjeriti drži li sidro.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Sidro mora tri stvari: **dobro se ukopati**, **dobro držati** i **lako se izvući**.\n\nZato je dno važno:\n\n- **mulj i pijesak**: najbolje, sidro se lijepo ukopa;\n- **šljunak**: drži slabije, dobro samo po mirnom vremenu;\n- **kamen**: najgore, sidro ne drži ili se zaglavi.\n\nVrstu dna vidiš na pomorskoj karti (slova M, P, Š, K).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Koliko lanca ili konopa?** Izmjeri okomitu udaljenost od dna do mjesta na pramcu s kojeg izlazi lanac ili konop. Zbroji dubinu mora i visinu tog mjesta iznad vode. U mirnim uvjetima **3 do 4 puta taj zbroj** može biti polazište. Prilagodi duljinu vjetru, valovima, struji, promjeni razine mora, vrsti dna i opremi. Kad puše, kad očekuješ vjetar ili ostaješ preko noći, računaj na veću duljinu.\n\nPrimjer: pri dubini od 5 m i visini pramca od 1 m računaš 3 do 4 puta 6 m, što daje 18 do 24 m lanca.\n\nMisli i na **krug zaokreta**: brodica se oko sidra okreće u krugu čiji je polumjer od sidra do krme. U tom krugu ne smije biti drugih plovila ni plićina.",
			},
			{
				type: "visual",
				level: "B",
				visual: "anchoring-scope",
				caption:
					"Pomakni dubinu i vidi koliko lanca trebaš i kako se brodica okreće oko sidra.",
				props: { depth: 5 },
			},
			{
				type: "example",
				level: "B",
				title: "Postupak sidrenja",
				markdown:
					"1. Na karti provjeri dno, dubinu i zabrane (kabeli, cjevovodi).\n2. Polako priđi točki sidrenja **uz vjetar ili struju** (pramcem prema njima).\n3. Zaustavi brodicu i **spusti** sidro, nemoj ga bacati.\n4. Pusti da te vjetar odgura unatrag i popuštaj lanac.\n5. Lagano zavozi krmom da se sidro ukopa.\n6. Zapamti dvije točke na obali i povremeno provjeri da se ne pomičeš.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ne sidri iznad **kabela i cjevovoda** (vidi lekciju Znakovi na karti), u plovnim putovima ni na mjestima gdje je sidrenje zabranjeno. Brodica se u pravilu sidri jednim sidrom, da se lanci ne zapetljaju.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Poznati tipovi sidara su **Danforth** (plosnato, s dva široka kraka, dobro u pijesku i mulju), **Hall** (pomični kraci, za veće brodove) i **mačak** (četiri kraka, za male brodice).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Najmanja masa sidra po duljini trupa (Pravilnik NN 13/20, Tablica 4.1.1-1)",
				columns: ["Duljina trupa", "Glavno sidro", "Pomoćno sidro"],
				rows: [
					["3 m", "5 kg", "3 kg"],
					["4 m", "6 kg", "3 kg"],
					["5 m", "7 kg", "4 kg"],
					["6 m", "8 kg", "4 kg"],
					["7 m", "9 kg", "4 kg"],
					["8 m", "10 kg", "5 kg"],
					["9 m", "11 kg", "5 kg"],
					["10 m", "13 kg", "6 kg"],
					["11 m", "15 kg", "7 kg"],
					["12 m", "18 kg", "9 kg"],
					["13 m", "21 kg", "10 kg"],
					["14 m", "24 kg", "12 kg"],
					["15 m", "27 kg", "13 kg"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Tablica vrijedi za moderna sidra povećane sile držanja. Za **tradicionalno sidro** (na primjer s prečkom) masa mora biti **25% veća**. Propis računa na privremeno držanje brodice na sidru **u luci ili zaštićenom sidrištu**, a ne na nevrijeme daleko od obale.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Veći omjeri od 5 do 7 puta nisu ispitni broj. Masa sidra ne ide po pravilu "kilogram po metru duljine", nego po tablici u Pravilniku (NN 13/20).\n\nPijesak drži dobro samo po stabilnom, mirnom vremenu.',
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Najbolje dno: mulj i pijesak. Najgore: kamen.",
					"Lanac: u mirnim uvjetima 3 do 4 puta zbroj dubine i visine pramca iznad vode, više po vjetru.",
					"Masa sidra po Pravilniku: za 7 m glavno 9 kg, pomoćno 4 kg.",
					"Prilaz uz vjetar ili struju, sidro se spušta, zatim krmom.",
					"Nikad iznad kabela i cjevovoda.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-022" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-023" },
		],
		cheatSheet: [
			"Dno: mulj i pijesak najbolji, kamen najgori.",
			"Lanac: u mirnim uvjetima 3 do 4 puta zbroj dubine i visine pramca iznad vode, više po vjetru.",
			"Masa sidra: tablica u Pravilniku NN 13/20 (7 m: 9 kg), tradicionalno sidro +25%.",
			"Krug zaokreta: polumjer od sidra do krme.",
			"Prilaz pramcem u vjetar ili struju, sidro spustiti.",
			"Zabranjeno iznad kabela i cjevovoda.",
		],
		source: "original",
	},
	{
		slug: "plovidba-po-nevremenu",
		area: "pomorstvo-manevriranje",
		order: 8,
		title: "Plovidba po valovima i nevremenu",
		summary:
			"Kako postaviti brodicu prema valu, kako ući u luku s bočnim valom i što napraviti prije nego te uhvati nevrijeme.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Najbolje nevrijeme je ono koje dočekaš u luci. Prije isplovljenja pogledaj prognozu, a kad vidiš znakove bure ili nevere, odmah potraži zaklon.\n\nAko te nevrijeme ipak uhvati:\n\n- svi oblače **prsluke**;\n- pospremi i učvrsti sve što se može pomaknuti;\n- zatvori otvore i grotla;\n- **smanji brzinu**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kako prema valu?** Primaj val i vjetar **u pramac, pod malim kutom** (otprilike do 30 stupnjeva lijevo ili desno od pramca). Uz to podesi brzinu tako da pramac ne udara silovito u svaki val.\n\n**Izbjegavaj val u bok.** Bočni val najlakše nagne i prevrne malu brodicu. Kad val dolazi u krmu, pazi da te ne zakrene bočno na val.",
			},
			{
				type: "visual",
				level: "B",
				visual: "wave-heading",
				caption:
					"Okreni val prema pramcu, boku i krmi i pogledaj što lekcija kaže za svaki.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Ulaz u luku ili marinu s bočnim valom.** Ni tada ne dopuštaj da vjetar i val udaraju u bok. Ako je ulaz bočno na val, ne idi ravno, nego **cik-cak** ("bordižanjem"), tako da val stalno primaš koso.\n\nU luku ulaziš i iz nje izlaziš **najmanjom sigurnom brzinom** i paziš na konope koji plutaju oko drugih plovila i plutača, jer se mogu namotati na vijak.\n\nAko ostaneš bez motora, **zavlačno sidro** (platneni "padobran" bačen s pramca) drži pramac prema valu i usporava zanošenje.',
			},
			{
				type: "example",
				level: "B",
				title: "Praktični savjet (nije ispitno gradivo)",
				markdown:
					"Iskusni nautičari savjetuju: bokobrane i konope pripremi **prije** ulaza, a ne u njemu. Pričekaj zatišje između nizova većih valova i tada uđi. Drži dovoljnu brzinu da brodica sluša kormilo.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					'Buru ne pokušavaj "prejahati" otvorenim morem, nego idi u najbližu zaštićenu uvalu ili luku (vidi lekciju Bura i jugo).',
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Val u pramac pod malim kutom, smanjena brzina.",
					"Val u bok je najopasniji.",
					"Prsluci na sebe, teret učvršćen, otvori zatvoreni.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-027" },
		],
		cheatSheet: [
			"Prije isplovljenja: prognoza.",
			"Val u pramac pod malim kutom, uz smanjenu brzinu.",
			"Izbjegavaj val u bok.",
			"Ulaz u luku s bočnim valom: cik-cak, najmanja sigurna brzina.",
			"Na znakove bure odmah u zaklon.",
		],
		source: "original",
	},
	{
		slug: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		order: 9,
		title: "Čovjek u moru",
		summary:
			"Što napraviti u prvih nekoliko sekundi kad netko padne s brodice i kako ga sigurno izvući.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Kad netko padne u more, najveća opasnost u prvim sekundama je **vijak**. Zato je prvi potez uvijek isti: krmu moraš odmaknuti od osobe, da je vijak ne zahvati. Kako, piše u prvom koraku redoslijeda.",
			},
			{
				type: "example",
				level: "B",
				title: "Redoslijed",
				markdown:
					'1. Kormilo odmah do kraja na stranu pada i viči "Čovjek u moru!".\n2. **Baci kolut** ili bilo što što pluta.\n3. Jedna osoba samo **gleda i pokazuje rukom** gdje je osoba u moru i ne skida pogled s nje.\n4. Označi poziciju (tipka MOB na GPS-u, ako je imaš).\n5. Smanji brzinu i **vrati se u krugu** na mjesto pada. To je obični okret.\n6. Priđi polako, po mogućnosti pramcem u vjetar i val, tako da je osoba uz bok kraj tebe.\n7. Prije nego je dohvatiš, **ugasi motor ili ga stavi u ler**, da je vijak ne ozlijedi.',
			},
			{
				type: "visual",
				level: "B",
				visual: "man-overboard",
				caption:
					"Prođi korake i pogledaj kako se brodica vraća u krugu do osobe u moru.",
				props: { side: "desno" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ako osobu izgubiš iz vida ili je ne možeš izvući, odmah traži pomoć: **MAYDAY na VHF kanalu 16** ili poziv na **195** (MRCC Rijeka). Kapetanija preuzima potragu.\n\nVeliki brodovi umjesto običnog okreta rade **Williamsonov okret**, jer im treba puno prostora da se vrate na svoj trag.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Nikad ne vozi krmom prema osobi u moru. Izvlači je s boka ili preko krmenih stepenica.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Prvo kormilo na stranu pada, da vijak ne zahvati osobu.",
					"Baci kolut i ne skidaj pogled s osobe.",
					"Vrati se u krugu, priđi polako, ugasi motor prije izvlačenja.",
					"Ako je ne nađeš: MAYDAY na kanalu 16 ili 195.",
				],
			},
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-028" },
			{ type: "check", level: "B", questionId: "pomorstvo-manevriranje-030" },
		],
		cheatSheet: [
			"Kormilo odmah na stranu pada.",
			"Baci kolut, jedna osoba stalno pokazuje osobu u moru.",
			"Obični okret: smanji brzinu, vrati se u krugu.",
			"Motor u ler ili ugašen prije izvlačenja.",
			"Izgubljen iz vida: MAYDAY na kanalu 16 ili 195.",
		],
		source: "original",
	},
];

export default lessons;
