import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "oprema-brodice",
		area: "sigurnost-prva-pomoc",
		order: 1,
		title: "A csónak kötelező felszerelése",
		summary:
			"Mire van szükség egy magánhasználatú csónakon, és hogyan változik a lista a parttól való távolsággal?",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A felszerelést a Pravilnik o brodicama, čamcima i jahtama írja elő. A szükséges mennyiség a csónak **rendeltetésétől** és a **hajózási körzettől** függ. Minél távolabb hajózol a parttól, annál hosszabb a lista.\n\nA felszerelés csoportjai: a hajótest felszerelése (horgony, kötelek, kötélbakok), a gépészeti felszerelés, a tűzvédelmi és a mentőeszközök, a jelző- és navigációs eszközök, valamint a szennyezés elleni felszerelés.",
			},
			{
				type: "table",
				level: "B",
				caption: "Válogatás a magánhasználatú csónak felszerelési listájából",
				columns: ["Felszerelés", "Hol kötelező?"],
				rows: [
					[
						"Horgony horgonykötéllel vagy lánccal, tartalék kötél vagy lánc",
						"minden körzetben",
					],
					["Kötélbak az orrban, 6 m felett a tatnál is", "minden körzetben"],
					[
						"3 kikötőkötél (a csónak hosszával egyező, legalább 5 m) és egy vontatókötél (a csónakhossz 4-szerese)",
						"minden körzetben",
					],
					[
						"Vízálló elemlámpa, 2 doboz gyufa vagy öngyújtó",
						"minden körzetben",
					],
					["Vödör vízmerővel, szeméttartó", "minden körzetben"],
					[
						"Navigációs fények",
						"minden körzetben, éjszaka és korlátozott látási viszonyok között",
					],
					["2 evező", "IV. körzet, motor nélküli csónakon"],
					["Mentőmellény mindenkinek", "IV. körzettől a III. körzetig"],
					["Elsősegélydoboz", "IIIc körzettől a III. körzetig"],
					[
						"Radarreflektor",
						"Ha a csónak végsebessége 20 csomó fölött van, a IIIc-től az I. körzetig radarreflektor kell. A biztonság kedvéért minden körzetben legyen nálad radarreflektor, ha éjszaka vagy csökkent látási viszonyok között hajózol.",
					],
					["Tartalék horgony és hangjelző eszköz", "IIIb körzettől felfelé"],
					[
						"Vészkormányzás (vitorlás vagy egy beépített motor)",
						"IIIa körzettől felfelé",
					],
					["Mentőgyűrű", "III. körzettől felfelé"],
					[
						"GNSS, megvilágított iránytű, távcső, naprakész térképek, térképi munkaeszközök",
						"III. körzettől felfelé",
					],
					[
						"Kishajók hajózási kézikönyve, a fények és ködjelzések jegyzéke",
						"III. körzettől felfelé",
					],
					[
						"Mentőtutaj vagy segédcsónak",
						"II. és I. körzet (üzleti célú csónaknál III., II. és I.)",
					],
					[
						"VHF DSC-rádió (a 2006. július 1. előtt épült csónakon hagyományos VHF is használható, amíg új rádiót nem szerelnek be)",
						"II. és I. körzet",
					],
					["Mentőmellény síppal és fényjelzővel", "II. és I. körzet"],
					[
						"3 ejtőernyős rakéta, 3 kézi fáklya, füstjelző (1 a II. körzetben, 2 az I. körzetben)",
						"II. és I. körzet",
					],
					["Műholdas EPIRB-vészjelző bója", "csak az I. körzetben"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A beépített motoros csónakra **fáradtolaj-tároló edény** és olajfelitató anyag is kell.\n\n**Szén-monoxid-érzékelő rendszer (CO)** kell minden olyan csónakra, amelynek a fedélzete alatt az utasoknak vagy a legénységnek tartózkodóhelye van, vagy ahol a fedélzet alatti zárt konyhában gázberendezés, mosogató vagy mindkettő van. A rendszert a hálókabinokba, a gázberendezéssel vagy mosogatóval felszerelt konyhákba és a főfedélzetről megközelíthető, különálló zárt mosdóhelyiségekbe kell beépíteni.\n\nA fedélzet alá beépített meghajtással felszerelt új és meglévő csónakoknak az I. és II. körzetben 2026. 12. 31-ig vészáramforrással kell rendelkezniük. Ennek hat órán át egyszerre kell tudnia ellátni a csónakra felszerelt előírt rendszereket, például a navigációs fényeket és a rádióberendezést.\n\n**Tűzoltó készülék:** lakótérrel ellátott csónakra legalább 1 kg porral, 3 kg CO2-vel vagy 1,8 l habbal töltött hordozható készülék kell. Ha a nyitott csónak fartükrére 25 kW-nál erősebb külmotoros benzinmotor van szerelve, és a hordozható üzemanyagtartály a szabadban van, minden körzetben legalább 2 kg porral, 5 kg CO2-vel vagy 1,8 l habbal töltött készülék kell.\n\n**Vízi robogó:** biztonsági csuklópánt kell (zsinór köti a motor leállítókapcsolóját a csuklódhoz), és rajta mindenki **mentőmellényt és védősisakot** visel. A **20 csomónál** gyorsabb nyitott csónakokon és gumicsónakokon szintén kötelező a biztonsági csuklópánt, amelyet a vezető magára rögzítve visel.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ez a legfontosabbak válogatása. A csónakod pontos listája a hajózási körzettől, a csónak típusától és a motortól függ. A tűzoltó készülékről a tűzről szóló leckében olvashatsz.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"A csónakokról, kis vízi járművekről és jachtokról szóló rendelet (NN 13/20) 10. mellékletének 4.1.12. és 4.1.23. és 4.1.28. közötti pontjai és 4.2-1., 4.2-2. táblázata, az NN 52/20 5. és 6. cikke szerinti módosítással.\n\nA 4.1.12(7) pont az éjszaka és csökkent látási viszonyok között hajózó összes csónakra előírja a radarreflektort. Ennél a mondatnál nem jelöl meg körzetet, a 4.2-1. és 4.2-2. táblázatban pedig üres a IV. körzet mezője. A biztonság kedvéért minden körzetben legyen nálad radarreflektor, ha éjszaka vagy csökkent látási viszonyok között hajózol.\n\nEllenőrzés dátuma 2026. 12. 21. A szabályok változhatnak.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**A kötelező felszerelésen felül ajánlott** (bevált gyakorlat, választható)\n\n- Tartalék horgony a IV. és IIIc körzetben is, ahol nem kötelező.\n- 2 evező vagy segédmotor akkor is, ha van motorod.\n- Csáklya (mezomarinero).\n- Kanna tartalék üzemanyaggal.\n- Elegendő ivóvíz.\n- Védősisak és síp.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Mindenkinek kell mentőmellény a csónakon.",
					"Elemlámpa, horgony és kötél minden körzetben kell.",
					"Minél távolabb vagy a parttól, annál több felszerelés kell. Mentőgyűrű és navigációs felszerelés a III. körzettől, rakéta a II. és I. körzetben.",
					"Vízi robogón és gyors, nyitott csónakon biztonsági csuklópánt kell.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-001",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-004",
			},
		],
		cheatSheet: [
			"A felszerelés a rendeltetéstől és a hajózási körzettől függ.",
			"Mindenütt kötelező a horgony, 3 kikötőkötél, vontatókötél, elemlámpa, gyufa, vödör és szeméttartó.",
			"Tartalék horgony és hangjelző eszköz a IIIb körzettől. Mentőtutaj és VHF DSC a II. és I. körzetben (2006. július 1. előtti csónakon hagyományos VHF is használható). EPIRB csak az I. körzetben.",
			"Mindenkinek mentőmellény, elsősegélydoboz a IIIc körzettől.",
			"A III. körzettől: mentőgyűrű, GNSS, iránytű, távcső és térképek.",
			"Vízi robogón csuklópánt, mentőmellény és védősisak kell.",
		],
		source: "original",
	},
	{
		slug: "sredstva-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		order: 2,
		title: "Mentőeszközök",
		summary:
			"Mentőmellény, mentőgyűrű és mentőtutaj. Melyik egyéni, melyik közös eszköz, és hogyan használod őket?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "A mentőeszközök két csoportja",
				columns: ["Egyéni", "Közös"],
				rows: [
					["mentőmellény", "mentőcsónak"],
					["mentőgyűrű vagy mentőöv", "mentőtutaj (merev vagy felfújható)"],
					["mentőruha", "mentésre szolgáló csónak"],
					["hővédő eszközök (kihűlés ellen)", "gyors mentőcsónak"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **mentőmellény** jóváhagyott típusú legyen, és méretben illeszkedjen a viselőjére, a gyerekeknél is. A felfújható mellény akkor telik meg, amikor **meghúzod az indítókart**, amely megnyitja a gázpatront (CO2). Sok mellény a vízbe kerülve magától felfújódik. Ha leereszt, a csövön át fújj bele levegőt.\n\nA II. és I. körzetben **síp és automatikusan bekapcsoló fényjelző** kell a mellényre. Ugyanez vonatkozik a 20 csomónál gyorsabb csónakokra, ha éjszaka hajóznak.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **mentőgyűrűt** úgy dobd a vízbe esett embernek, hogy a közelében érjen vizet, ne találja el. Ha kötél van rajta, fogd meg a szabad végét.\n\nA szükséges mentőeszközök számát a csónakoknál a kikötőkapitányság, a jachtoknál a Hrvatski registar brodova határozza meg.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Egyéni: mellény, gyűrű, mentőruha, hővédő eszköz.",
					"Közös: mentőcsónak, mentőtutaj, mentésre szolgáló csónak.",
					"Felfújható mentőmellény: húzd meg az indítókart. Ha kell, fújj bele levegőt.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-007",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-008",
			},
		],
		cheatSheet: [
			"Egyéni eszközök: mellény, gyűrű, mentőruha, hővédő eszköz.",
			"Közös: mentőcsónak és mentőtutaj.",
			"A mentőmellény legyen jóváhagyott típusú és megfelelő méretű.",
			"A II. és I. körzetben síp és fényjelző kell a mellényre.",
		],
		source: "original",
	},
	{
		slug: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		order: 3,
		title: "Vészjelzések",
		summary:
			"Hogyan jelezheted, hogy bajban vagy? Rádióval, fénnyel, füsttel, hanggal vagy a karoddal.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Akkor adj le vészjelzést, ha **emberéletek súlyos veszélyben vannak**. Például a csónak süllyed, ég vagy megfeneklett, vagy valaki a tengerbe esett. A tengeren mindenki ismeri ezeket a jelzéseket. Aki látja vagy hallja, köteles segíteni vagy továbbadni a jelzést.",
			},
			{
				type: "table",
				level: "common",
				caption: "Nemzetközi vészjelzések",
				columns: ["Típus", "Jelzés"],
				rows: [
					["Rádió", "MAYDAY háromszor kimondva a 16-os VHF-csatornán"],
					["Látható jelzések", "vörös ejtőernyős rakéta, vörös kézi fáklya"],
					["Látható jelzések", "narancssárga füst füstpatronból"],
					[
						"Látható jelzések",
						"az oldalra nyújtott karok lassú emelgetése és leengedése",
					],
					["Látható jelzések", "sűrű füstöt adó tűz a csónakon"],
					["Fény vagy hang", "SOS: három rövid, három hosszú, három rövid"],
					["Hang", "folyamatos jelzés bármely hangjelző eszközzel"],
					["Hang", "nagyjából percenként leadott lövések"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption:
					"Hallgasd meg az SOS-t: három rövid, három hosszú, három rövid.",
				props: {
					pattern: "sos",
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Jelzőtűzhöz soha ne használj benzint, mert berobbanhat. Tréfából vagy próbaképp ne adj le vészjelzést. A téves riasztás mentést indít, és büntetést von maga után.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **DSC**-képes VHF-rádióval a vörös **DISTRESS** gombbal is jelezd a vészhelyzetet, majd mondd be hangon a MAYDAY-jelzést a 16-os csatornán. A lépéseket a DSC és GMDSS leckében találod.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"A keresztbe tett evezők nem szerepelnek a vészjelzések nemzetközi listáján (COLREG, IV. melléklet), így nem számítanak hivatalos vészjelzésnek.",
			},
			{
				type: "remember",
				level: "common",
				title: "Jegyezd meg",
				items: [
					"Háromszor MAYDAY a 16-os csatornán.",
					"Vörös rakéta vagy fáklya, narancssárga füst.",
					"SOS: három rövid, három hosszú, három rövid (... --- ...).",
					"Oldalra nyújtott karok emelgetése és leengedése, folyamatos hangjelzés.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-011",
			},
			{
				type: "check",
				level: "common",
				questionId: "sigurnost-prva-pomoc-014",
			},
		],
		cheatSheet: [
			"Rádió: MAYDAY ×3 a 16-os csatornán, DSC-n a DISTRESS gomb.",
			"Látható jelzések: vörös rakéta vagy fáklya, narancssárga füst, a karok fel-le mozgatása.",
			"SOS fénnyel vagy hanggal: három rövid, három hosszú, három rövid.",
			"Hangjelzések: folyamatos kürtjelzés, percenkénti lövés.",
			"Jelzőtűzhöz soha ne használj benzint.",
		],
		source: "original",
	},
	{
		slug: "sar-sluzba",
		area: "sigurnost-prva-pomoc",
		order: 4,
		title: "Kutatás és mentés (SAR, MRCC)",
		summary:
			"Ki irányítja a tengeri mentést Horvátországban, és hogyan hívhatsz segítséget?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A **SAR** (Search and Rescue) a tengeri kutató-mentő szolgálat. Horvátországban így épül fel:\n\n- **MRCC Rijeka**, a minden műveletet irányító és összehangoló országos központ.\n- **Alközpontok**: nyolc kikötőkapitányság (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik).\n- **Part menti megfigyelőegységek**: a kapitányságok kirendeltségei.\n- Tengeri, légi és szárazföldi **mentőegységek**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Hogyan hívhatsz segítséget?",
				items: [
					"Az MRCC Rijeka telefonszáma: 195",
					"Általános segélyhívó: 112",
					"16-os VHF-csatorna vagy DSC-hívás a 70-es csatornán",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Az MRCC összehangolja a keresést, segítségül hívja a közeli egységeket és hajókat, és együttműködik a szomszédos országok szolgálataival.\n\nA hajózásra veszélyes helyzeteket (például egy úszó konténert) és a **tengerszennyezést** mielőbb jelentsd a **pontos hely megadásával**, majd várd meg az utasításokat.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Az MRCC Rijeka a **195-ös számon** hívható. A 112-es szám és a 16-os VHF-csatorna is elérhető.",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-018",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-020",
			},
		],
		cheatSheet: [
			"Az MRCC Rijeka irányítja a tengeri kutatást és mentést.",
			"Telefon: 195 vagy 112. Rádió: 16-os VHF-csatorna.",
			"Nyolc kikötőkapitányság működik alközpontként.",
			"A veszélyt és a szennyezést a pontos helyével együtt jelentsd.",
		],
		source: "original",
	},
	{
		slug: "pozar",
		area: "sigurnost-prva-pomoc",
		order: 5,
		title: "Tűz a csónakon",
		summary:
			"Mivel olts, hogyan használd a tűzoltó készüléket, és mikor hagyd el a csónakot?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A csónakon közel van egymáshoz az üzemanyag, az olaj, a gáz és az elektromos hálózat, így gyorsan terjed a tűz. Amint észreveszed, **azonnal** kezdd oltani, bármivel, ami kéznél van. Először a **hordozható tűzoltó készüléket** használd.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Oltóeszközök**:\n\n- **Szabványos**: hordozható készülékek vagy beépített rendszerek **porral**, **habbal** vagy **CO2-vel**. A kis csónakokon általában a **porral oltó készülék** a legjobb.\n- **Kéznél lévő**: homok, takaró vagy nedves szövet, amellyel letakarhatod a lángot.\n\nA készüléken szerepel, milyen tüzekhez használható és meddig érvényes. Lejárat után vidd szervizbe.",
			},
			{
				type: "example",
				level: "B",
				title: "A tűzoltás lépései",
				markdown:
					"1. Állítsd le a motort, és zárd el az üzemanyag- és gázellátást.\n2. Fordítsd úgy a csónakot, hogy a szél az emberektől elfelé vigye a lángot és a füstöt.\n3. A készülék sugarát a **láng tövére** irányítsd, ne a tetejére.\n4. Ha a géptér ég, ne nyisd fel teljesen a fedelet, mert azzal levegőt engedsz be. Ha van oltónyílás, azon át olts.\n5. Ha nem sikerül eloltani a tüzet, vedd fel a mentőmellényt, adj le vészjelzést, és a vezető utasítására hagyd el a csónakot.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fire-wind",
				caption:
					"Fordítsd úgy a csónakot, hogy a szél az emberektől elfelé vigye a füstöt, és nézd meg, merre tart az oltósugár.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Égő üzemanyagot és olajat **ne olts vízzel**. A víz szétteríti az égő folyadékot, és a tűz továbbterjed. Feszültség alatt álló elektromos berendezést se olts vízzel.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Azonnal kezdd oltani, először a hordozható tűzoltó készülékkel.",
					"Kis csónakra általában a porral oltó készülék a legjobb.",
					"A sugarat a láng tövére irányítsd.",
					"Égő üzemanyagot és feszültség alatt lévő elektromos berendezést ne olts vízzel.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-022",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-024",
			},
		],
		cheatSheet: [
			"Azonnal olts a hordozható készülékkel.",
			"Készülékek: porral, habbal vagy CO2-vel oltók. Kéznél lévő eszköz: homok és takaró.",
			"Állítsd le a motort, zárd el az üzemanyagot, és a szél az emberektől elfelé vigye a lángot.",
			"A sugarat a láng tövére irányítsd. Az üzemanyagtüzet ne oltsd vízzel.",
			"Ha lejárt a készülék, vidd szervizbe.",
		],
		source: "original",
	},
	{
		slug: "prodor-nasukavanje-sudar",
		area: "sigurnost-prva-pomoc",
		order: 6,
		title: "Vízbetörés, megfeneklés és ütközés",
		summary:
			"Mit tegyél, ha víz jut a csónakba, ha megfeneklesz, vagy ha összeütközöl egy másik járművel?",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Vízbetörés:** távolítsd el a vizet minden elérhető eszközzel (szivattyú, vödör), és próbáld ideiglenesen lezárni a lyukat (dugó, rongy, párna). Ellenőrizd, van-e nyitva olyan szelep vagy nyílás, amelyen át bejuthat a víz.\n\nHa a csónakot nem tudod megmenteni, vidd ki a hajóútból, és próbáld **alkalmas helyen megfeneklettetni**. Elsősorban az emberek biztonságára figyelj.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Megfeneklés:** ne adj azonnal teljes gázt hátramenetben, mert ezzel nagyobb kárt okozhatsz. Előbb állapítsd meg:\n\n- Milyen a fenék (homokos vagy köves)?\n- Mekkora a kár, és a hajótest mekkora része fekszik fel a fenékre?\n- Jut-e víz a csónakba?",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Ütközés:** csak akkor hagyhatod el a helyszínt, ha meggyőződtél róla, hogy a másik járművön mindenki biztonságban van. Ha a te csónakod kevésbé sérült, segíts a másiknak. Először az **embereket** mentsd, utána a vagyontárgyakat. Mindenképpen **cserélj adatot a másik jármű vezetőjével**.\n\nEmberek mentéséért **nem jár díj**. Vagyontárgyak mentéséért **méltányos díj** jár, legfeljebb a megmentett vagyontárgy értékéig.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **csónak elhagyását** a vezető rendeli el, csak miután a legénység minden mást megpróbált. Előtte mindenki felveszi a mellényét, a legénység pedig leadja a vészjelzést és magával viszi, ami úszik és elvihető. A rendkívüli eseményt vagy balesetet utólag jelentsd a kikötőkapitányságnak.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Vízbetörésnél távolítsd el a vizet, és zárd le a nyílást.",
					"Megfeneklésnél először ellenőrizd a feneket, a károkat és az esetleges vízbetörést.",
					"Ütközésnél maradj a helyszínen, segíts, és cserélj adatot a másik jármű vezetőjével.",
					"Az emberek mentése megelőzi a vagyontárgyakét. Személymentésért nem jár díj.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-025",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-028",
			},
		],
		cheatSheet: [
			"Vízbetörésnél távolítsd el a vizet, és zárd le a lyukat.",
			"Ha süllyed a csónak, vidd ki a hajóútból, és fenekeltesd meg alkalmas helyen.",
			"Megfeneklésnél ellenőrizd a feneket, a károkat és az esetleges vízbetörést.",
			"Ütközésnél maradj ott, segíts, és cserélj adatot a másik jármű vezetőjével.",
			"Emberek mentéséért nem jár díj. Vagyontárgyak mentéséért méltányos díj jár.",
		],
		source: "original",
	},
	{
		slug: "prezivljavanje-u-moru",
		area: "sigurnost-prva-pomoc",
		order: 7,
		title: "Túlélés a tengeren",
		summary: "Hogyan őrizheted meg a hődet és az erődet, ha a vízbe kerülsz?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A tested azonos hőmérséklet mellett a tengerben sokkal gyorsabban lehűl, mint a levegőn. A vízben két dologra figyelj: **maradj a felszínen**, és **őrizd meg a testhődet**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A teendőid:\n\n- **Azonnal vedd fel a mentőmellényt**, és fújd fel.\n- Amikor a hideg vízbe kerülsz, az első pillanatokban lélegezz lassan, és ne ess pánikba.\n- **Ne vedd le a ruháidat**, mert vizesen is szigetelnek. Ha tudod, takard be a fejed.\n- **Ne ússz céltalanul**. A mozgás fáraszt és hűti a tested.\n- Kapaszkodj bármibe, ami úszik. Ha a csónak a felszínen maradt, maradj mellette, mert könnyebb észrevenni.\n- Húzd a térded a mellkasodhoz, és fond keresztbe a karodat a mellkasodon, hogy kevesebb hőt veszíts.\n- Ha mások is vannak a vízben, húzódj hozzájuk.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A kihűlés (hipotermia) fokozatos. Először reszketés, aztán zavartság és álmosság jelentkezik. Ezért a mentőmellény és a gyors segélyhívás a legfontosabb.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Azonnal vedd fel a mentőmellényt.",
					"Maradjon rajtad a ruha, és legyen betakarva a fejed.",
					"Mozogj minél kevesebbet, gömbölyödj össze. Ha mások is vannak a vízben, húzódj hozzájuk.",
					"Maradj a csónak mellett, ha a felszínen van.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-030",
			},
		],
		cheatSheet: [
			"Azonnal vedd fel a mentőmellényt.",
			"Ne vedd le a ruhád, takard be a fejed.",
			"Ne ússz céltalanul, őrizd meg a testhődet.",
			"Húzd a térded a mellkasodhoz. Ha mások is vannak a vízben, húzódj hozzájuk.",
			"Maradj a felszínen úszó csónak mellett.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-osnove",
		area: "sigurnost-prva-pomoc",
		order: 8,
		title: "Elsősegélynyújtás a kishajón: alapok",
		summary:
			"Milyen sérülések történhetnek a kishajón, mit kell tartani az elsősegélydobozban, és mikor kapsz felmentést az elsősegélyvizsga alól.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ha írásban igazolod a bizottságnak, hogy más szervnél már sikeres elsősegélyvizsgát tettél, nem kell megismételned. Kérdezd meg a hivatalt, elfogadják-e a jogosítványod másolatát (lásd a Hogyan szerezhetsz engedélyt? című leckét).\n\nA kishajón így is szükséged van erre a tudásra, mert a segítség messze van.",
			},
			{
				type: "table",
				level: "B",
				caption: "Sérülések forrásai a kishajón",
				columns: ["Típus", "Példák"],
				rows: [
					["Hőhatás okozta", "a motor forró kipufogócsonkja, tűz, napfény"],
					[
						"Mechanikai",
						"esés a nedves fedélzeten, ütődés a felszereléshez, a kötél beszorítja az ujjadat vagy elkap a hajócsavar",
					],
					["Vegyi", "akkumulátorsav, égéstermékek, üzemanyag"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Elsősegélydoboznak** kell lennie a kishajón a Kishajók kötelező felszerelése című leckében felsorolt hajózási körzetekben. Az I. és II. körzetben elsősegélyszekrény szükséges. Tartsd száraz, mindenki számára ismert helyen. Ellenőrizd a lejárati időket, és pótold, amit felhasználsz.\n\nVészhelyzetben hívd a **112-t**, a tengeren pedig eléred az **MRCC-t a 195-ös számon** és a 16-os VHF-csatornán. Ha rádión szeretnél orvosi tanácsot kérni, használd a PAN PAN MEDICO hívást.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"A felmentéshez írásos igazolás kell.",
					"Sérülést okozhat hőhatás, mechanikai hatás vagy vegyi anyag.",
					"Az elsősegélydoboz legyen száraz és hozzáférhető. Ellenőrizd a készlet lejárati idejét.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-032",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-033",
			},
		],
		cheatSheet: [
			"Kérdezd meg a hivatalt, elfogadják-e a jogosítványod másolatát.",
			"Sérülések forrásai: hőhatás, mechanikai hatás, vegyi anyagok.",
			"A IIIc hajózási körzettől elsősegélydoboz kell.",
			"Vészhelyzet: 112, a tengeren 195 és a 16-os VHF-csatorna.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-postupci",
		area: "sigurnost-prva-pomoc",
		order: 9,
		title: "Elsősegély: újraélesztés, kihűlés és hőség",
		summary:
			"A legfontosabb teendők, ha valaki nem lélegzik, kihűl vagy hőhatás miatt rosszul lesz.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Az illető nem reagál.** Ellenőrizd, hogy biztonságos-e a helyszín, szólítsd meg hangosan, és óvatosan rázd meg a vállát. Ha nem reagál, azonnal hívd a **112-t** (a tengeren a 195-öt), vagy kérj meg erre valakit. Ezután hajtsd hátra a fejét és emeld meg az állát. Legfeljebb 10 másodpercig figyeld, hallgasd és érezd, hogy normálisan lélegzik-e.\n\n- **Normálisan lélegzik:** fordítsd **stabil oldalfekvésbe**, és folyamatosan figyeld az állapotát.\n- **Nem lélegzik normálisan:** azonnal kezdd meg az **újraélesztést**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "first-aid-flow",
				caption:
					"Koppints az Igen vagy a Nem gombra, és menj végig a lépéseken.",
			},
			{
				type: "example",
				level: "B",
				title: "Felnőtt újraélesztése",
				markdown:
					"1. Tedd a kezed a mellkas közepére, nyújtott könyökkel.\n2. Végezz **30 mellkaskompressziót** gyorsan és erőteljesen (percenként kb. 100 és 120 között, 5 és 6 cm közötti mélységgel).\n3. Adj **2 befúvást** szájból szájba.\n4. Ismételd a 30 : 2 arányú ciklust, amíg meg nem érkezik a segítség, vagy az illető újra lélegezni nem kezd.\n\nVízbe fulladásnál kezdj **5 befúvással**, majd folytasd 30 : 2 arányban. Ha van a közelben automata külső defibrillátor (AED), kapcsold be, és kövesd a hangutasításait.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kihűlés (hipotermia):** óvatosan, hirtelen mozdulatok nélkül vidd ki az illetőt a vízből és a szélből. Vedd le a nedves ruháit, takard be pokróccal vagy hővédő fóliával, és takard be a fejét is. Ha eszméleténél van és tud nyelni, adj neki meleg, édes italt.\n\n**Fagyási sérülés:** lassan melegítsd fel. Ne dörzsöld a bőrt, és ne tedd erős tűz közelébe.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Hőség:** napszúrás vagy hőguta esetén azonnal hívd a 112-t (a tengeren a 195-öt is). Vidd az illetőt árnyékba, és hűtsd a bőrét nedves törülközővel vagy tengervízzel, amíg megérkezik a segítség.\n\n**Égési sérülés:** hűtsd hosszasan langyos vagy hideg vízzel, jég nélkül, és fedd le tiszta gézzel. Ha **akkumulátorsav** kerül a bőrre vagy a szembe, öblítsd bő vízzel.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Kihűlés esetén ne adj alkoholt, és ne dörzsöld az illető karját vagy lábát. Ez a vizsgához szükséges tudnivalók összefoglalója.",
			},
			{
				type: "remember",
				level: "B",
				title: "Jegyezd meg",
				items: [
					"Nem reagál, de lélegzik: stabil oldalfekvés.",
					"Nem lélegzik: 112 és újraélesztés, 30 mellkaskompresszió : 2 befúvás.",
					"Vízbe fulladás: először 5 befúvás.",
					"Kihűlés: száraz, meleg hely, alkohol és dörzsölés nélkül.",
					"Hőség: árnyék, hűtés, folyadék.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-034",
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-036",
			},
		],
		cheatSheet: [
			"Nem lélegzik normálisan: 112, majd 30 mellkaskompresszió : 2 befúvás.",
			"Vízbe fulladás: először 5 befúvás.",
			"Lélegzik, de eszméletlen: stabil oldalfekvés.",
			"Kihűlés: vedd le a nedves ruhát, takard be az illetőt, alkoholt ne adj.",
			"Hőguta: azonnal 112, árnyék, hűtés.",
		],
		source: "original",
	},
];

export default translation;
