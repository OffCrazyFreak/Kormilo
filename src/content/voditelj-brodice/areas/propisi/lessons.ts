import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "propisi-i-nadleznost",
		area: "propisi",
		order: 1,
		title: "Koji propisi vrijede i tko ih provodi",
		summary:
			"Koji pravilnici uređuju brodice i voditelje brodica i tko na moru pazi da se poštuju.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pravila za plovidbu dolaze iz **Pomorskog zakonika** i pravilnika koji ga razrađuju.\n\nZa brodice su danas važna dva pravilnika:\n\n- **Pravilnik o brodicama, čamcima i jahtama** (NN 13/20, izmjena NN 52/20): tehnička pravila, područja plovidbe, upis, pregledi i oprema.\n- **Stari Pravilnik o brodicama i jahtama** (NN 27/05 i izmjene): iz njega i dalje vrijedi dio o posadi, dakle kategorije A, B i C, uvjeti i programi ispita. Taj dio vrijedi dok se ne donese novi propis o zvanjima.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Tko provodi pravila?**\n\n- **Ministarstvo mora, prometa i infrastrukture** donosi propise i organizira ispite.\n- **Lučke kapetanije** (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče i Dubrovnik) i njihove **ispostave** upisuju i pregledavaju brodice, provode nadzor i primaju prijave nezgoda.\n- **Inspektori sigurnosti plovidbe** kapetanije smiju na moru provjeriti brodicu, opremu, isprave i posadu.\n- **Hrvatski registar brodova (HRB)** u Splitu pregledava jahte.\n\nSvaka kapetanija je nadležna za svoje područje obale.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Tehnička pravila za brodice: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
					"Kategorije A, B i C i dalje su u starom Pravilniku o brodicama i jahtama.",
					"Brodice nadzire lučka kapetanija ili ispostava, jahte pregledava HRB.",
				],
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Stara skripta s pitanjima i odgovorima opisuje samo "Pravilnik o brodicama i jahtama" kao propis koji uređuje sve o brodicama. Od 01.02.2020. tehnički dio zamijenio je Pravilnik o brodicama, čamcima i jahtama (NN 13/20). Stari pravilnik vrijedi još samo za posadu i ispite.',
			},
			{
				type: "table",
				level: "B",
				caption: "Morski prostori (Pomorski zakonik)",
				columns: ["Prostor", "Što je", "Prava RH"],
				rows: [
					[
						"Unutarnje morske vode",
						"luke, zaljevi i more između crte niske vode i ravne polazne crte (čl. 7)",
						"suverenitet",
					],
					[
						"Teritorijalno more",
						"pojas širok 12 NM od polazne crte, ucrtane u HHI karti Jadransko more (čl. 18 i 19)",
						"suverenitet",
					],
					[
						"Gospodarski pojas",
						"more od vanjske granice teritorijalnog mora prema pučini (čl. 32)",
						"suverena prava i jurisdikcija (čl. 6)",
					],
					[
						"Epikontinentalni pojas",
						"morsko dno i podzemlje izvan teritorijalnog mora (čl. 42)",
						"suverena prava i jurisdikcija (čl. 6)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Neškodljivi prolazak:** strano plovilo smije proći našim teritorijalnim morem najkraćim uobičajenim putem, bez prekida i odgode. Stati i sidriti smije samo zbog redovite plovidbe, više sile, nevolje na moru ili da pomogne drugima (čl. 20 i 21).\n\nPodručja plovidbe brodica (I do IV) su nešto drugo: ona mjere udaljenost od obale, vidi lekciju o područjima plovidbe.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Na popisu tema s tečaja ovo se zove "pravni režim". Službeni program ispita za kategoriju B (točka 3.1) traži samo isprave, upis, osposobljenost posade i nadležnost kapetanija; morski prostori su u programu za zapovjednika jahte. Stariji tekstovi, i Pravilnik NN 13/20, još pišu ZERP (zaštićeni ekološko-ribolovni pojas) umjesto gospodarskog pojasa.',
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Najavljena je reforma: računalni dio ispita i obavezna praktična nastava za kategoriju B. Na dan 03.12.2026. nije donesena i ne vrijedi: Ministarstvo nacrt pravilnika još izrađuje, a javno savjetovanje je tek najavljeno. Prije prijave ispita provjeri stanje kod lučke kapetanije ili Ministarstva.",
			},
			{ type: "check", level: "B", questionId: "propisi-031" },
		],
		cheatSheet: [
			"Tehnička pravila: Pravilnik o brodicama, čamcima i jahtama (NN 13/20).",
			"Posada i ispiti: dio starog Pravilnika o brodicama i jahtama.",
			"Nadzor: lučke kapetanije i ispostave; jahte pregledava HRB.",
			"Reforma ispita je najavljena, ali još ne vrijedi.",
			"Unutarnje vode i teritorijalno more (12 NM): suverenitet RH; gospodarski i epikontinentalni pojas: suverena prava.",
		],
		source: "original",
	},
	{
		slug: "pojmovi",
		area: "propisi",
		order: 2,
		title: "Brod, jahta, brodica",
		summary:
			"Po čemu se razlikuju brod, jahta i brodica i što još propis zove posebnim imenom.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pravila koja vrijede za tebe ovise o tome čime plovite. Zato prvo treba znati imena.\n\n**Brodica** je plovilo za more koje smije prevoziti najviše 12 putnika, a trup mu je dulji od 2,5 m i najviše 15 m. Brodica je i manje plovilo ako mu motori ukupno imaju više od 5 kW.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tri osnovna pojma",
				columns: ["Pojam", "Duljina", "Putnici", "Namjena"],
				rows: [
					[
						"Brodica",
						"više od 2,5 m, najviše 15 m (ili više od 5 kW)",
						"najviše 12",
						"osobne, gospodarske ili javne potrebe",
					],
					[
						"Jahta",
						"više od 15 m",
						"uz posadu najviše 12",
						"sport i razonoda, i kad se iznajmljuje",
					],
					[
						"Brod",
						"više od 15 m",
						"ili ovlašten za više od 12",
						"sve ostalo što nije brodica ni jahta",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Još nekoliko pojmova koje ispit voli:\n\n- **Gliser**: brodica koja zbog motora klizi po površini mora.\n- **Osobno plovilo na vodomlazni pogon** (skuter, jet ski): brodica kraća od 4 m s mlaznom pumpom, na kojoj se sjedi, stoji ili kleči.\n- **Putnik**: svaka osoba na plovilu osim djece mlađe od jedne godine i ljudi koji na njemu rade.\n- **Bruto tonaža (BT)**: zapremnina plovila izmjerena baždarenjem. Nema mjerne jedinice.\n\nBrodicom se **ne** smatraju kanui, kajaci, gondole, pedaline, daske za jedrenje i surf, plovila samo za natjecanja i pomoćni čamci drugog broda.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Po namjeni brodica može biti:\n\n- **za osobne potrebe**: sport i razonoda, bez zarade;\n- **za gospodarske namjene**: prijevoz putnika ili tereta, ribarske, radne i brodice za najam;\n- **javna**: koristi je država, npr. policija ili kapetanija.",
			},
			{
				type: "example",
				level: "B",
				title: "Je li ovo brodica?",
				markdown:
					"Mali gumenjak dug 2,3 m ima vanbrodski motor od 6 kW. Kraći je od 2,5 m, ali motor ima više od 5 kW, pa je po propisu **brodica**.\n\nPlovilo dugo do 2,5 m smije istovremeno voziti najviše **dvije osobe**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Brodica: više od 2,5 m i najviše 15 m, ili više od 5 kW; najviše 12 putnika.",
					"Jahta: više od 15 m, za sport i razonodu, uz posadu najviše 12 putnika.",
					"Brod: više od 15 m ili ovlašten za više od 12 putnika.",
					"Skuter je brodica kraća od 4 m s mlaznim pogonom.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-001" },
			{ type: "check", level: "B", questionId: "propisi-005" },
		],
		cheatSheet: [
			"Brodica: 2,5 do 15 m (ili više od 5 kW), najviše 12 putnika.",
			"Jahta: više od 15 m, sport i razonoda, najviše 12 putnika.",
			"Brod: više od 15 m ili više od 12 putnika.",
			"Plovilo do 2,5 m: najviše dvije osobe.",
			"Dijete mlađe od godine dana ne broji se kao putnik.",
		],
		source: "original",
	},
	{
		slug: "podrucja-i-ovlasti",
		area: "propisi",
		order: 3,
		title: "Područja plovidbe i ovlasti A, B i C",
		summary:
			"Koliko daleko od obale smiješ i što ti dopušta koja kategorija voditelja brodice.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"More je podijeljeno na **područja plovidbe** prema tome koliko si daleko od **najbliže obale kopna ili otoka**. Udaljenost se mjeri u nautičkim miljama (NM, 1 NM = 1852 m).\n\nŠto je brojka manja, to smiješ dalje. Područje I je cijeli svijet, područje IV su luke i zaljevi.",
			},
			{
				type: "visual",
				level: "common",
				visual: "navigation-areas-map",
				caption: "Povuci brodicu od obale i gledaj u kojem si području.",
				props: { rings: ["1", "3", "6", "12", "20"], showCertificate: true },
			},
			{
				type: "table",
				level: "common",
				caption: "Područja plovidbe",
				columns: ["Područje", "Granica"],
				rows: [
					["I", "sva mora"],
					["II", "do 20 NM od najbliže obale"],
					["III", "do 12 NM od najbliže obale"],
					["IIIa", "do 6 NM od obale"],
					["IIIb", "do 3 NM od obale"],
					["IIIc", "do 1 NM od obale"],
					["IV", "luke, zaljevi, ušća rijeka i rijeke dokle su plovne s mora"],
				],
			},
			{
				type: "text",
				level: "A",
				markdown:
					"**Kategorija A** (od navršenih 15 godina) smije upravljati brodicom **za osobne potrebe** dugom **do 7 m** s motorom **do 15 kW**, u područjima **IIIa, IIIb, IIIc i IV**. Dakle najviše 6 NM od obale.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kategorija B** (od navršenih 16 godina) smije upravljati brodicom za osobne potrebe u području **III i IV** (do 12 NM od obale) i zapovijedati **jahtom do 18 m** za osobne potrebe ili iznajmljenom bez posade. B pokriva sve što smije A.\n\nPazi: brodicom s motorom jačim od **15 kW** smiješ upravljati tek kad navršiš **18 godina**.\n\n**Skuter** smije samo u području **IIIc**, i to u unutarnjim morskim vodama i teritorijalnom moru RH.\n\n**Projektna kategorija** plovila (A, B, C, D) je oznaka gradnje, ne tvoja dozvola. Brodica projektne kategorije D smije samo u područje IV, kategorije C najdalje u III. Ograničenja za tvoju brodicu pišu u upisnom listu.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Kategorija C** traži 18 godina, liječničku potvrdu i obaveznu izobrazbu. Treba za plovidbu dalje od 12 NM (područja I i II) i za dio gospodarskih brodica, npr. prijevoz putnika u području III. Brodicom na vesla za osobne potrebe smije upravljati svatko stariji od 12 godina.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					'Stara skripta s pitanjima i odgovorima kaže da je područje II "Jadransko more", a III "unutarnje i teritorijalne vode". To je stara podjela. Danas vrijedi: II do 20 NM, III do 12 NM od najbliže obale (Pravilnik NN 13/20, čl. 37). Neki tekstovi pišu i "B do 30 BT"; propis je tu granicu zamijenio s 18 m za jahte.',
			},
			{
				type: "remember",
				level: "common",
				title: "Zapamti",
				items: [
					"II: 20 NM, III: 12 NM, IIIa: 6 NM, IIIb: 3 NM, IIIc: 1 NM, IV: luke i zaljevi.",
					"A: od 15 godina, do 7 m i 15 kW, IIIa do IV.",
					"B: od 16 godina, III i IV, jahte do 18 m; preko 15 kW tek s 18 godina.",
				],
			},
			{ type: "check", level: "common", questionId: "propisi-009" },
			{ type: "check", level: "A", questionId: "propisi-013" },
		],
		cheatSheet: [
			"II 20 NM, III 12 NM, IIIa 6 NM, IIIb 3 NM, IIIc 1 NM, IV luke i zaljevi.",
			"A: 15 godina, brodica do 7 m i 15 kW, područja IIIa, IIIb, IIIc, IV.",
			"B: 16 godina, područja III i IV, jahte do 18 m za osobne potrebe.",
			"Motor jači od 15 kW: B i navršenih 18 godina.",
			"Skuter: samo IIIc.",
		],
		source: "original",
	},
	{
		slug: "isprave-i-upis",
		area: "propisi",
		order: 4,
		title: "Isprave, upis i oznake brodice",
		summary:
			"Što moraš imati na brodici, kad se brodica upisuje i kako se čita njezina oznaka.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"U plovidbi na brodici uvijek moraju biti:\n\n1. **Upisni list brodice**: osobna iskaznica brodice. Kapetanija ga izdaje kad brodicu upiše i pregledom utvrdi da je sposobna za plovidbu.\n2. **Uvjerenje o osposobljenosti** za voditelja brodice (tvoja dozvola).\n\nAko brodica ima VHF postaju, treba i dozvola za radijsku postaju (više u lekcijama o VHF-u).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"U upisnom listu piše, među ostalim: oznaka i ime brodice, vlasnik, namjena, duljina, motor i snaga, najveći broj osoba, područje plovidbe i rok valjanosti pregleda. Tu su upisana i ograničenja, npr. plovidba samo po lijepom vremenu.\n\n**Upis je obavezan** za brodicu dulju od 2,5 m ili s motorom jačim od 5 kW kad je vlasnik osoba s prebivalištem ili sjedištem u Hrvatskoj.",
			},
			{
				type: "table",
				level: "B",
				caption: "Oznaka brodice (ST je luka upisa, broj je NIB)",
				columns: ["Namjena", "Primjer oznake"],
				rows: [
					["Osobne potrebe", "ST 123456"],
					["Gospodarske namjene", "123456 ST"],
					["Javna brodica", "RH 123456 ST"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**NIB** je nacionalni identifikacijski broj brodice. Kod osobnih brodica slova luke upisa stoje ispred broja, kod gospodarskih iza.\n\nBrodica s motorom jačim od **15 kW** mora imati valjanu **policu obveznog osiguranja od odgovornosti**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Zastava:** hrvatska brodica vije zastavu Republike Hrvatske na **krmenom zastavnom koplju**. Na jedrilici ide na sošnjak ili do visine jedra koja odgovara vrhu sošnjaka. Obavezno je vijati je **danju, od izlaska do zalaska sunca**: u luci i na sidrištu, u unutarnjim morskim vodama i teritorijalnom moru i kad stupaš u vezu s drugim plovilima.\n\n**Strana brodica** u našem teritorijalnom moru i unutarnjim vodama vije zastavu svoje države i hrvatsku zastavu, osim u neškodljivom prolazu (Pomorski zakonik, čl. 66). Skripte uče da svoju vije na krmi, a hrvatsku naprijed, na povišenom mjestu. Isto vrijedi za tebe: u tuđim vodama vijaš njihovu zastavu.\n\nZastavama signalnog kodeksa brodica se **kiti** za svečane prigode.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Pravilnik o načinu vijanja zastave (NN 126/07, čl. 2 i 4) pisan je za brodove i jahte. Za brodice posebnog članka nema. Pomorski zakonik čl. 1003(2) kažnjava voditelja brodice hrvatske državne pripadnosti koji ne vije zastavu na propisani način (čl. 180(2)), pa se način vijanja za jahte primjenjuje i na brodicu. Vijanje samo danju propisuje čl. 4 Pravilnika za brodove i jahte; za brodicu Zakonik taj doseg ne navodi, pa vijaj zastavu danju. Gdje strana brodica vije hrvatsku zastavu propis ne kaže; to je običaj iz skripte.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ploviti bez upisnog lista ili bez uvjerenja je prekršaj. Slijedi novčana kazna, a uvjerenje ti mogu i oduzeti.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Stara skripta s pitanjima i odgovorima taj dokument zove "dozvola za plovidbu". Danas se zove **upisni list brodice**.',
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Na brodici uvijek: upisni list i uvjerenje voditelja.",
					"ST 123456 je osobna brodica, 123456 ST gospodarska.",
					"Motor jači od 15 kW: obavezno osiguranje od odgovornosti.",
					"Zastava RH na krmenom koplju, obavezno danju u luci i u našim vodama.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-020" },
			{ type: "check", level: "B", questionId: "propisi-021" },
		],
		cheatSheet: [
			"Upisni list + uvjerenje voditelja uvijek na brodici.",
			"Upis: brodica dulja od 2,5 m ili jača od 5 kW.",
			"Osobna: ST 123456; gospodarska: 123456 ST; javna: RH 123456 ST.",
			"Više od 15 kW: polica obveznog osiguranja.",
			"Zastava RH na krmenom koplju, od izlaska do zalaska sunca; strana brodica vije svoju i hrvatsku.",
		],
		source: "original",
	},
	{
		slug: "pregledi",
		area: "propisi",
		order: 5,
		title: "Pregledi brodice",
		summary:
			"Osnovni, redovni i izvanredni pregled: kad koji i tko ga obavlja.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pregledom kapetanija utvrđuje je li brodica **sposobna za plovidbu**. Pregled obavlja lučka kapetanija ili ispostava, uz naknadu. Jahte pregledava **Hrvatski registar brodova** i izdaje im svjedodžbu o sposobnosti jahte za plovidbu.",
			},
			{
				type: "table",
				level: "B",
				caption: "Tri vrste pregleda",
				columns: ["Pregled", "Kada"],
				rows: [
					[
						"Osnovni",
						"prije prvog upisa, nakon obnove i nakon promjene namjene",
					],
					[
						"Redovni",
						"u propisanim razmacima, ovisno o namjeni, duljini i starosti brodice",
					],
					[
						"Izvanredni",
						"nakon nesreće, većeg popravka ili preinake, promjene namjene ili područja, kad je redovni odgođen ili postoji sumnja u sigurnost",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Redovni pregled** za brodice do 20 godina starosti:\n\n- gospodarske i javne brodice: **svake 2 godine**, a na suhom svake 4 godine;\n- brodice za osobne potrebe dulje od **7 m** ili s motorom jačim od **15 kW**: **svakih 5 godina**, ako imaju barem jedno od ovoga: zahod, zatvorenu kuhinju s ugrađenim plinskim uređajem, izvedbu za boravak više dana na moru, motor ugrađen u potpalublje ili ugrađeni spremnik benzina (NN 52/20, Dodatak 12, t. 4.2.3).\n\nKod brodica starijih od 20 godina svaki redovni pregled radi se **na suhom**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Stara skripta s pitanjima i odgovorima kaže "brodice za rekreaciju svake pete godine" i "putničke svake godine". To je pojednostavljeno. Današnji razmaci su gore u tekstu; za svoju brodicu točan rok vidiš u upisnom listu.',
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Osnovni pregled je prije upisa.",
					"Gospodarske i javne: redovni svake 2 godine.",
					"Nakon nesreće: izvanredni pregled prije daljnje plovidbe.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-026" },
		],
		cheatSheet: [
			"Osnovni: prije upisa, nakon obnove ili promjene namjene.",
			"Redovni: gospodarske i javne svake 2 godine, osobne (veće od 7 m ili 15 kW, s barem jednim od: zahod, zatvorena kuhinja s plinom, izvedba za više dana, motor u potpalublju, ugrađeni spremnik benzina) svakih 5.",
			"Brodice starije od 20 godina: svaki redovni pregled na suhom.",
			"Izvanredni: nakon nesreće, preinake ili promjene namjene.",
			"Jahte pregledava HRB.",
		],
		source: "original",
	},
	{
		slug: "nezgode-i-nadzor",
		area: "propisi",
		order: 6,
		title: "Nezgode, prijava i nadzor",
		summary:
			"Što moraš prijaviti kapetaniji, u kojem roku i što inspektor smije na moru.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Pomorska nesreća ili nezgoda** je npr. požar, eksplozija, sudar, nasukavanje, oštećenje trupa u nevremenu, kvar motora zbog kojeg trebaš tegljenje, ili onečišćenje mora.\n\n- **Nesreću** (teži događaj) prijavi lučkoj kapetaniji ili ispostavi **odmah**, bez odgađanja.\n- **Nezgodu** prijavi najkasnije **12 sati** od događaja ili od kad si saznao za nju.\n\nObveza vrijedi za voditelja, ali i za svakoga tko sazna za događaj. Prijava ide na obrascu s mrežnih stranica Ministarstva.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Poslije nesreće vlasnik mora prije nastavka plovidbe zatražiti **izvanredni pregled**. Kapetanija tada provjerava je li brodica sposobna za plovidbu i istražuje je li netko prekršio propise.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Nadzor na moru:** inspektor kapetanije smije pregledati brodicu, opremu, isprave i posadu. Ako nađe nedostatke, daje rok da ih ukloniš. Ako je brodica opasna za ljude ili okoliš, može zabraniti plovidbu i oduzeti upisni list.",
			},
			{
				type: "example",
				level: "B",
				title: "Primjer",
				markdown:
					"Navečer si dodirnuo hrid i oštetio vijak, ali si sam doplovio u luku. To je nezgoda: prijavi je kapetaniji najkasnije 12 sati poslije i ne isplovljavaj dok brodica ne prođe izvanredni pregled.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Nesreća: prijavi odmah. Nezgoda: najkasnije u 12 sati.",
					"Prije nastavka plovidbe: izvanredni pregled.",
					"Inspektor može zabraniti plovidbu i oduzeti upisni list.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-024" },
		],
		cheatSheet: [
			"Nesreća se prijavljuje odmah, nezgoda u roku od 12 sati.",
			"Prijavljuje voditelj i svatko tko sazna za događaj.",
			"Nakon nesreće obavezan izvanredni pregled.",
			"Inspektor kapetanije provjerava brodicu, opremu, isprave i posadu.",
		],
		source: "original",
	},
	{
		slug: "plovidba-uz-obalu",
		area: "propisi",
		order: 7,
		title: "Plovidba uz obalu i kupališta",
		summary:
			"Koliko blizu obale smiješ, gdje smiješ glisirati i kako se ponašati kraj ronilaca.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ljeti je uz obalu puno kupača, ronilaca i malih plovila. Zato propis traži najmanju udaljenost od obale ovisno o duljini plovila.",
			},
			{
				type: "table",
				level: "B",
				caption: "Najmanja udaljenost od obale",
				columns: ["Plovilo", "Ne bliže od"],
				rows: [
					["Plovila 30 m i dulja, hidroavioni (od obale)", "300 m"],
					["Plovila od 15 m do 30 m (od obale)", "150 m"],
					["Plovila kraća od 15 m (od obale)", "50 m"],
					["Glisiranje (gliseri, skuteri)", "samo dalje od 300 m"],
					[
						"Ograda uređenog kupališta (od ograde)",
						"50 m (kraća od 15 m), 100 m (od 15 do 30 m i hidroavioni), 300 m (30 m i dulja)",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Bliže smiješ samo kad uplovljavaš u luku, ulaziš na sidrište ili pristaješ, i tada moraš usporiti toliko da možeš brzo skrenuti ili stati. Brodice na vesla, kajaci, kanui, pedaline i daske smiju i bliže od 50 m.\n\n**Brzina:** ako nije drukčije propisano, u pojasu do **300 m** od obale, u uskim kanalima te na prilazima luka i sidrišta plovi se najviše **8 čvorova**, uz posebnu pažnju (NN 52/25, čl. 50. st. 1). Na nekim mjestima (npr. Pelješki kanal, Mali Ždrelac) vrijede posebna ograničenja.\n\n**Sidrenje:** ne sidri bliže od **150 m** od obale prirodnog kupališta ni bliže od **50 m** od ograde uređenog kupališta (NN 52/25, čl. 53. st. 9).\n\n**Privez uz obalu:** nijedan dio plovila, pa ni ispušteni sidreni lanac ili uže, ne smije biti udaljen **70 m ili više** od obale. Mjeri se od krajnje točke pramca ili krme do mjesta na kojem lanac ili uže ulazi u more (čl. 53. st. 7, izmjena NN 40/26 podigla je granicu s 50 m na 70 m). Starije skripte još pišu 50 m.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Ronilac** na površini vuče **žuti ili narančasti balon** promjera najmanje 30 cm. Kad ga vidiš, uspori i zaobiđi ga u širokom luku: ronilac je negdje ispod, a ne nužno točno ispod balona.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Ronioci i zastave:** ronilac rekreativac označava mjesto ronjenja plutačom **narančaste ili crvene** boje, promjera najmanje 30 cm, ili ronilačkom zastavicom (narančasti pravokutnik s bijelom dijagonalom ili zastava **A** signalnog kodeksa). Noću plutača ima bljeskalicu vidljivu najmanje 300 m. Skripte pišu žuti ili narančasti balon, pa je narančasta sigurna po oba izvora.\n\nOd ronilačke oznake drži najmanje **50 m** (NN 52/25, čl. 49. st. 12). Brod zauzet ronilačkim radovima pokazuje krutu zastavu **A** visoku najmanje 1 m (čl. 30. st. 5).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Stara skripta s pitanjima i odgovorima piše "glisiranje 300 m, ostali 200 m od obale". Brojke 200 m u propisu nema: plovila kraća od 15 m drže najmanje 50 m, od 15 do 30 m 150 m, a 30 m i dulja 300 m.',
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					'Starije skripte, i Diverso iz 2025., još prepisuju pravilnik iz 2013. (NN 79/13 i izmjene): "do 150 m od obale 5 čvorova", "jahte 150 m" i "plovila kraća od 24 m". Taj je pravilnik zamijenjen. Danas vrijedi Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, izmijenjen u NN 40/26): do 300 m od obale najviše 8 čvorova, udaljenost od obale ovisi o duljini plovila, a na ulazu u luku sklanjaju se plovila do 20 m.',
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Plovilo kraće od 15 m: najmanje 50 m od obale.",
					"Glisiranje samo dalje od 300 m.",
					"Do 300 m od obale najviše 8 čvorova.",
					"Ronilački balon: žuti ili narančasti na ispitu (pravila ronjenja: narančasti ili crveni), najmanje 30 cm.",
					"Od ronilačke oznake ili zastave A drži najmanje 50 m.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-028" },
			{ type: "check", level: "B", questionId: "propisi-030" },
		],
		cheatSheet: [
			"Od obale: kraće od 15 m 50 m, 15 do 30 m 150 m, 30 m i dulje 300 m.",
			"Ograda uređenog kupališta: s plovilom kraćim od 15 m ne bliže od 50 m, ni u plovidbi ni na sidru.",
			"Prirodno kupalište: ne sidri bliže od 150 m od obale.",
			"Glisiranje samo dalje od 300 m od obale.",
			"Brzina: do 300 m od obale najviše 8 čv.",
			"Ronilac: balon žuti ili narančasti na ispitu (pravila: narančasti ili crveni), najmanje 30 cm.",
			"Ronilačka oznaka ili zastava A: ne bliže od 50 m.",
		],
		source: "original",
	},
	{
		slug: "red-u-lukama",
		area: "propisi",
		order: 8,
		title: "Red u lukama i kanalima",
		summary:
			"Što je u luci zabranjeno, kad se toči gorivo i tko se kome sklanja na ulazu u luku.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Red u luci provodi **tijelo koje upravlja lukom** (lučka uprava, koncesionar), a nadzor nad redom na moru i u lukama ima **lučka kapetanija**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"U luci je, među ostalim, **zabranjeno** (Pravilnik o redu u lukama, NN 72/21, čl. 45. st. 1):\n\n- premještati, mijenjati ili micati tuđe vezove i sidra, osim da spriječiš štetu ili zbog dolaska i odlaska plovila;\n- vezati se za objekte sigurnosti plovidbe i naprave koje nisu za vez, i hodati po njima;\n- zavarivati i ložiti vatru na obali, na plovilu ili na napravama za vez;\n- čistiti, strugati i bojati trup;\n- držati vijak (propeler) u pogonu, osim za potreban manevar.\n\nNeke od tih radnji (premještanje tuđih vezova, zavarivanje i vatru, struganje i bojanje, veće popravke, rad vijka) tijelo koje upravlja lukom može dopustiti uz suglasnost lučke kapetanije (čl. 45. st. 3).\n\n**Kupanje, plivanje i ronjenje** zabranjeni su u lukama, na prilazima luka te u uskim prolazima i kanalima kojima se plovi (čl. 49), i za to nema odobrenja.\n\n**Glisiranje** nije posebna lučka zabrana, nego ga isključuje opći propis: glisirati smiješ samo dalje od **300 m** od obale, a do 300 m od obale i na prilazima luka plovi se najviše **8 čvorova** (NN 52/25, čl. 50).",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Gorivo:** u propisima koji danas vrijede nismo našli pravilo da putnici moraju sići, ali to je dobra praksa: prije točenja iskrcaj putnike i ukrcaj ih tek kad je gorivo natočeno.\n\n**Na ulazu u luku:** plovila duljine do **20 m** moraju se u luci i u polukrugu od **1 NM** od ulaza u luku sklanjati s puta većim plovilima (NN 52/25, čl. 46. st. 1). Plovila koja uplovljavaju ne smiju ometati ona koja isplovljavaju (čl. 46. st. 2). Prednost dakle ima plovilo koje izlazi iz luke, osim što se plovilo do 20 m blizu ulaza uvijek sklanja većem, pa i kad ono uplovljava. Skripte uče da kanal ili tjesnac prelaziš **najkraćim putem**, okomito na njegov smjer. U propisu to pravilo nismo našli (COLREG ga traži za sustave odijeljenog prometa), pa lokalna pravila provjeri kod lučke kapetanije.",
			},
			{
				type: "example",
				level: "B",
				title: "Situacija",
				markdown:
					"Vraćaš se brodicom od 8 m u Split i pola milje od ulaza vidiš trajekt koji isplovljava. Ti se sklanjaš njemu, iako bi ti po pravilima o križanju možda imao prednost. Unutar 1 NM od ulaza manji ustupa većem.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapamti",
				items: [
					"Dobra praksa: gorivo tek kad se putnici iskrcaju.",
					"Plovilo do 20 m sklanja se većem unutar 1 NM od ulaza u luku.",
					"Plovilo koje uplovljava ne ometa ono koje isplovljava.",
					"U luci nema kupanja ni ronjenja, vatre ni vezivanja za plovidbene oznake.",
				],
			},
			{ type: "check", level: "B", questionId: "propisi-033" },
			{ type: "check", level: "B", questionId: "propisi-034" },
		],
		cheatSheet: [
			"Red u luci: upravitelj luke; nadzor: kapetanija.",
			"U luci zabranjeno kupanje i ronjenje (bez iznimke), vatra, vez za plovidbene oznake, vijak izvan manevra.",
			"Glisiranje samo dalje od 300 m; do 300 m od obale i na prilazu luci najviše 8 čv.",
			"Dobra praksa: gorivo toči bez putnika na brodici.",
			"Do 20 m: sklanjaj se većima unutar 1 NM od ulaza u luku.",
			"Kanal prelazi okomito, najkraćim putem (lokalna pravila provjeri kod lučke kapetanije).",
		],
		source: "original",
	},
];

export default lessons;
