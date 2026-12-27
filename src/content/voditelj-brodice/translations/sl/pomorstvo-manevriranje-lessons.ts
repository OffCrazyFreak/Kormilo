import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "tipovi-brodica",
		area: "pomorstvo-manevriranje",
		order: 1,
		title: "Tipi čolnov in gradnja",
		summary:
			"Pasara, gajeta, leut in drugi tipi: kako jih prepoznaš in iz česa jih gradijo.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Čolne delimo na več načinov:\n\n- po **namenu**: za osebno uporabo, gospodarske ali javne namene;\n- po **pogonu**: vesla, jadra ali motor;\n- po **obliki trupa**: izpodrivni (plujejo skozi vodo), gliserji (se dvignejo in drsijo po površini) in katamarani;\n- po **tipu**, med katere sodijo tradicionalni hrvaški čolni.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tradicionalni tipi čolnov",
				columns: ["Tip", "Kako ga prepoznaš"],
				rows: [
					[
						"Pasara",
						"ravno odrezana krma (krmno zrcalo), koničast premec; pogost čoln za izlete",
					],
					[
						"Gajeta",
						"koničast premec in koničasta krma, širok in stabilen ribiški čoln",
					],
					["Guc", "podoben gajeti, vendar ožji"],
					[
						"Leut",
						"koničasta premec in krma, na premcu izstopajoč kljun (rilo)",
					],
					["Batana", "ravno dno in ravna krma; majhen ribiški čoln"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-types",
				caption:
					"Tipi čolnov: izberi tip in primerjaj pogled na trup s strani in od zgoraj.",
				props: {
					type: "gajeta",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Poleg njih poznamo **gliserje**, **vodne skuterje** in **jadrnice**.\n\n**Materiali:** najpogostejša sta **stekloplastika** in **les**. Manjši čolni so tudi iz **gume** (gumenjaki, pogosto s trdim dnom in napihljivimi zračnimi cevmi), aluminija, jekla ali vodoodporne vezane plošče.\n\nPri lesenih čolnih so deske položene druga ob drugi ali se prekrivajo. Gumijaste čolne lepijo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Pasara ima krmno zrcalo, ravno odrezano krmo.",
					"Gajeta in leut imata koničast premec in krmo.",
					"Batana ima ravno dno.",
					"Najpogostejša materiala sta stekloplastika in les.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-001",
			},
		],
		cheatSheet: [
			"Pasara: krmno zrcalo.",
			"Gajeta: koničasta premec in krma, širok trup.",
			"Guc: ožja gajeta. Leut: izstopajoč kljun na premcu.",
			"Batana: ravno dno, ravna krma.",
			"Materiali: stekloplastika, les, guma, aluminij.",
		],
		source: "original",
	},
	{
		slug: "dimenzije-i-stabilnost",
		area: "pomorstvo-manevriranje",
		order: 2,
		title: "Mere in stabilnost",
		summary:
			"Dolžina, širina, višina in ugrez ter zakaj tovor na čolnu ne sme biti nepravilno razporejen.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Glavne mere",
				columns: ["Mera", "Kaj meriš"],
				rows: [
					[
						"Dolžina trupa",
						"od skrajne točke premca do skrajne točke krme na trupu, brez krmila, kosnika in krmnih ploščadi",
					],
					["Širina", "največja razdalja med bokoma"],
					["Višina", "od kobilice do palube ali roba boka"],
					["Ugrez", "od kobilice do vodne črte, koliko je čoln potopljen"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "boat-dimensions",
				caption: "Dolžina, širina, višina in ugrez čolna",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Stabilnost** je sposobnost čolna, da se sam vrne v pokončen položaj, ko ga nagnejo val, veter ali nenaden zavoj.\n\nStabilnost majhnega čolna najbolj ogrožajo **ljudje, ki se premaknejo na eno stran** ali vsi hkrati vstanejo. Podobno velja za tovor, ki lahko zdrsne.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Kako naložiš čoln:\n\n- tovor razporedi enakomerno po dolžini in širini;\n- **težje predmete namesti spodaj**, lažje zgoraj;\n- tovor pritrdi, da se ne premika;\n- ne vkrcaj več ljudi ali tovora, kot je dovoljeno v vpisnem listu.\n\nČolni za gospodarske namene imajo na obeh bokih označeno **tovorno vodno črto**. Če je pod vodo, je čoln preobremenjen.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Plovba z nagibom na bok ali s preveč potopljenim oziroma dvignjenim premcem je nevarna in neudobna ter porabi več goriva. Pred izplutjem razporedi ljudi tako, da je čoln v ravnem položaju.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Ugrez je razdalja od kobilice do vodne črte.",
					"Težje predmete namesti nizko in na sredino.",
					"Na majhnem čolnu je najnevarneje, ko so ljudje na eni strani.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-005",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-007",
			},
		],
		cheatSheet: [
			"Mere: dolžina, širina, višina, ugrez.",
			"Stabilnost: čoln se sam vrne v pokončen položaj.",
			"Tovor naj bo nizko, enakomerno razporejen in pritrjen.",
			"Čolni za gospodarske namene: tovorna vodna črta na obeh bokih.",
		],
		source: "original",
	},
	{
		slug: "konopi",
		area: "pomorstvo-manevriranje",
		order: 3,
		title: "Vrvi in skrb zanje",
		summary: "Iz česa so vrvi, kako jih vzdržuješ in kdaj jih zavržeš.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Na čolnu uporabljaš vrvi za privez, sidranje, vleko in reševanje. Danes je večina vrvi iz **umetnih vlaken**: so močne, ne gnijejo in ne vpijejo veliko vode. Številne tudi plavajo, zato ne zaidejo v propeler.\n\n**Jeklene vrvi** vidiš na ribiških in tovornih čolnih ter jadrnicah. Vrvi iz rastlinskih vlaken so danes redke, ker gnijejo.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Kako vzdržuješ vrv:\n\n- umakni jo s **sonca**, saj UV-žarki slabijo vlakna;\n- pred shranjevanjem jo speri in posuši;\n- ne vleci je prek ostrih robov;\n- zvij jo v kolobar, da se ne zaplete.\n\nČe vidiš **pretrgana vlakna**, obrabljen del ali trdo, razpokano mesto, vrv zamenjaj.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapomni si",
				items: [
					"Danes so vrvi iz umetnih vlaken.",
					"Vrvi najbolj škodujeta sonce in trenje.",
					"Če so vlakna pretrgana, vrv zamenjaj.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "pomorstvo-manevriranje-009",
			},
		],
		cheatSheet: [
			"Vrvi iz umetnih vlaken so močne in ne gnijejo.",
			"Jeklene vrvi: ribiški in tovorni čolni ter jadrnice.",
			"Vrvi varuj pred soncem in ostrimi robovi.",
			"Pretrgana vlakna: vrv takoj zamenjaj.",
		],
		source: "original",
	},
	{
		slug: "uzlovi",
		area: "pomorstvo-manevriranje",
		order: 4,
		title: "Vozli, ki jih moraš poznati",
		summary:
			"Bowline (pašnjak), ravni, tkalski, clove hitch (vrzni uzao), sidrni in osmični vozel: kako jih zavežeš in čemu služijo.",
		level: "common",
		minutes: 9,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Na izpitu običajno vežeš enega ali dva vozla, najpogosteje **bowline (pašnjak)**. Dober pomorski vozel drži pod obremenitvijo, po razbremenitvi pa ga zlahka razvežeš.\n\nPri vezanju uporabljamo dve poimenovanji: **prosti konec** je konec vrvi, s katerim vežeš, **stoječi del** pa je preostanek vrvi.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Bowline (pašnjak) korak za korakom",
				props: {
					knot: "pasnjak",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Bowline (pašnjak) v štirih korakih",
				markdown:
					'1. Na stoječem delu naredi majhno zanko ("luknjo"). Del proti prostemu koncu leži čez stoječi del.\n2. Prosti konec potegni skozi luknjo od spodaj navzgor.\n3. Konec potegni za stoječim delom.\n4. Konec vrni skozi isto luknjo navzdol in zategni.\n\nZa lažje pomnjenje: zajec pride iz luknje, obkroži drevo in se vrne v luknjo.',
			},
			{
				type: "table",
				level: "common",
				caption: "Kateri vozel izbereš",
				columns: ["Vozel", "Namen"],
				rows: [
					[
						"Bowline (pašnjak)",
						"trdna zanka na koncu vrvi, ki se ne zategne; privez na bitvo, reševanje osebe",
					],
					["Ravni vozel", "povezuje dve enako debeli vrvi"],
					[
						"Tkalski vozel",
						"povezuje dve različno debeli vrvi ali vrv z zanko zastave",
					],
					[
						"Clove hitch (vrzni uzao)",
						"hiter privez na steber, ograjo ali bitvo; obešanje bokobranov",
					],
					[
						"Sidrni vozel",
						"privez vrvi na obroč (uho) sidra ali na škopec sidrne verige",
					],
					[
						"Osmični vozel",
						"odebeli konec vrvi, da ta ne zdrsne skozi škripec ali luknjo",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Primerjaj ravni vozel, tkalski vozel in clove hitch (vrzni uzao).",
				props: {
					knot: "muski",
					compare: ["muski", "zastavni", "vrzni"],
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Ravni vozel zavežeš tako, da daš desni konec čez levega, nato levega čez desnega. Če obakrat preneseš isti konec na isto stran, dobiš babji vozel, ki zlahka popusti. Clove hitch (vrzni uzao) lahko zdrsne pri stalnem spreminjanju obremenitve, zato ga za daljši privez zavaruj s še enim polvozlom.",
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Tkalski vozel korak za korakom: zavoj narediš na debelejši vrvi, tanjšo pa oviješ okoli njega.",
				props: {
					knot: "zastavni",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Clove hitch (vrzni uzao) korak za korakom",
				props: {
					knot: "vrzni",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption: "Osmični vozel korak za korakom",
				props: {
					knot: "osmica",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "knot-steps",
				caption:
					"Sidrni vozel korak za korakom: drži tudi ob izmeničnem vleku in popuščanju vrvi.",
				props: {
					knot: "sidreni",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Sidrni vozel v štirih korakih",
				markdown:
					"1. Prosti konec **dvakrat** potegni skozi obroč sidra ali škopec verige. Drugi ovoj pusti malo ohlapen.\n2. Konec položi čez stoječi del in ga potegni **pod oba ovoja**. To je prvi polvozel.\n3. Konec znova ovij okoli stoječega dela in ga potegni skozi zanko, ki si jo pravkar naredil. To je drugi polvozel.\n4. Zategni in konec s tanko vrvjo priveži k stoječemu delu, saj sidra ne odvezuješ vsak dan.\n\nVozel vadi s pravo vrvjo, da ti postanejo gibi domači.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Najpogosteje zahtevajo ravni vozel, bowline (pašnjak), clove hitch (vrzni uzao) in tkalski vozel. Poleg teh vadi osmični vozel, vozel za obroč boje (plutačni uzao), sidrni vozel in štipni uzao.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapomni si",
				items: [
					"Bowline (pašnjak): zanka, ki se ne zategne.",
					"Ravni vozel: dve enako debeli vrvi. Tkalski vozel: dve različno debeli vrvi.",
					"Clove hitch (vrzni uzao): hiter privez na steber ali za bokobran. Sidrni vozel: privez vrvi na sidro.",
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
			"Bowline (pašnjak): trdna zanka, pomemben izpitni vozel.",
			"Ravni vozel: dve enako debeli vrvi.",
			"Tkalski vozel: dve različno debeli vrvi.",
			"Clove hitch (vrzni uzao): hiter privez na steber ali za bokobran.",
			"Sidrni vozel: dva ovoja skozi obroč sidra, dva polvozla in pritrjen prosti konec.",
			"Osmični vozel: konec vrvi ne zdrsne skozi odprtino.",
		],
		source: "original",
	},
	{
		slug: "sile-vijak-kormilo",
		area: "pomorstvo-manevriranje",
		order: 5,
		title: "Sile na čoln, propeler in krmilo",
		summary:
			"Kaj deluje na tvoj čoln in kako propeler pri vzvratni plovbi zasuka krmo.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Med manevriranjem na čoln delujeta dve vrsti sil:\n\n- **zunanje sile**: veter, tok, valovi in plitvo morje;\n- **notranje sile**, ki jih nadzoruješ: propeler, krmilo, sidro in vrvi.\n\nDober voditelj izkoristi zunanje sile, ki mu pomagajo, in omili tiste, ki ga ovirajo.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Krmilo** deluje zaradi toka vode, ki teče ob njem. Pri vožnji naprej tok vode od propelerja udarja v krmilo in čoln dobro uboga. Pri **vzvratni plovbi** krmilo skoraj ne deluje.\n\nKlasično krmilo se zasuka približno 35 stopinj v vsako stran.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Zanašanje krme.** Propeler, ki se pri vožnji naprej vrti v desno, je **desnosučen**. Ko z njim pluješ vzvratno, zanese krmo **v levo**. Levosučni propeler zanese krmo v desno.\n\nZ desnosučnim propelerjem zato lažje pristaneš **z levim bokom**. Kratka vzvratna vožnja na koncu ustavi čoln in potegne krmo k obali.",
			},
			{
				type: "visual",
				level: "B",
				visual: "propeller-walk",
				caption: "Zamenjaj propeler in smer plovbe ter opazuj, kam gre krma.",
				props: {
					propeller: "desnokretni",
					gear: "krmom",
				},
			},
			{
				type: "example",
				level: "B",
				title: "Dva motorja",
				markdown:
					"Čoln z dvema propelerjema ima navadno propelerja, ki se vrtita navzven, zato se njuna bočna učinka izničita. Obrat na mestu v levo: **desni motor naprej, levi vzvratno**. Za obrat v desno naredi obratno.\n\nNekateri čolni imajo tudi **premčni potisnik** (bow thruster), majhen propeler v premcu, ki premec potiska v levo ali desno.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Zunanje sile: veter, tok, valovi in plitvo morje.",
					"Pri vzvratni plovbi krmilo slabo deluje.",
					"Desnosučni propeler pri vzvratni plovbi zanese krmo v levo, zato pristajaš z levim bokom.",
					"Obrat v desno z dvema motorjema: levi naprej, desni vzvratno.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-015",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-016",
			},
		],
		cheatSheet: [
			"Zunanje sile: veter, tok, valovi in plitvo morje.",
			"Notranje sile: propeler, krmilo, sidro, vrvi.",
			"Desnosučni propeler pri vzvratni plovbi zanese krmo v levo.",
			"Lažje pristaneš z bokom na nasprotni strani od smeri vrtenja propelerja.",
			"Dva propelerja, obrat v desno: levi naprej, desni vzvratno.",
		],
		source: "original",
	},
	{
		slug: "pristajanje-i-vez",
		area: "pomorstvo-manevriranje",
		order: 6,
		title: "Pristajanje in privez",
		summary:
			"Kako se pripraviš, približaš obali in privežeš čoln s tremi vrvmi ali v štirivez (četverovez).",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pred pristankom vse pravočasno pripravi: **bokobrane** obesi na stran, s katero pristajaš, vrvi pripravi na premcu in krmi ter posadki povej, kdo skrbi za kaj. Nihče ne skače na obalo, dokler se čoln ne ustavi.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Približuj se **počasi**, z malo plina, da lahko sproti popraviš smer. Kadar je mogoče, se približaj **s premcem v veter** ali proti toku. Tako lažje obstaneš na mestu in nadzoruješ čoln.\n\nČe veter močno piha z obale ali proti obali in se ne moreš varno približati, se obrni na sidru in pristani s krmo.",
			},
			{
				type: "table",
				level: "B",
				caption: "Vrvi za bočni privez",
				columns: ["Vrv", "Namen"],
				rows: [
					["Premčna", "drži premec ob obali"],
					["Krmna", "drži krmo ob obali"],
					[
						"Špring",
						"preprečuje, da bi čoln vzdolž obale drsel naprej ali nazaj",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Čoln lahko privežeš:\n\n- **z bokom** ob obalo ali drugo plovilo;\n- v **štirivez (četverovez)**: krma je privezana na obalo, premec pa na sidro ali bojo (mooring). Tako je ob isti obali prostora za več plovil. To je najpogostejši privez v hrvaških pristaniščih in marinah.\n\nPri izplutju skupaj uporabi motor, krmilo in vrvi. S špringom lahko na primer odmakneš premec ali krmo od obale.",
			},
			{
				type: "visual",
				level: "B",
				visual: "mooring-lines",
				caption: "Preklopi med bočnim privezom in štirivezom (četverovez).",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Pred približevanjem pripravi bokobrane in vrvi.",
					"Približuj se počasi, po možnosti s premcem v veter.",
					"Bočni privez: premčna vrv, krmna vrv in špring.",
					"Štirivez (četverovez): krma na obalo, premec na sidro ali bojo.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-018",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-019",
			},
		],
		cheatSheet: [
			"Pripravi bokobrane in vrvi, preden se približaš.",
			"Približuj se počasi, s premcem v veter ali proti toku.",
			"Tri vrvi: premčna, krmna in špring.",
			"Štirivez (četverovez): krma na obalo, premec na sidro ali mooring.",
		],
		source: "original",
	},
	{
		slug: "sidrenje",
		area: "pomorstvo-manevriranje",
		order: 7,
		title: "Sidranje",
		summary:
			"Kje sidraš, kako težko sidro potrebuješ, koliko verige spustiš in kako preveriš, ali sidro drži.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Sidro mora izpolniti tri naloge: **dobro se zariti**, **dobro držati** in **se zlahka izvleči**.\n\nZato je pomembno dno:\n\n- **mulj in pesek**: najprimernejša, saj se sidro dobro zarije;\n- **prod**: drži slabše, primeren je samo v mirnem vremenu;\n- **kamenje**: najmanj primerno, saj sidro ne drži ali se zatakne.\n\nVrsto dna vidiš na pomorski karti (črke M, P, Š, K).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Koliko verige ali vrvi?** Izmeri navpično razdaljo od dna do točke na premcu, s katere teče veriga ali vrv. Seštej globino morja in višino te točke nad vodo. V mirnih razmerah je izhodišče **3- do 4-kratnik te vsote**. Dolžino prilagodi vetru, valovom, toku, spremembam gladine, dnu in opremi. Če piha, pričakuješ veter ali ostaneš čez noč, računaj na večjo dolžino.\n\nPrimer: pri globini 5 m in višini premca 1 m vzemi 3- do 4-kratnik 6 m. To je od 18 do 24 m verige.\n\nUpoštevaj tudi **krog obračanja**: čoln se okoli sidra obrača v krogu s polmerom od sidra do krme. V krogu ne sme biti drugih plovil ali plitvin.",
			},
			{
				type: "visual",
				level: "B",
				visual: "anchoring-scope",
				caption:
					"Spremeni globino in preveri, koliko verige potrebuješ in kako se čoln obrača okoli sidra.",
				props: {
					depth: 5,
				},
			},
			{
				type: "example",
				level: "B",
				title: "Postopek sidranja",
				markdown:
					"1. Na karti preveri dno, globino in prepovedi (kabli, cevovodi).\n2. Počasi se približaj točki sidranja **proti vetru ali toku** (s premcem proti njima).\n3. Ustavi čoln in sidro **spusti**, ne vrzi ga.\n4. Pusti, da te veter odnese nazaj, in popuščaj verigo.\n5. Počasi zapluj vzvratno, da se sidro zarije.\n6. Zapomni si dve točki na obali in občasno preveri, ali se premikaš.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ne sidraj nad **kabli in cevovodi** (glej lekcijo Znaki na karti), na plovnih poteh ali tam, kjer je sidranje prepovedano. Čoln navadno sidraš z enim sidrom, da se verige ne zapletejo.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Znane vrste sider so **Danforth** (plosko sidro z dvema širokima krakoma, dobro drži v pesku in mulju), **Hall** (premični kraki, za večje ladje) in **maček** (štirje kraki, za majhne čolne).",
			},
			{
				type: "table",
				level: "B",
				caption:
					"Najmanjša masa sidra glede na dolžino trupa (Pravilnik NN 13/20, preglednica 4.1.1-1)",
				columns: ["Dolžina trupa", "Glavno sidro", "Pomožno sidro"],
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
					"Preglednica velja za sodobna sidra z večjo močjo držanja. Za **tradicionalno sidro** (na primer s prečko) mora biti masa **25 % večja**. Predpis obravnava začasno sidranje čolna **v pristanišču ali zaščitenem sidrišču** in ne sidranja v neurju daleč od obale.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Večja razmerja od 5- do 7-kratne globine niso izpitna snov. Masa sidra se določi po preglednici v pravilniku (NN 13/20) in ne po pravilu "kilogram na meter dolžine".\n\nPesek dobro drži samo ob ustaljenem, mirnem vremenu.',
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Najboljše dno: mulj in pesek. Najslabše: kamenje.",
					"Veriga: v mirnih razmerah 3- do 4-kratnik vsote globine in višine premca nad vodo, v vetru več.",
					"Masa sidra po pravilniku: za 7 m ima glavno 9 kg, pomožno pa 4 kg.",
					"Približaj se proti vetru ali toku, spusti sidro in zapluj vzvratno.",
					"Nikoli ne sidraj nad kabli in cevovodi.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-022",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-023",
			},
		],
		cheatSheet: [
			"Dno: najboljša sta mulj in pesek, najslabše je kamenje.",
			"Veriga: v mirnih razmerah 3- do 4-kratnik vsote globine in višine premca nad vodo, v vetru več.",
			"Masa sidra: preglednica v pravilniku NN 13/20 (7 m: 9 kg), tradicionalno sidro +25 %.",
			"Krog obračanja: polmer je razdalja od sidra do krme.",
			"Približaj se s premcem v veter ali proti toku in spusti sidro.",
			"Nad kabli in cevovodi je sidranje prepovedano.",
		],
		source: "original",
	},
	{
		slug: "plovidba-po-nevremenu",
		area: "pomorstvo-manevriranje",
		order: 8,
		title: "Plovba v valovih in neurju",
		summary:
			"Kako usmeriš čoln proti valu, vpluješ v pristanišče z bočnim valom in ukrepaš, preden te ujame neurje.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Neurje najvarneje pričakaš v pristanišču. Pred izplutjem preveri napoved. Ko opaziš znake burje ali nevihte (nevera), takoj poišči zavetje.\n\nČe te neurje vseeno ujame:\n\n- vsi si nadenite **rešilne jopiče**;\n- pospravi in pritrdi vse, kar se lahko premakne;\n- zapri odprtine in lopute;\n- **zmanjšaj hitrost**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kako proti valu?** Valove in veter sprejemaj **v premec pod majhnim kotom** (do približno 30 stopinj levo ali desno od premca). Hitrost prilagodi tako, da premec ne udarja silovito ob vsak val.\n\n**Izogibaj se valovom v bok.** Bočni val najlažje nagne in prevrne majhen čoln. Ko valovi prihajajo v krmo, pazi, da te ne obrnejo z bokom proti valu.",
			},
			{
				type: "visual",
				level: "B",
				visual: "wave-heading",
				caption:
					"Usmeri val proti premcu, boku in krmi ter poglej, kaj lekcija pravi za vsak primer.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Vplutje v pristanišče ali marino z bočnim valom.** Tudi takrat ne dovoli, da bi veter in valovi udarjali v bok. Če je vhod obrnjen bočno na valove, ne pluj naravnost, ampak **cikcak** ("bordižanje"), da valove ves čas sprejemaš poševno.\n\nV pristanišče vpluj in iz njega izpluj z **najmanjšo varno hitrostjo**. Pazi na plavajoče vrvi okoli drugih plovil in boj, da se ne ovijejo okoli propelerja.\n\nČe motor odpove, **plavajoče sidro** (platneno "padalo", spuščeno s premca) drži premec proti valovom in upočasni zanašanje.',
			},
			{
				type: "example",
				level: "B",
				title: "Praktični nasvet (ni izpitna snov)",
				markdown:
					"Izkušeni navtiki svetujejo, da bokobrane in vrvi pripraviš **pred** vhodom. Počakaj na zatišje med nizi večjih valov in takrat vpluj. Ohranjaj hitrost, pri kateri čoln še uboga krmilo.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Burje ne poskušaj prepluti na odprtem morju. Odpluj v najbližji zaščiten zaliv ali pristanišče (glej lekcijo Burja in jugo).",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Val sprejmi v premec pod majhnim kotom in zmanjšaj hitrost.",
					"Val v bok je najnevarnejši.",
					"Nadeni si rešilni jopič, pritrdi tovor in zapri odprtine.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-027",
			},
		],
		cheatSheet: [
			"Pred izplutjem preveri napoved.",
			"Val sprejmi v premec pod majhnim kotom, z zmanjšano hitrostjo.",
			"Izogibaj se valovom v bok.",
			"Vplutje v pristanišče z bočnim valom: cikcak z najmanjšo varno hitrostjo.",
			"Ob znakih burje takoj poišči zavetje.",
		],
		source: "original",
	},
	{
		slug: "covjek-u-moru",
		area: "pomorstvo-manevriranje",
		order: 9,
		title: "Človek v morju",
		summary:
			"Kaj storiš v prvih sekundah po padcu osebe s čolna in kako jo varno rešiš iz morja.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ko kdo pade v morje, je v prvih sekundah največja nevarnost **propeler**. Najprej odmakni krmo od osebe, da je propeler ne zadene. Kako to narediš, piše v prvem koraku.",
			},
			{
				type: "example",
				level: "B",
				title: "Vrstni red",
				markdown:
					'1. Krmilo takoj obrni do konca na stran padca in zavpij "Človek v morju!".\n2. **Vrzi rešilni obroč** ali kateri koli predmet, ki plava.\n3. Ena oseba ves čas **opazuje in kaže z roko** na osebo v morju, da je ne izgubi izpred oči.\n4. Označi položaj (s tipko MOB na GPS, če jo imaš).\n5. Zmanjšaj hitrost in se **v krogu vrni** na mesto padca. To je navaden obrat.\n6. Približaj se počasi, po možnosti s premcem v veter in valove, tako da je oseba ob boku poleg tebe.\n7. Preden osebo dosežeš, **ugasni motor ali ga prestavi v prosti tek**, da je propeler ne poškoduje.',
			},
			{
				type: "visual",
				level: "B",
				visual: "man-overboard",
				caption:
					"Oglej si korake in poglej, kako se čoln v krogu vrne k osebi v morju.",
				props: {
					side: "desno",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Če osebo izgubiš izpred oči ali je ne moreš izvleči, takoj pokliči pomoč: **MAYDAY na kanalu VHF 16** ali na **195** (MRCC Rijeka). Kapitanija prevzame iskanje.\n\nVelike ladje namesto navadnega obrata izvedejo **Williamsonov obrat**, ker potrebujejo veliko prostora, da se vrnejo na svojo sled.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Nikoli ne pluj vzvratno proti osebi v morju. Izvleci jo ob boku ali prek krmnih stopnic.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Krmilo najprej obrni na stran padca, da propeler ne zadene osebe.",
					"Vrzi obroč in osebe ne izgubi izpred oči.",
					"Vrni se v krogu, približaj se počasi in pred reševanjem ugasni motor.",
					"Če je ne najdeš: MAYDAY na kanalu 16 ali 195.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "pomorstvo-manevriranje-030",
			},
		],
		cheatSheet: [
			"Krmilo takoj obrni na stran padca.",
			"Vrzi obroč. Ena oseba naj ves čas kaže na osebo v morju.",
			"Navaden obrat: zmanjšaj hitrost in se vrni v krogu.",
			"Pred reševanjem prestavi v prosti tek ali ugasni motor.",
			"Človeka ne vidiš več: MAYDAY na kanalu 16 ali 195.",
		],
		source: "original",
	},
];

export default translation;
