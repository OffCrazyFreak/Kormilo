import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "vjetrovi-jadrana",
		area: "meteorologija",
		order: 1,
		title: "Az Adria szélrózsája",
		summary: "A nyolc szél neve és az irányok, amelyekből fújnak.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Az Adrián mindegyik fő irányból saját nevű szél fúj. A szelet mindig arról az irányról nevezzük el, **ahonnan érkezik**. A bura északkeletről érkezik, és délnyugatra fúj.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Koppints a szélre a térképen, és nézd meg, honnan fúj és milyen.",
				props: {
					mode: "explore",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Nyolc szél",
				columns: ["Irány", "Szél", "Más nevek"],
				rows: [
					["N (észak)", "tramontana", ""],
					["NE (északkelet)", "bura", ""],
					["E (kelet)", "levanat", "levant"],
					["SE (délkelet)", "jugo", "šilok, široko"],
					["S (dél)", "oštro", ""],
					["SW (délnyugat)", "lebić", "garbin"],
					["W (nyugat)", "ponente", "pulenat"],
					["NW (északnyugat)", "maestral", ""],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A szél arról az irányról kapja nevét, ahonnan fúj.",
					"Bura NE, jugo SE, maestral NW.",
					"Lebić SW, oštro S, tramontana N.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-004",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-007",
			},
		],
		cheatSheet: [
			"A szelet arról az irányról nevezzük el, ahonnan érkezik.",
			"N tramontana, NE bura, E levanat, SE jugo.",
			"S oštro, SW lebić, W ponente, NW maestral.",
		],
		source: "original",
	},
	{
		slug: "bura-i-jugo",
		area: "meteorologija",
		order: 2,
		title: "Bura és jugo",
		summary: "Az Adria két legfontosabb szele és az előjeleik.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A **bura** hideg, száraz szél a szárazföld felől. Erős széllökésekben (refule) zúdul le a hegyekből a tengerre, és vízpermetet ver fel. Szinte előjel nélkül is megérkezhet, és rövid idő alatt orkánerejű lehet. Az **Adria legveszélyesebb szelének** tartják.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **jugo** meleg, nedves szél a tenger felől. Egyenletesen fúj, fokozatosan erősödik, felhőket és esőt hoz. Az Adria hosszában fúj, ezért magas, hosszú hullámokat kelt, különösen a nyílt tengeren és délen.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Hasonlítsd össze a burát és a jugót: irány, előjelek és menedék.",
				props: {
					compare: ["bura", "jugo"],
					show: "signs",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Hogyan ismered fel őket?",
				columns: ["", "Bura", "Jugo"],
				rows: [
					["Irány", "NE, a szárazföld felől", "SE, a tenger felől"],
					["Levegő", "hideg, száraz, tiszta", "meleg, nedves, párás"],
					["Légnyomás", "emelkedik", "csökken"],
					[
						"Égbolt",
						"fehér felhősapka a part menti hegyeken",
						"pára délkeleten, egyre több felhő",
					],
					["Tenger", "alacsonyabb szint (apály)", "magasabb szint (dagály)"],
					[
						"Hogyan érkezik?",
						"hirtelen, lökésekben",
						"fokozatosan, egyenletesen",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Amint észreveszed a bura jeleit, **indulj azonnal a legközelebbi biztonságos kikötőbe vagy öbölbe**. A jugo több időt hagy, de a hullámok órákon át nőnek, így ilyenkor se várj az utolsó pillanatig.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A bura hideg és száraz, hirtelen, erős lökésekben fúj.",
					"A hegyek feletti felhősapka közeledő burát jelez.",
					"A jugo meleg és nedves, fokozatosan erősödik, hullámokat és esőt hoz.",
					"Csökkenő légnyomás és délkeleti pára: közeledik a jugo.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-014",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-015",
			},
		],
		cheatSheet: [
			"A bura a legveszélyesebb: hirtelen érkezik, hideg, száraz és lökésekben fúj.",
			"A bura jelei: felhősapka, száraz levegő és emelkedő légnyomás.",
			"A jugo meleg és nedves, fokozatosan erősödik, és magas hullámokat kelt.",
			"A jugo jelei: csökkenő légnyomás, pára délkeleten (SE) és növekvő páratartalom.",
			"Ha a bura jeleit látod, azonnal menj védett helyre.",
		],
		source: "original",
	},
	{
		slug: "maestral-nevera-i-ostali",
		area: "meteorologija",
		order: 3,
		title: "Maestral, nevera és más szelek",
		summary:
			"A nappali nyári szél, a hirtelen zivatarok és a ritkábban említett szelek.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A **maestral** kellemes nyári északnyugati szél. Nappal a szárazföld gyorsabban melegszik, mint a tenger, így a levegő a tenger felől a part felé áramlik. Általában délelőtt indul, kora délután a legerősebb, napnyugta felé pedig gyengül. Szűk csatornákban, például a Hvar és Pelješac melletti csatornákban, meglehetősen erős lehet.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Állítsd az órát, és figyeld meg, hogyan erősödik és gyengül a maestral a nap folyamán.",
				props: {
					highlight: "maestral",
					show: "day-cycle",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A rendszeres maestral **tartósan szép időt** jelez. Éjjel a szárazföld felől fújó gyenge **burin** váltja fel, mert a szárazföld gyorsabban lehűl, mint a tenger.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"A **nevera** rövid, erős nyári zivatar. Hirtelen, általában nyugat felől (NW és SW közül) érkezik, mennydörgéssel, záporral és erős széllökésekkel. Pontosan előre jelezni nehéz. Ha nyugaton magas, sötét felhőket látsz vagy mennydörgést hallasz, indulj a legközelebbi kikötőbe vagy öbölbe.",
			},
			{
				type: "table",
				level: "common",
				caption: "A többi szél",
				columns: ["Szél", "Mit kell tudnod?"],
				rows: [
					["Tramontana (N)", "hideg északi szél, a burához hasonló"],
					[
						"Levanat (E)",
						"keleti szél, gyakran a burához hasonlít, ciklonnal esőt is hozhat, néha a szép időt kísérő meleg szél",
					],
					["Oštro (S)", "meleg, nedves déli szél, a jugóhoz hasonló"],
					[
						"Lebić (SW)",
						"a nyílt tenger felől fúj, felkavarja a délnyugatra nyitott kikötők és öblök vizét",
					],
					[
						"Ponente (W)",
						"ritka nyugati szél az Adrián, gyorsan érkezik, rövid ideig tart, és veszélyes lehet",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A maestral nyáron, nappal, a tenger felől fúj. Szép időt jelez.",
					"A burin gyenge éjszakai szél a szárazföld felől.",
					"A nevera hirtelen érkező rövid, erős nyugati zivatar.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-018",
			},
			{
				type: "check",
				level: "common",
				questionId: "meteorologija-021",
			},
		],
		cheatSheet: [
			"A maestral északnyugatról fúj nyári napokon, kora délután a legerősebb.",
			"A rendszeres maestral tartós jó időt jelez.",
			"A nevera rövid, erős zivatar nyugatról. Menj azonnal védett helyre.",
			"A délnyugati lebić veszélyes a délnyugatra nyitott kikötőkben.",
		],
		source: "original",
	},
	{
		slug: "elementi-vremena",
		area: "meteorologija",
		order: 4,
		title: "Az időjárás elemei és a mérőműszerek",
		summary:
			"Hőmérséklet, légnyomás, páratartalom, látótávolság és a hozzájuk tartozó mérések.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Az **időjárás** a légkör pillanatnyi állapota egy hely fölött. A hőmérséklet, a légnyomás, a páratartalom, a látótávolság, a felhőzet, a csapadék, a szél és a tenger állapota írja le. Az első három a legfontosabb, változásaikból következik az összes többi.\n\nAz időjárási jelenségek a **troposzférában**, a légkör nagyjából tíz kilométer vastag legalsó rétegében fordulnak elő.",
			},
			{
				type: "table",
				level: "B",
				caption: "Mit mivel mérünk?",
				columns: ["Elem", "Műszer", "Mértékegység"],
				rows: [
					["Levegő-hőmérséklet", "hőmérő", "°C"],
					["Légnyomás", "barométer (aneroid)", "hPa"],
					["Páratartalom", "higrométer", "% (relatív páratartalom)"],
					["Szélsebesség", "anemométer", "csomó, m/s vagy Beaufort-fok"],
					["Látótávolság", "becslés szemmel", "km, ködben m"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"1 km alatti látótávolságnál **ködről**, 1 és 10 km között **párásságról** beszélünk.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Ha lehűl a levegő, de a vízgőz mennyisége nem változik, **nő a relatív páratartalom**. Ezért keletkezik éjjel harmat és köd.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A barométer hPa-ban méri a légnyomást.",
					"A higrométer százalékban méri a páratartalmat.",
					"1 km alatt köd, 1 és 10 km között párásság.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-026",
			},
		],
		cheatSheet: [
			"A legfontosabb elemek: hőmérséklet, légnyomás, páratartalom.",
			"A barométer hPa-ban, a higrométer %-ban, a hőmérő °C-ban mér, az anemométer a szelet méri.",
			"Köd 1 km alatt, párásság 1 és 10 km között.",
		],
		source: "original",
	},
	{
		slug: "tlak-ciklone-anticiklone",
		area: "meteorologija",
		order: 5,
		title: "Légnyomás, ciklonok és anticiklonok",
		summary: "Miért fúj a szél, és mit árul el a barométer az időjárásról?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A **szél** a levegő áramlása a magasabb légnyomású területről az alacsonyabb légnyomású terület felé. A légnyomáskülönbség azért keletkezik, mert a szárazföld gyorsan, a tenger lassan melegszik fel és hűl le. Nyomáskülönbség nélkül nincs szél.",
			},
			{
				type: "visual",
				level: "B",
				visual: "pressure-systems",
				caption: "Légnyomás, szél és barométer.",
			},
			{
				type: "table",
				level: "B",
				caption: "Két légnyomási rendszer",
				columns: ["", "Anticiklon", "Ciklon"],
				rows: [
					["Légnyomás", "magas", "alacsony"],
					["Időjárás", "többnyire szép", "felhők, eső, szél"],
					[
						"Áramlási irány (északi félteke)",
						"az óramutató járásával megegyezően",
						"az óramutató járásával ellentétesen",
					],
					["A barométer jelzése közeledéskor", "emelkedik", "csökken"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A keringést a Föld forgása okozza (Coriolis-erő). A hajón leginkább azt érdemes figyelned, **hogyan változik a légnyomás**. Néhány óránként jegyezd fel a barométer értékét.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A légnyomás gyors esése rosszabb időt és erős szelet jelez. Minél gyorsabban esik, annál közelebb lehet és erősebb lehet a vihar.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A szél a magas légnyomású terület felől az alacsony felé fúj.",
					"Az anticiklon jó, a ciklon rossz időt hoz.",
					"Az északi féltekén a ciklon az óramutató járásával ellentétesen kering.",
					"A hirtelen légnyomásesés vihart jelez.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-028",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-029",
			},
		],
		cheatSheet: [
			"A levegő magasabb nyomású területről alacsonyabb nyomású területre áramlik.",
			"Anticiklon: magas légnyomás, szép idő.",
			"Ciklon: alacsony légnyomás, rossz idő, az óramutató járásával ellentétes keringés.",
			"Figyeld a légnyomás változását. A gyors esés vihart jelez.",
		],
		source: "original",
	},
	{
		slug: "oblaci-magla-oborine",
		area: "meteorologija",
		order: 6,
		title: "Felhők, köd és csapadék",
		summary: "A felhők típusai, a zivatarfelhő és a köd hatása a hajózásra.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A **felhő** apró vízcseppek vagy jégkristályok látható együttese a levegőben. Az alapformák: **cirrus** (vékony, magas, szálakból áll), **stratus** (az eget beborító szürke réteg), **cumulus** (fehér, vattaszerű gomolyfelhő) és **cumulonimbus** (magas zivatarfelhő).",
			},
			{
				type: "table",
				level: "B",
				caption: "A felhők magassága",
				columns: ["Szint", "Magasság"],
				rows: [
					["Alacsony", "nagyjából 2 km-ig"],
					["Közepes", "nagyjából 2-7 km"],
					["Magas", "nagyjából 5-13 km"],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A **cumulonimbus** magasra nyúlik, alul sötét, teteje gyakran üllő alakú. Mennydörgést, záport, olykor jégesőt és erős széllökéseket hoz. Ez a nevera felhője.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **köd** a tenger felszínén lévő felhő. Csökkenti a látótávolságot, és megnehezíti a navigációt. A **csapadék** (eső, szitálás, hó, jégeső) is csökkenti a látótávolságot. Ilyenkor kapcsold fel a fényeket, lassíts és adj ködjelzést.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Cumulonimbus: mennydörgés és nevera.",
					"Alacsony felhők 2 km-ig, középszintűek kb. 2-7 km, magasak kb. 5-13 km között. A tartományok átfedik egymást.",
					"Köd vagy csapadék esetén kapcsold fel a fényeket, lassíts és adj hangjelzést.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-030",
			},
		],
		cheatSheet: [
			"Felhőformák: cirrus, stratus, cumulus, cumulonimbus.",
			"A cumulonimbus mennydörgést és neverát hoz.",
			"Alacsony: 2 km-ig. Középszintű: kb. 2-7 km. Magas: kb. 5-13 km.",
		],
		source: "original",
	},
	{
		slug: "beaufort-i-valovi",
		area: "meteorologija",
		order: 7,
		title: "Beaufort-skála és hullámok",
		summary: "A szélerősség mértéke és a hullámok jellemzői.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A szélerősséget **csomóban** vagy a **Beaufort-skála** 0-tól 12-ig terjedő fokozataiban adjuk meg. Az adriai előrejelzések gyakran Beaufort-fokokat használnak. Ismerd meg a fokozatok jelentését.",
			},
			{
				type: "visual",
				level: "B",
				visual: "beaufort-scale",
				caption: "Mozgasd a csúszkát, és figyeld, hogyan változik a tenger.",
				props: {
					mode: "explore",
				},
			},
			{
				type: "table",
				level: "B",
				caption: "Beaufort-skála",
				columns: ["Bf", "Név", "Csomó"],
				rows: [
					["0", "szélcsend", "kevesebb mint 1"],
					["1", "gyenge légmozgás", "1-3"],
					["2", "könnyű szellő", "4-6"],
					["3", "gyenge szél", "7-10"],
					["4", "mérsékelt szél", "11-16"],
					["5", "élénk szél", "17-21"],
					["6", "erős szél", "22-27"],
					["7", "heves szél", "28-33"],
					["8", "viharos szél", "34-40"],
					["9", "erősen viharos szél", "41-47"],
					["10", "dühöngő vihar", "48-55"],
					["11", "orkánszerű vihar", "56-63"],
					["12", "orkán", "legalább 64"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A hullámot három adat írja le: a **magasság** a hullámvölgy és a hullámhegy függőleges távolsága, a **hossz** két hullámhegy vízszintes távolsága, a **periódus** pedig két hullámhegy ugyanazon a ponton való áthaladása között eltelt idő.\n\nA **szélhullámzást** az éppen fújó szél hozza létre. A **maradék hullámzás** hosszú, lekerekített hullámokból áll, amelyek szél nélkül maradnak meg a vihar után, vagy távoli vihart jeleznek.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Már 4-es Beaufort-fok körül megjelennek a fehér hullámtarajok, a kis, nyitott kishajóba becsap a víz, és a hajó instabillá válik. Ha még kevés a tapasztalatod, indulás előtt nézd meg az előrejelzést, és maradj a parton, ha erős szelet jeleznek.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A skála fokozatai 0-tól 12-ig terjednek.",
					"Minden fokozat egy sebességtartományt fed.",
					"A szélhullámzást a fújó szél kelti, a maradék hullámzás szél nélkül is fennáll.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-034",
			},
		],
		cheatSheet: [
			"A Beaufort-skála 0-tól 12-ig terjed. A 6 Bf 22-27 csomó.",
			"A hullámot a magassága, hossza és periódusa írja le.",
			"A szélhullámzást a szél kelti, a maradék hullámzás szél nélkül is fennmarad.",
		],
		source: "original",
	},
	{
		slug: "struje-plima-oseka",
		area: "meteorologija",
		order: 8,
		title: "Tengeri áramlások, dagály és apály",
		summary: "Hogyan halad az adriai áramlás, és miért kicsi itt a dagály?",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Az **adriai áramlás** a földközi-tengeri áramlás része. Az Otrantói-szoroson lép be, a keleti part mentén (Albánia, Montenegró, Horvátország) északnyugatra tart, majd az olasz part mentén tér vissza. Az **óramutató járásával ellentétesen** kering. Többnyire gyenge, a csatornákban és szorosokban erősebb.",
			},
			{
				type: "visual",
				level: "B",
				visual: "adriatic-current",
				caption:
					"Kövesd az áramlást a bejárattól a keleti part mentén az olasz partig.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **dagály** a tengerszint időszakos emelkedése, az **apály** az időszakos süllyedése. A Hold és a Nap vonzása okozza, a Hold hatása erősebb. Az Adrián az árapály kicsi és vegyes: általában naponta két dagály és két apály van, néha csak egy.\n\nA vízszintkülönbség délen kb. 20-30 cm, északon 30-50 cm (legfeljebb nagyjából egy méter). Egyes óceánokon a 10 métert is meghaladja.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A tengerszintet a **légnyomás és a szél** is befolyásolja. Jugo és alacsony légnyomás idején a vízszint magasabb, bura és magas légnyomás idején alacsonyabb.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Az áramlás a horvát part felől északnyugatra tart, az olasz part mentén tér vissza.",
					"Az Adrián az árapály kicsi.",
					"A jugo emeli, a bura csökkenti a tengerszintet.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-037",
			},
		],
		cheatSheet: [
			"Az adriai áramlás az óramutató járásával ellentétesen kering.",
			"A dagályt és az apályt a Hold és a Nap vonzása okozza.",
			"Az Adrián a különbség délen kb. 20-30 cm, északon kb. 30-50 cm.",
		],
		source: "original",
	},
	{
		slug: "prognoza-i-upozorenja",
		area: "meteorologija",
		order: 9,
		title: "Időjárás-előrejelzés és figyelmeztetések",
		summary:
			"Ki készíti a tengeri előrejelzést, és hol hallgathatod meg a tengeren?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Az adriai tengeri előrejelzést a **Državni hidrometeorološki zavod (DHMZ), a horvát állami hidrometeorológiai szolgálat spliti tengeri meteorológiai központja** naponta többször készíti el. Ez az erős szélre és a viharokra is figyelmeztet.\n\nKihajózás előtt az előrejelzést a kikötőkapitányság hirdetőtábláján vagy a meteo.hr oldalon találod. A tengeren a parti rádióállomások (Rijeka, Split, Dubrovnik) VHF-csatornáin hallgathatod horvátul és angolul, naponta négyszer a közzétett időpontokban. A középső Adriára szóló felvétel a **67**-es VHF-csatornán folyamatosan ismétlődik horvát, angol, német és olasz nyelven (a régebbi kézikönyvek nagyjából tízperces időközt adnak meg).",
			},
			{
				type: "table",
				level: "B",
				caption: "A parti rádióállomások rendszeres adásai (UTC)",
				columns: ["Állomás", "VHF-csatornák", "Időpontok (UTC)"],
				rows: [
					[
						"Rijeka radio",
						"04, 19, 20, 23, 24, 81, 85",
						"05:30, 12:30, 19:30, 00:30",
					],
					[
						"Split radio",
						"07, 21, 23, 28, 81, 84",
						"05:45, 12:45, 19:45, 00:45",
					],
					["Dubrovnik radio", "04, 07, 28, 85", "06:20, 13:20, 20:20, 01:20"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Az időpontok **UTC** szerint vannak megadva. Nyáron a helyi idő UTC + 2 óra, télen UTC + 1 óra. A csatornák és az időpontok változhatnak.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Az előrejelzést a DHMZ spliti tengeri meteorológiai központja készíti.",
					"A tengeren a parti állomások VHF-adását hallgasd horvátul vagy angolul.",
					"Az időpontok UTC szerint vannak megadva.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-038",
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-039",
			},
		],
		cheatSheet: [
			"Tengeri előrejelzés: DHMZ, PMC Split.",
			"Kihajózás előtt: kikötőkapitányság vagy meteo.hr.",
			"A tengeren: Rijeka, Split és Dubrovnik rádiója VHF-en.",
			"Az időpontok UTC szerint vannak megadva.",
		],
		source: "original",
	},
];

export default translation;
