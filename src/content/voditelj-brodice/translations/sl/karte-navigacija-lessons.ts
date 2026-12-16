import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "pomorska-karta",
		area: "karte-navigacija",
		order: 1,
		title: "Pomorska karta",
		summary:
			"Kaj je pomorska karta in kako bereš merilo, barve, globine in vrsto dna.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Pomorska karta prikazuje morje od zgoraj. Na njej vidiš obalo, globine, nevarnosti, luči in oznake.\n\nNa Hrvaškem karte izdaja **Hrvatski hidrografski institut (HHI)** iz Splita. Karte so v **Mercatorjevi projekciji**: poldnevniki in vzporedniki so ravne črte, ki se sekajo pod pravim kotom, zato stalen kurz narišeš kot ravno črto.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Merilo** pove, za koliko so dejanske razdalje pomanjšane. Pri merilu 1:200 000 je en milimeter na karti 200 000 mm, torej 200 m v naravi.\n\nManjše ko je število za dvopičjem, **večje je merilo**. Karta zajema manjše območje in ima več podrobnosti. Od najmanjšega do največjega merila si sledijo generalne karte, kurzne karte, obalne karte in načrti pristanišč.",
			},
			{
				type: "example",
				level: "common",
				title: "Katero karto izbereš?",
				markdown:
					'Za prečkanje kanala zadostuje obalna karta, na primer 1:100 000. Za vplutje v neznano pristanišče vzemi načrt, na primer 1:10 000, ker na njem vidiš vsak pomol in plitvino.\n\nKratica **V pl** pomeni "glej načrt", saj za ta kraj obstaja podrobnejši prikaz.',
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-scale",
				caption:
					"Dotakni se merila in poglej, koliko v naravi meri 1 cm na karti.",
				props: {
					scale: "100000",
				},
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Primer karte: dotakni se dela in poglej, kaj pomeni",
				props: {
					view: "colours",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Barve in številke na karti",
				columns: ["Kaj vidiš", "Kaj pomeni"],
				rows: [
					["Rumeno območje", "Kopno"],
					["Modro morje", "Plitvejša voda"],
					["Belo morje", "Globlja voda"],
					[
						"Pikčast krog s križcem",
						"Podvodna skala neznane globine, nevarna za plovbo",
					],
					["Številka v morju", "Globina v metrih"],
					["Številka na kopnem", "Višina nad morjem v metrih"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Črke ob globinah označujejo vrsto dna",
				props: {
					view: "bottom",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Črke v morju označujejo vrsto dna",
				columns: ["Črka", "Dno"],
				rows: [
					["M", "blato"],
					["P", "pesek"],
					["Š", "prod"],
					["K", "kamen"],
					["Šk", "školjke"],
					["Kor", "korale"],
					["T", "trava"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Kje se modra barva konča, je odvisno od karte. Najpogosteje se konča pri izobati 10 m, na nekaterih kartah pa pri 20 m. Zato vedno preberi številke za globino.\n\nČrke za vrste dna so hrvaške. Na mednarodnih kartah P pomeni prod, S pa pesek.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Karta, ki ni popravljena po **Oglasih za pomorce (OZP)**, ni zanesljiva za plovbo. Na stari karti nove luči, boje ali kabla še ni.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Manjše število za 1: pomeni večje merilo in več podrobnosti.",
					"Številke v morju pomenijo globino, številke na kopnem višino, oboje v metrih. Enota za globino piše v glavi karte.",
					"Za sidranje sta najboljša blato (M) in pesek (P), najslabši je kamen (K).",
					"Karto redno popravljaj po OZP.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-002",
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-005",
			},
		],
		cheatSheet: [
			"Karte izdaja HHI Split in so v Mercatorjevi projekciji.",
			"1:200 000 pomeni 1 mm na karti = 200 m v naravi.",
			"Modro je plitvo, belo globlje, pikčast krog s križcem pa je nevarna podvodna skala.",
			"M blato, P pesek, Š prod, K kamen, Šk školjke.",
			"Za plovbo uporabljaj karto s popravki iz OZP.",
		],
		source: "original",
	},
	{
		slug: "znakovi-na-karti",
		area: "karte-navigacija",
		order: 2,
		title: "Znaki na karti",
		summary:
			"Kabli, cevovodi, sidrišča in prepovedi sidranja na karti in ob obali.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Na morskem dnu so kabli (elektrika, telefon) in cevovodi (voda, plin, kanalizacija). S sidrom jih lahko zatakneš in pretrgaš, izgubiš pa lahko tudi sidro.\n\nKarta zato kaže njihov položaj ter kraje, kjer je sidranje dovoljeno ali prepovedano.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-reading",
				caption: "Primer karte: dotakni se znaka in poglej, kaj pomeni",
				props: {
					view: "symbols",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Znaki, ki jih moraš prepoznati",
				columns: ["Znak", "Pomen"],
				rows: [
					["Vijugasta škrlatno rdeča (magenta) črta", "Podmorski kabel"],
					[
						"Črtkana črta v barvi magenta z napisom (npr. Oil = nafta, Gas = plin)",
						"Podmorski cevovod",
					],
					["Prečrtano sidro na območju s črtkano mejo", "Prepovedano sidranje"],
					["Črno pokončno sidro", "Sidrišče"],
					[
						"Sidro in plamen v črtkanem okvirju, v barvi magenta",
						"Sidrišče za ladje z nevarnim tovorom",
					],
					["Sidro v črtkanem okvirju, brez plamena", "Sidrišče (območje)"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Znak je tudi na obali. Kjer podmorski kabel, cevovod ali izpust vstopi v morje, je **bela tabla s črnim sidrom, obrnjenim na glavo**. Znak je viden z morja. Tam ne sidraj in se ne privezuj ob obalo.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Druge oznake** na karti: **marina** (jadrnica v krogu), **pilotska postaja** (krog z navpično črto), sidrišče za velike in majhne ladje, privezna boja, pristaniška kapitanija, carinarnica, črpalka za gorivo, ločene prometne poti in meja ribolova ali prepovedanega območja.\n\nMednarodne oznake (INT 1): marina F 11.1, mesto za vkrcanje pilota T 1.1, sidrišče N 12.1, prepovedano sidranje N 20.\n\nNad kabli in cevovodi je sidranje prepovedano.",
			},
			{
				type: "example",
				level: "common",
				title: "Primer v zalivu",
				markdown:
					"Vpluješ v zaliv in na rtu vidiš belo tablo s sidrom, obrnjenim na glavo. Na karti skozi zaliv poteka vijugasta črta v barvi magenta. Sidraj stran od črte, v delu zaliva brez napeljav.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Nad kabli in cevovodi sta prepovedana sidranje in ribolov z vlečno mrežo.",
					"Obrnjeno sidro na beli tabli in prečrtano sidro na karti pomenita prepoved sidranja.",
					"Črno pokončno sidro na karti označuje sidrišče.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-010",
			},
		],
		cheatSheet: [
			"Vijugasta črta v barvi magenta označuje kabel, črtkana z napisom pa cevovod.",
			"Nad napeljavami sta prepovedana sidranje in ribolov z vlečno mrežo.",
			"Bela tabla z obrnjenim črnim sidrom na obali pomeni, da ne smeš sidrati.",
			"Črno sidro označuje sidrišče, prečrtano prepoved, sidro s plamenom v okvirju pa nevarni tovor.",
			"Marina: jadrnica v krogu. Pilotska postaja: krog z navpično črto.",
		],
		source: "original",
	},
	{
		slug: "koordinate-i-udaljenost",
		area: "karte-navigacija",
		order: 3,
		title: "Koordinate, razdalja in hitrost",
		summary:
			"Geografska širina in dolžina, navtična milja, merjenje s šestilom in izračun hitrosti.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Vsako točko na morju opišemo z dvema številoma.\n\n**Geografska širina** pove, kako daleč severno ali južno od ekvatorja si (od 0° do 90°, N ali S). **Geografska dolžina** pove, kako daleč vzhodno ali zahodno od Greenwicha si (od 0° do 180°, E ali W).\n\nNa Jadranu je širina vedno N, dolžina pa vedno E.",
			},
			{
				type: "example",
				level: "common",
				title: "Kako zapišeš položaj",
				markdown:
					"43° 25,6' N, 16° 38,7' E\n\nNajprej napiši širino, nato dolžino. Ena stopinja ima 60 minut. Minute pišemo z eno decimalko (desetinke minute).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Na karti je sever zgoraj. **Skala širine** je ob levem in desnem robu, **skala dolžine** pa ob zgornjem in spodnjem robu.\n\nRazdaljo merimo v **navtičnih miljah (NM)**. Ena milja je ena minuta širine.",
			},
			{
				type: "table",
				level: "common",
				caption: "Enote v navigaciji",
				columns: ["Enota", "Vrednost"],
				rows: [
					["1 navtična milja", "1852 m = 1 minuta širine"],
					["1 kabel", "desetina milje, približno 185 m"],
					["1 vozel", "1 milja na uro"],
					["Globina in višina", "v metrih"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Merjenje razdalje:** en krak šestila postaviš na začetno točko, drugega na ciljno. Brez spreminjanja razmika preneseš šestilo na **skalo širine**, približno v višini svoje poti. Odčitaš milje in kable.\n\nNa skali dolžine nikoli ne meri razdalje, ker je minuta dolžine krajša od milje.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-dividers",
				caption: "Šestilo: od poti do skale širine",
			},
			{
				type: "example",
				level: "common",
				title: "Hitrost, pot in čas",
				markdown:
					"Pot = hitrost x čas.\n\n- 20 NM v 4 urah: hitrost je 20 / 4 = **5 vozlov**.\n- 12 NM pri 4 vozlih: čas je 12 / 4 = **3 ure**.\n- 3 ure pri 7 vozlih: pot je 3 x 7 = **21 NM**.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"1 NM = 1852 m = 1 minuta širine = 10 kablov.",
					"Razdaljo odčitaš na stranski skali širine. Skala dolžine ni za merjenje razdalje.",
					"Vozel je milja na uro.",
					"Položaj: najprej širina (N), nato dolžina (E).",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-014",
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-017",
			},
		],
		cheatSheet: [
			"Širina N/S od ekvatorja, dolžina E/W od Greenwicha.",
			"1 NM = 1852 m = 1' širine = 10 kablov.",
			"Šestilo prenesi na skalo širine (levi ali desni rob).",
			"Hitrost = pot / čas, v vozlih.",
		],
		source: "original",
	},
	{
		slug: "kurs-i-azimut",
		area: "karte-navigacija",
		order: 4,
		title: "Kurz, azimut in kompasna roža",
		summary:
			"Kako na karti odčitaš kurz in azimut ter zakaj smer vetra in toka imenujemo obratno.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Kurz** je kot med smerjo severa (poldnevnikom) in premcem čolna. **Azimut** je kot med smerjo severa in smerjo proti izbranemu objektu, na primer svetilniku.\n\nOba merimo od 0° do 360° v smeri urnega kazalca.",
			},
			{
				type: "table",
				level: "common",
				caption: "Glavne smeri in kvadranti",
				columns: ["Kot", "Smer", "Kvadrant"],
				rows: [
					["0° (360°)", "sever (N)", "I: od 0° do 90°"],
					["90°", "vzhod (E)", "II: od 90° do 180°"],
					["180°", "jug (S)", "III: od 180° do 270°"],
					["270°", "zahod (W)", "IV: od 270° do 360°"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "compass-course-calculator",
				caption:
					"Premakni premec in poglej, kako se spreminjata kurz in kvadrant.",
				props: {
					mode: "course",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Kurz s karte odčitaš z dvema trikotnikoma.** Z enim prekriješ črto kurza od začetne do ciljne točke. Ob drugem ga pomikaš brez vrtenja, dokler rob ne gre skozi središče najbližje rože. Na robu rože odčitaš kot.\n\nDa se ne zmotiš za 180°, si v središču rože predstavljaj premec, obrnjen v smer plovbe.",
			},
			{
				type: "visual",
				level: "common",
				visual: "chart-triangles",
				caption:
					"Prvi trikotnik pomikaj ob drugem, brez vrtenja, do središča rože.",
				props: {
					course: 70,
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Veter** dobi ime po smeri, **iz katere piha**, **tok** pa po smeri, **v katero teče**. Severni veter prihaja s severa, severni tok pa teče proti severu.\n\nVeter ali tok v premec te upočasni, v krmo te pospeši, z boka pa te zanese vstran.",
			},
			{
				type: "visual",
				level: "common",
				visual: "wind-current-arrows",
				caption:
					"Preizkusi smeri: veter dobi ime po smeri, iz katere piha, tok pa po smeri, v katero teče.",
				props: {
					wind: "N",
					current: "N",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Povratni kurz",
				markdown:
					"Do otoka pluješ v kurzu 070°. Nazaj pluješ v nasprotni smeri: 70 + 180 = **250°**. Če je vsota večja od 360, odštej 360.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Kurz meriš od severa do premca, azimut pa od severa do objekta.",
					"0° N, 90° E, 180° S, 270° W, v smeri urnega kazalca.",
					"Veter: od kod piha. Tok: kam teče.",
					"Povratni kurz: prištej ali odštej 180°.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-021",
			},
			{
				type: "check",
				level: "common",
				questionId: "karte-navigacija-023",
			},
		],
		cheatSheet: [
			"Kurz in azimut: od 0° do 360° od severa, v smeri urnega kazalca.",
			"Kurz s karte: z dvema trikotnikoma do središča rože.",
			"Veter dobi ime po tem, od kod piha, tok pa po tem, kam teče (razlika 180°).",
			"Veter z boka te zanese vstran, v premec te upočasni, v krmo pa pospeši.",
		],
		source: "original",
	},
	{
		slug: "magnetski-kompas",
		area: "karte-navigacija",
		order: 5,
		title: "Magnetni kompas",
		summary:
			"Deli kompasa, variacija, deviacija in preračun pravega kurza v kompasni.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Z magnetnim kompasom držiš kurz. V **ohišju** iz nemagnetnega materiala plava v tekočini (destilirani vodi in alkoholu) kompasna roža z magnetnimi paličicami, ki držijo 0° proti kompasnemu severu.\n\nOhišje visi v **kardanskem vpetju**, zato roža ostaja vodoravna, ko se čoln ziblje. Na ohišju je **premčna črta**, pod katero odčitaš kurz. Kompas ima nočno osvetlitev in zaščitni pokrov.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Kompas odstopa od pravega severa na karti. Odstopanje ima dva vzroka:\n\n- **Variacija** nastane zaradi Zemlje: magnetni sever in pravi sever sta na različnih mestih. Vrednost in letna sprememba sta zapisani ob roži na karti.\n- **Deviacija** nastane zaradi čolna: motorja, železa in elektrike. Spreminja se s kurzom, zato ima plovilo **tabelo deviacije**.\n\nVzhodno odstopanje (E) ima predznak plus, zahodno (W) minus.",
			},
			{
				type: "table",
				level: "B",
				caption: "Trije kurzi",
				columns: ["Kurz", "Na kaj se nanaša"],
				rows: [
					["Pravi kurz (Kp)", "pravi sever, kurz narišeš na karti"],
					["Magnetni kurz (Km)", "magnetni sever: Kp minus variacija"],
					[
						"Kompasni kurz (Kk)",
						"kurz, ki ga držiš na kompasu: Km minus deviacija",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Od karte do kompasa",
				markdown:
					"Kp = 120°, variacija +4° (E), deviacija +1° (E).\n\n1. Km = Kp - variacija = 120 - 4 = **116°**\n2. Kk = Km - deviacija = 116 - 1 = **115°**\n\nV obratni smeri, s kompasa na karto, seštevaš: Kp = Kk + deviacija + variacija.",
			},
			{
				type: "visual",
				level: "B",
				visual: "compass-course-calculator",
				caption:
					"Spreminjaj variacijo in deviacijo in poglej, kako se spreminja kompasni kurz.",
				props: {
					mode: "variation-deviation",
					trueCourse: 90,
					variation: 3,
					deviation: -2,
				},
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ob kompasu ne puščaj telefona, zvočnikov, orodja ali drugih železnih predmetov. Vsak tak predmet povzroči novo deviacijo, ki je tabela ne upošteva.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Variacija: Zemljin magnetizem. Vrednost je ob roži na karti.",
					"Deviacija: magnetizem plovila, ki se spreminja s kurzom.",
					"Vzhodno plus, zahodno minus.",
					"S karte na kompas odštevaš, s kompasa na karto seštevaš.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-029",
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-028",
			},
		],
		cheatSheet: [
			"Nemagnetno ohišje, kardansko vpetje, premčna črta in osvetlitev.",
			"Variacijo povzroča Zemlja, deviacijo pa plovilo.",
			"Kp = Kk + deviacija + variacija (E plus, W minus).",
			"Telefon in železo naj bosta stran od kompasa.",
		],
		source: "original",
	},
	{
		slug: "odredivanje-pozicije",
		area: "karte-navigacija",
		order: 6,
		title: "Določanje položaja",
		summary:
			"Položaj iz dveh azimutov, azimut in razdalja, pravilo 45° in 90°, sešteti in ocenjeni položaj.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ob obali določiš položaj s pomočjo objektov, ki jih vidiš in so vrisani na karti, na primer svetilnika, rta ali zvonika.\n\n**Sočasno opazovanje:** hkrati izmeriš azimute do dveh ali več objektov. Vsak azimut vrišeš kot črto od objekta. Tvoj položaj je tam, kjer se črte sekajo.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Dva azimuta, eno presečišče.",
				props: {
					mode: "fix",
				},
			},
			{
				type: "remember",
				level: "B",
				title: "Za natančnejši položaj",
				items: [
					"Kompasni azimut najprej popravi za deviacijo in variacijo ter ga nato vriši.",
					"Izberi objekte, katerih črte se sekajo pod kotom, ki je čim bližji pravemu.",
					"S tremi azimuti dobiš majhen trikotnik, v katerem je tvoj položaj.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Azimut in razdalja:** če imaš radar, zadostuje en znan objekt. Radar da razdaljo, kompas ali radar pa azimut. To je najhitrejši način.\n\n**Opazovanje v časovnem razmiku:** ko vidiš samo en objekt, ga izmeriš dvakrat in uporabiš pot, ki jo vmes prepluješ.",
			},
			{
				type: "example",
				level: "B",
				title: "Pravilo 45° in 90°",
				markdown:
					"Ob 14:00 je svetilnik pod premčnim kotom 45°. Ob 14:20 je točno ob boku (90°). Pluješ z 9 vozli.\n\nV 20 minutah, torej v tretjini ure, prepluješ 9 x 1/3 = 3 NM. Ko imaš svetilnik ob boku, je od tebe oddaljen **3 NM**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bearing-fix",
				caption: "Premakni čoln od 45° do 90°.",
				props: {
					mode: "rule",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Sešteti položaj:** od zadnjega zanesljivega položaja vrišeš kurz in prepluto pot (hitrost x čas). **Ocenjeni položaj** je sešteti položaj s popravkom za veter in tok.\n\nGPS ti neposredno pokaže položaj, vendar moraš znati izračunati sešteti položaj, če GPS odpove.",
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-033",
			},
		],
		cheatSheet: [
			"Dva sočasna azimuta: položaj je v presečišču.",
			"Radar: azimut in razdalja do enega objekta.",
			"45°, nato 90°: prepluta pot = razdalja ob boku.",
			"Sešteti: kurz, hitrost, čas. Ocenjeni: še veter in tok.",
		],
		source: "original",
	},
	{
		slug: "elektronicka-pomagala",
		area: "karte-navigacija",
		order: 7,
		title: "Elektronski pripomočki",
		summary: "Radar, globinomer, merilnik hitrosti, GPS in elektronske karte.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Kaj počne posamezna naprava",
				columns: ["Naprava", "Kako deluje", "Kaj ti poda"],
				rows: [
					[
						"Radar",
						"oddaja radijske valove in sprejema odboj",
						"sliko obale in plovil, azimut in razdaljo, tudi v megli in ponoči",
					],
					[
						"Globinomer (ehosonder)",
						"ultrazvočni impulz do dna in nazaj",
						"globino pod sondo",
					],
					[
						"Merilnik hitrosti (log)",
						"meri pretok vode ob trupu",
						"hitrost skozi vodo",
					],
					[
						"GPS (GNSS)",
						"signali približno tridesetih satelitov",
						"položaj, čas in hitrost čez dno",
					],
					[
						"Elektronska karta (ENC, ECDIS)",
						"karta na zaslonu",
						"tvoj položaj na karti v realnem času",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Radar** je najbolj uporaben ob slabi vidljivosti, ko se moraš izogibati trčenjem.\n\n**Globinomer:** čas potovanja impulza deli z dva in pomnoži s hitrostjo zvoka v vodi, približno 1500 m/s.",
			},
			{
				type: "example",
				level: "B",
				title: "Hitrost skozi vodo in čez dno",
				markdown:
					"Merilnik hitrosti kaže 7 vozlov, tok pa te od krme žene z 2 vozloma: GPS kaže 7 + 2 = **9 vozlov** čez dno. Če tok prihaja v premec, ga odšteješ. Za čas prihoda računaj s hitrostjo čez dno.",
			},
			{
				type: "visual",
				level: "B",
				visual: "speed-over-ground",
				caption:
					"Usmeri tok v premec, v krmo ali z boka ter primerjaj log in GPS.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Elektronika lahko odpove (baterija, varovalka, signal). Vedno imej papirnato karto in se nauči določiti položaj brez GPS-a. Tudi elektronske karte moraš redno posodabljati.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Radar: razdalja in smer do okoliških objektov, glavni pripomoček v megli.",
					"Ehosonder: čas odmeva / 2 x približno 1500 m/s.",
					"Merilnik kaže hitrost skozi vodo, GPS pa čez dno.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-037",
			},
		],
		cheatSheet: [
			"Radar meri azimut in razdaljo ter deluje v megli.",
			"Globinomer uporablja odmev ultrazvoka.",
			"Merilnik hitrosti meri hitrost skozi vodo, GPS čez dno.",
			"Karte ENC posodabljaj tako kot papirnate.",
		],
		source: "original",
	},
	{
		slug: "nauticke-publikacije",
		area: "karte-navigacija",
		order: 8,
		title: "Navtične publikacije",
		summary:
			"Peljar, Popis svjetala, Radio-služba, Tablice morskih mijena in Oglasi za pomorce.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"HHI poleg kart izdaja priročnike za plovbo. Karto za svoje območje izbereš iz **Kataloga pomorskih karata**. Vsaka karta ima svojo številko, natisnjeno v zgornjem levem in spodnjem desnem kotu.",
			},
			{
				type: "table",
				level: "B",
				caption: "Kaj najdeš kje",
				columns: ["Publikacija", "Vsebina"],
				rows: [
					[
						"Peljar (Jadranskog mora, za male brodove)",
						"pristanišča, zalive, kanale, sidrišča, navodila za vplutje, vetrove, tokove, oskrbo",
					],
					[
						"Popis svjetala i signala za maglu",
						"za vsako luč: številko, položaj, višino, barvo, periodo, domet, sektorje in signal za meglo",
					],
					[
						"Radio-služba",
						"obalne radijske postaje, kanale in navodila za promet VHF",
					],
					["Tablice morskih mijena", "čas in višino plime in oseke"],
					[
						"Oglasi za pomorce (OZP)",
						"začasne in trajne popravke kart in priročnikov",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**OZP** izhajajo redno, enkrat na mesec. Sporočajo, kje je nova ali ugasnjena luč, kje se spremeni značilnost luči ter kje so nove boje, kabli in valobrani. Po njih popravljaš karte in priročnike.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Peljar: vodnik po pristaniščih in sidriščih.",
					"Popis svjetala: vse o posamezni luči.",
					"OZP: mesečni popravki.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "karte-navigacija-039",
			},
		],
		cheatSheet: [
			"Vse publikacije izdaja HHI Split.",
			"Peljar: pristanišča, sidrišča in navodila.",
			"Popis svjetala i signala za maglu: podatki o lučeh.",
			"OZP: mesečni popravki kart.",
		],
		source: "original",
	},
];

export default translation;
