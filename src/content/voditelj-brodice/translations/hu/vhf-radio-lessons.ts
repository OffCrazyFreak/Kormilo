import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "dozvole-pozivni-znak-dnevnik",
		area: "vhf-radio",
		order: 1,
		title: "Engedélyek, hívójel és rádiónapló",
		summary:
			"Ki kezelheti a VHF-rádiót, milyen okmányokra van szükséged, és hogyan azonosítod a csónakodat rádión?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Kinek kötelező a VHF:** az üzleti vagy közcélú csónakokra jóváhagyott típusú VHF-rádió és tartalék akkumulátor kell. Magánhasználatú csónakon nem kötelező, de ha beszerelsz egyet, jóváhagyott típust válassz.\n\n**Ki kezelheti:** legalább **B** kategóriás csónakvezetői képesítés kell (a C kategória is megfelelő). Ezért a rádiótelefonálás külön vizsgatárgy.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **hajó rádióállomásának engedélyét** a **HAKOM** adja ki. Szerepel benne a hajó neve és jele, hívójele, a tulajdonos és az engedélyezett csatornák. Addig érvényes, amíg a hajót vagy az állomást nem törlik a nyilvántartásból. Az új tulajdonosnak új engedélyt kell kérnie.",
			},
			{
				type: "remember",
				level: "B",
				title: "A fedélzeten tartandó okmányok hajózás közben",
				items: [
					"A csónak lajstromokmánya.",
					"A csónakvezetői képesítést igazoló okmány.",
					"A hajó rádióállomásának engedélye, ha van VHF-rádiód.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Hogyan azonosítják magukat az állomások?",
				columns: ["Azonosító", "Formátum", "Példa"],
				rows: [
					[
						"A csónak hívójele",
						"9A és négy számjegy (9A Horvátország jele)",
						"9A2817",
					],
					[
						"A parti állomás hívójele",
						"9A és a város kezdőbetűje",
						"9AS Split radio, 9AR Rijeka radio, 9AD Dubrovnik radio",
					],
					[
						"MMSI (a DSC-hez)",
						"Kilenc számjegy, az első három az ország jele (Horvátországé a 238)",
						"238xxxxxx",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					'Horvátországban a **Plovput** három parti rádióállomást üzemeltet (horvát rövidítésük **ORP**): Split radio, Rijeka radio és Dubrovnik radio. A parti állomás a város nevével és a "radio" szóval azonosítja magát.',
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **rádiónaplóban** rögzíted a rádióállomás be- és kikapcsolását, működésének ellenőrzését, valamint az összes vett vagy leadott vészhelyzeti, sürgősségi és biztonsági jelzést. Első használat előtt a kikötőkapitányság hitelesíti. A hibás bejegyzést úgy húzd át, hogy olvasható maradjon, mert a napló bizonyítékként szolgál.",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-001",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-003",
			},
		],
		cheatSheet: [
			"A rádióállomás engedélyét a HAKOM adja ki, és a nyilvántartásból való törlésig érvényes.",
			"Legalább B kategóriás csónakvezetői képesítés kell a kezeléséhez.",
			"A csónak hívójele 9A és négy számjegy.",
			"Az MMSI kilencjegyű, Horvátországban 238-cal kezdődik.",
			"A rádiónaplót a kapitányság hitelesíti. A hibákat olvashatóan húzd át.",
		],
		source: "original",
	},
	{
		slug: "vhf-uredaj",
		area: "vhf-radio",
		order: 2,
		title: "A VHF-készülék és kezelőszervei",
		summary:
			"A rádió részei, a volume, squelch, dual watch és 1/25 W kezelőszervek, valamint az antenna elhelyezése.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A hajó VHF-rádióállomása négy részből áll:\n\n- **Adóvevő** (vesz és sugároz)\n- **Kézibeszélő** (hallgató, mikrofon és adásgomb)\n- **Antenna**\n- **Áramforrás** (egyenáram, általában 12 V-os akkumulátor)\n\nHa a hálózatról táplálod, egyenirányító kell hozzá, amely a váltakozó áramot egyenárammá alakítja.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Próbáld ki a készülék kezelőszerveit.",
				props: {
					mode: "controls",
				},
			},
			{
				type: "table",
				level: "B",
				caption: "Fő kezelőszervek",
				columns: ["Kezelőszerv", "Mire való?"],
				rows: [
					[
						"Volume",
						"Be- és kikapcsolja a készüléket, valamint szabályozza a hangerőt. Bekapcsolás után a készülék a 16-os csatornára áll.",
					],
					[
						"Squelch",
						"Kiszűri a háttérzajt. Csak addig tekerd, amíg eltűnik a zaj.",
					],
					[
						"Dual watch",
						"Egyszerre figyelheted vele a 16-os és egy másik csatornát.",
					],
					["16 (vörös gomb)", "Gyors átváltás a 16-os csatornára."],
					["1/25 W (L/H)", "Kis vagy nagy adóteljesítmény."],
					["Dimmer", "A kijelző háttérvilágításának erőssége."],
					[
						"A mikrofon adásgombja (PTT)",
						"Lenyomva beszélsz, és a Tx jelző világít. Felengedve a készülék vételre vált.",
					],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A legmagasabb állású zajzár elnyomja a gyenge, távoli jeleket, pedig vészhívások is lehetnek. Gyenge vételnél csökkentsd a zajzár szintjét.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Adóteljesítmény:** a hajó VHF-rádióállomásának legnagyobb megengedett adóteljesítménye **25 W**. A készüléket át kell tudni kapcsolni **1 W**-ra. A kézi készülékek rendszerint 1 és 5 W közöttiek. Közeli beszélgetésekhez (jachtkikötő, szomszédos hajó) használj kis teljesítményt. Nagyobb távolságra, illetve vészhelyzeti, sürgősségi és biztonsági hívásnál válassz nagy teljesítményt.\n\nA **hatótávolság** elsősorban az antenna magasságától függ. Csónak esetén jellemzően 20 és 30 NM közötti értéket adnak meg.",
			},
			{
				type: "remember",
				level: "B",
				title: "A rádióállomás és az antenna elhelyezése",
				items: [
					"A rádióállomás legyen kéznél a kormányállásból.",
					"A botantennát szereld minél magasabbra. Minden irányban ad és vesz.",
					"A rádióállomást földeld, különösen műanyag csónakon.",
					"A zavart okozó készülékektől távol szereld fel.",
					"A működés ellenőrzésére soha ne használd a 16-os csatornát.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-005",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-007",
			},
		],
		cheatSheet: [
			"Részek: adóvevő, kézibeszélő, antenna, egyenáramú áramforrás.",
			"A zajzárat csak addig emeld, amíg a zaj megszűnik. Soha ne állítsd a legmagasabb értékre.",
			"Dual watch: a 16-os és a munkacsatorna együttes figyelése.",
			"Adóteljesítmény 25 W vagy 1 W, kézi készüléknél 1 és 5 W között.",
			"Az antenna kerüljön minél magasabbra. Működést soha ne ellenőrizz a 16-os csatornán.",
		],
		source: "original",
	},
	{
		slug: "kanali-i-bdijenje",
		area: "vhf-radio",
		order: 3,
		title: "Csatornák és rádióügyelet",
		summary:
			"Mire való a 16-os csatorna, ki melyik csatornát figyeli, és mi az üzenetek elsőbbségi sorrendje?",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A tengeri VHF a **156 és 174 MHz** közötti sávban működik. Az ábrán az **1-től 26-ig** és a **60-tól 88-ig** terjedő csatornaszámokat láthatod. A **70-es** csatorna a digitális szelektív hívásra (DSC) van fenntartva, beszélni nem lehet rajta.\n\nA **16-os csatorna (156,8 MHz)** a **vészhelyzetek, a biztonsági közlemények és a hívások** nemzetközi csatornája. A parti állomások folyamatosan figyelik.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Szimplex és duplex:**\n\n- **Szimplex**: az adás és a vétel frekvenciája azonos. A két fél felváltva beszél. A hajók közötti rádiókapcsolat mindig szimplex.\n- **Duplex**: két frekvenciát használ, így úgy beszélgethetsz, mint telefonon. Parti állomással való kapcsolathoz használatos, például a Split radio 23-as csatornáján (157,150 / 161,750 MHz).\n\nAz ábrán az 1-5., 7., 18-26., 60-66. és 78-86. csatorna duplex jelölést kapott. A 6., 8-17., 67-69., 71-77., 87. és 88. csatornát szimplexként jelöli az ábra.\n\nAz ITU átcsoportosította a korábbi 27-es és 28-as duplex csatorna frekvenciáit. Az alsó frekvenciák az **1027-es és 1028-as** szimplex csatornák, amelyek a kikötői műveletekhez és a hajók mozgásához használt analóg beszédforgalmat szolgálják. A felső frekvenciák az **ASM 1 és ASM 2** csatornák az alkalmazásspecifikus digitális üzenetekhez.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-channels",
				caption:
					"Az 1-26. és a 60-88. csatorna. Koppints egy csatornára, hogy lásd, milyen típusú.",
			},
			{
				type: "table",
				level: "B",
				caption: "Ki melyik csatornát figyeli?",
				columns: ["Állomás", "Csatorna", "Mikor?"],
				rows: [
					["Parti rádióállomások", "16", "Folyamatosan"],
					["Kikötőkapitányság", "10", "Folyamatosan (24 órán át)"],
					["A kapitányság kirendeltsége", "10", "Munkaidőben"],
					[
						"Jachtkikötők és kis kikötők",
						"17",
						"Folyamatosan, legfeljebb 1 W teljesítménnyel",
					],
					[
						"Kikötői hatóságok (kikötői műveleti központ)",
						"09",
						"Folyamatosan",
					],
					["Révkalauzok", "12", "Ügyelet idején"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Az egyperces szabály:** a 16-os csatornán a hívás legfeljebb **egy percig** tarthat. Amint létrejön a kapcsolat, váltsatok munkacsatornára. Ha ismered a másik fél munkacsatornáját, hívd közvetlenül ott. A szabály megsértése tengeri szabálysértés. Bírságot von maga után, és bevonhatják a képesítési okmányodat.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Hajózás közben tartsd bekapcsolva a VHF-rádiót, és figyeld a 16-os csatornát (a Dual watch funkcióval még egy csatornát figyelhetsz). Kikötőben a VHF-rádiót csak kikötői műveletekhez, manőverezéshez, valamint vészhelyzeti, sürgősségi és biztonsági forgalomra használhatod.",
			},
			{
				type: "remember",
				level: "B",
				title: "Az üzenetek elsőbbségi sorrendje",
				items: [
					"1. MAYDAY: vészhelyzet.",
					"2. PAN PAN: sürgősség (a PAN PAN MEDICO az orvosi tanácskérés).",
					"3. SECURITE: hajózásbiztonság.",
					"4. Minden egyéb (rutinhívások).",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ahogy a Meteorológia témakör Időjárás-előrejelzés és figyelmeztetések leckéjében is szerepel, a parti rádióállomások (Rijeka radio, Split radio, Dubrovnik radio) a saját csatornáikon sugározzák az előrejelzést, az Adria középső részén pedig a **67-es** csatornán is. A csatornákat és az adásidőket (UTC-ben) a lecke táblázatában találod.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Az ábrán 55 csatornaszám szerepel. [Az ITU 18. melléklete (a CEPT szerinti alkalmazásban)](https://docdb.cept.org/download/4518#page=8) további jelöléseket is tartalmaz, például az 1027, 1028, ASM 1 és ASM 2 jelölést. A 70-es csatorna a DSC-é, a 75-ös és 76-os használatát pedig a 16-os csatorna védelmében korlátozzák. Régebbi kézikönyvekben és vizsgaanyagokban az 1-28. tartománnyal is találkozhatsz.\n\n[A Plovput adásrendje](https://www.plovput.hr/radijska-sluzba/emitiranje-msi-informacija) továbbra is **Ch 28** jelöléssel közli a Split Radio és a Dubrovnik Radio hajózási biztonsági tájékoztatóit (MSI). Indulás előtt ellenőrizd a körzeted aktuális adásrendjét.",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-010",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-012",
			},
		],
		cheatSheet: [
			"16-os csatorna (156,8 MHz): vészhelyzeti, biztonsági és hívócsatorna.",
			"Kapitányság: 10, jachtkikötők: 17, kikötői hatóságok: 09, révkalauzok: 12.",
			"A 16-os csatornán a hívás legfeljebb egy percig tart, utána munkacsatornára válts.",
			"A 70-es csatorna a DSC-re van fenntartva, beszédforgalom nincs rajta.",
			"Szimplex: egy frekvencia, felváltva beszéltek (hajók között). Duplex: két frekvencia, mint telefonáláskor (hajó és part között).",
			"Elsőbbség: MAYDAY, PAN PAN, SECURITE, majd a többi.",
		],
		source: "original",
	},
	{
		slug: "sricanje",
		area: "vhf-radio",
		order: 4,
		title: "Betűk és számok betűzése",
		summary:
			"Nemzetközi betűzési táblázat: a betűk és számok ITU szerinti írásmódja, a betűk kiejtésével.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ha rossz a vétel, vagy a szó nehezen érthető (például a csónak neve, egy sziget neve vagy a hívójel), **betűzd**: minden betű helyett mondd a hozzá tartozó szót. Így senki sem keveri össze a B-t a P-vel vagy az M-et az N-nel. A **nemzetközi ITU-táblázatot** használd. A vizsgán valószínűleg a nevedet vagy egy sziget nevét kell betűznöd.",
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption:
					"Érints meg egy betűt vagy számjegyet, és nézd meg a kiejtését.",
				props: {
					mode: "letters",
				},
			},
			{
				type: "table",
				level: "B",
				caption: "Betűk: hivatalos ITU-írásmód és kiejtés",
				columns: ["Betű", "ITU-írásmód", "Kiejtés"],
				rows: [
					["A", "Alfa", "Alfa"],
					["B", "Bravo", "Bravo"],
					["C", "Charlie", "csárli"],
					["D", "Delta", "Delta"],
					["E", "Echo", "ekó"],
					["F", "Foxtrot", "foksztrot"],
					["G", "Golf", "Golf"],
					["H", "Hotel", "Hotel"],
					["I", "India", "india"],
					["J", "Juliett", "dzsuliett"],
					["K", "Kilo", "Kilo"],
					["L", "Lima", "Lima"],
					["M", "Mike", "májk"],
					["N", "November", "November"],
					["O", "Oscar", "oszkár"],
					["P", "Papa", "Papa"],
					["Q", "Quebec", "kebek"],
					["R", "Romeo", "rómió"],
					["S", "Sierra", "szierra"],
					["T", "Tango", "Tango"],
					["U", "Uniform", "juniform"],
					["V", "Victor", "viktor"],
					["W", "Whiskey", "viszki"],
					["X", "X-ray", "ikszréj"],
					["Y", "Yankee", "jenki"],
					["Z", "Zulu", "Zulu"],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Számjegyek: hivatalos ITU-írásmód",
				columns: ["Számjegy", "ITU-írásmód"],
				rows: [
					["0", "Nadazero"],
					["1", "Unaone"],
					["2", "Bissotwo"],
					["3", "Terrathree"],
					["4", "Kartefour"],
					["5", "Pantafive"],
					["6", "Soxisix"],
					["7", "Setteseven"],
					["8", "Oktoeight"],
					["9", "Novenine"],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Példa: a Galeb nevű csónak, hívójele 9A2817",
				markdown:
					"**Galeb:** Golf, Alfa, Lima, Echo, Bravo.\n\n**9A2817:** Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.\n\nMinden számjegynél mondd ki a teljes kódszót úgy, ahogy a táblázatban szerepel. A vizsgakérdésekben gyakran csak a szó első része szerepel (nada, una, biso, tera, karte, panta, soksi, sete, okto, nove). Beszélj lassan és érthetően.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Mindig a nemzetközi táblázatból betűzz. Kitalált szavakat (Havana, Roma) ne használj.",
					"Vis szigete: Victor, India, Sierra.",
					"A táblázatban nincs Č, Ć, Đ, Š és Ž. Betűzd az alapbetűt (Š esetén mondd, hogy Sierra), és szükség esetén jelezd a mellékjelet. Ez a tanuláshoz használt megállapodás. Az ITU-táblázat 26 betűt tartalmaz.",
					"A számjegyek kódszavait lassan és érthetően mondd ki.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Gyakorlat: betűzd a szigetek nevét.",
				props: {
					mode: "drill",
					words: ["Vis", "Hvar", "Krk", "Mljet", "Lastovo"],
				},
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"A rádiózásban a betűk kódszavait a hivatalos ITU-táblázat szerint írjuk és tanuljuk (Charlie, Juliett, Quebec). A harmadik oszlop a hozzávetőleges kiejtést mutatja (csárli, dzsuliett, kebek). Mindkét írásmód ugyanazt a szót jelöli.",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-015",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-017",
			},
		],
		cheatSheet: [
			"Ha rossz a vétel vagy nehezen érthető a szó, betűzz.",
			"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
			"Számjegyek: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.",
			"Č, Ć, Đ, Š, Ž: betűzd az alapbetűt, és szükség esetén jelezd a mellékjelet.",
		],
		source: "original",
	},
	{
		slug: "mayday",
		area: "vhf-radio",
		order: 5,
		title: "MAYDAY: vészhívás",
		summary:
			"Mikor küldj MAYDAY-hívást? Milyen sorrendben mondd be a hívást és az üzenetet? Hogyan igazold vissza a vételt, és mi az a MAYDAY RELAY?",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Csak akkor adj le **MAYDAY**-hívást (ejtsd: méjdéj), ha **emberek vagy a hajó közvetlen, súlyos veszélyben vannak**. Például nem tudod eloltani a tüzet, betör a tengervíz, ütközés, sérüléssel járó megfeneklés vagy robbanás történt, el kell hagynod a hajót, vagy valaki a vízbe esett, és szem elől vesztetted vagy nem tudod kiemelni. Csak a hajó vezetője dönthet róla. A **16-os csatornán**, teljes adóteljesítménnyel (25 W) add le, minden állomásnak címezve.",
			},
			{
				type: "remember",
				level: "B",
				title: "Sorrend",
				items: [
					"MAYDAY, MAYDAY, MAYDAY.",
					"Itt (THIS IS), majd háromszor a csónak neve, utána a hívójel, és az MMSI, ha van.",
					"MAYDAY, majd egyszer a csónak neve és hívójele.",
					"Helyzet.",
					"A veszély jellege.",
					"Milyen segítségre van szükséged?",
					"A fedélzeten lévők száma és egyéb fontos információk.",
					"Vétel (OVER).",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Rakd helyes sorrendbe a MAYDAY-hívást.",
				props: {
					call: "mayday",
					mode: "order",
				},
			},
			{
				type: "example",
				level: "B",
				title: "Teljes MAYDAY-hívás",
				markdown:
					'*16-os csatorna, 25 W teljesítmény.*\n\n"MAYDAY, MAYDAY, MAYDAY.\n\nItt a Galeb, Galeb, Galeb csónak. Hívójelünk Novenine Alfa Bissotwo Oktoeight Unaone Setteseven.\n\nMAYDAY, Galeb csónak, hívójelünk 9A2817.\n\nHelyzetünk: északi szélesség 43 fok 20 perc, keleti hosszúság 016 fok 18 perc, Šolta szigetétől délre.\n\nTűz van a géptérben, nem tudjuk eloltani.\n\nSürgős segítséget kérünk, a csónak elhagyására készülünk.\n\nNégyen vagyunk a csónakon, mindenkin van mentőmellény.\n\nVétel."',
			},
			{
				type: "example",
				level: "B",
				title: "Ha MAYDAY-hívást veszel",
				markdown:
					'Jegyezd fel az adatokat, majd igazold vissza a vételt. A part közelében előbb várj egy keveset, hátha a parti állomás jelentkezik. Indulj segíteni, jelezd a bajban lévő járműnek, hogy elindultál és mikorra érsz oda, és értesítsd a kapitányságot közvetlenül vagy a parti állomáson keresztül. Csak akkor mentesülsz az indulás alól, ha azzal a saját járművedet és a rajta lévőket veszélyeztetnéd. Ezt bizonyítani is tudnod kell (rádiónaplóval, tanúkkal).\n\n**Visszaigazolás:**\n\n"MAYDAY, Galeb, Galeb, Galeb.\n\nItt a Luna, Luna, Luna csónak.\n\nVettük a MAYDAY-hívást (RECEIVED MAYDAY).\n\nKét mérföldre északra vagyunk a Galebtől, a Galeb felé indulunk, körülbelül 15 perc múlva érkezünk.\n\nVétel."',
			},
			{
				type: "example",
				level: "B",
				title: "MAYDAY RELAY",
				markdown:
					'A **MAYDAY RELAY** (méjdéj riléj) olyan állomás adása, amely látta vagy hallotta a vészjelzést, miközben a bajban lévő jármű nem tud jelentkezni. Például süllyedő járművet látsz, amelynek nincs rádiója vagy nem tud hívást küldeni. A hívást a 16-os csatornán add le a hozzávetőleges hely megadásával. Ha MAYDAY-hívást hallasz, amelyet nagyjából 5 percen belül senki sem igazol vissza, továbbítsd MAYDAY RELAY üzenettel.\n\n"MAYDAY RELAY, MAYDAY RELAY, MAYDAY RELAY.\n\nItt a Luna, Luna, Luna csónak. Hívójelünk 9A5306.\n\n14 óra 20 perckor MAYDAY-hívást hallottunk a Bura vitorlásról, amely a Ploča-foktól körülbelül két mérföldre nyugatra süllyed. A hívást senki sem igazolta vissza.\n\nA Luna a helyszínre tart.\n\nVétel."',
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Amíg a művelet tart, a 16-os csatornán tilos minden más hívás. A műveletet irányító állomás a **SEELONCE MAYDAY** (szilonsz méjdéj) szavakkal rendel el rádiócsendet, majd a **SEELONCE FEENEE** (szilonsz fini) szavakkal oldja fel. Ekkortól használható újra a 16-os csatorna szokásos hívásokra.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Telefonon is jelezheted a vészhelyzetet: hívd az **MRCC Rijeka központot a 195-ös számon**, vagy tárcsázd a **112-t**.",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-019",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-022",
			},
		],
		cheatSheet: [
			"MAYDAY csak akkor, ha emberek vagy a hajó közvetlen, súlyos veszélyben vannak.",
			"16-os csatorna, 25 W: 3-szor MAYDAY, itt, 3-szor a név, majd a hívójel.",
			"Az üzenet: név, helyzet, veszély, szükséges segítség, létszám, vétel.",
			"MAYDAY RELAY: más helyett továbbítod a vészhívást.",
			"SEELONCE MAYDAY: rádiócsend. SEELONCE FEENEE: a rádiócsend feloldása.",
			"Telefon: 195 (MRCC Rijeka) vagy 112.",
		],
		source: "original",
	},
	{
		slug: "pan-pan-i-securite",
		area: "vhf-radio",
		order: 6,
		title: "PAN PAN és SECURITE",
		summary:
			"Mikor küldj sürgősségi és biztonsági üzenetet, hogyan hangzanak, és hogyan kérj orvosi tanácsot?",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "A hívások három szintje",
				columns: ["Jelzés", "Jelentés", "Példák"],
				rows: [
					[
						"MAYDAY",
						"Vészhelyzet: közvetlen életveszély",
						"Terjedő tűz, vízbetörés, a hajó elhagyása",
					],
					[
						"PAN PAN",
						"Sürgősség: komoly gond közvetlen életveszély nélkül",
						"Motorhiba, a hajócsavar vagy a kormány elvesztése, kisebb tűz, súlyos sérülés vagy betegség",
					],
					[
						"SECURITE",
						"Biztonság: figyelmeztetés másoknak",
						"Úszó farönk, elszabadult csónak, kialudt fényjelzés, a vártnál hevesebb vihar",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **PAN PAN** (ejtsd: pan pan) jelzést a 16-os csatornán add le minden állomásnak vagy egy állomásnak címezve. A sorrend ugyanaz, mint a MAYDAY-hívásnál: háromszor a jelzés, itt, háromszor a név, majd a helyzet, a gond és a szükséges segítség. Ha valaki válaszol, váltsatok munkacsatornára az egyperces szabály szerint (lásd a Csatornák és rádióügyelet leckét).",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Állítsd össze a PAN PAN hívást.",
				props: {
					call: "pan-pan",
					mode: "order",
				},
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN: motorhiba",
				markdown:
					'*16-os csatorna.*\n\n"PAN PAN, PAN PAN, PAN PAN.\n\nMinden állomásnak, minden állomásnak, minden állomásnak (ALL STATIONS).\n\nItt a Galeb, Galeb, Galeb csónak, hívójelünk 9A2817.\n\nHelyzetünk: fél mérföldre keletre a Ploča-foktól.\n\nMeghibásodott a motor, nem tudjuk beindítani. Horgonyon állunk, nincs közvetlen veszély.\n\nVontatást kérünk Rogoznicáig.\n\nHárman vagyunk a csónakon.\n\nVétel."',
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN MEDICO: orvosi tanácskérés",
				markdown:
					'"PAN PAN, PAN PAN, PAN PAN.\n\nSplit radio, Split radio, Split radio.\n\nItt a Galeb, Galeb, Galeb csónak, hívójelünk 9A2817.\n\nMEDICO. Orvosi tanácsot kérünk.\n\n58 éves férfi, 20 perce erős mellkasi fájdalma van, és nehezen lélegzik. Eszméleténél van.\n\nHelyzetünk: Maslinica kikötője Šolta szigetén.\n\nVétel."',
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Állítsd össze a SECURITE hívást.",
				props: {
					call: "securite",
					mode: "order",
				},
			},
			{
				type: "example",
				level: "B",
				title: "SECURITE: úszó farönk",
				markdown:
					'A **SECURITE** (ejtsd: szekürite) jelzést a 16-os csatornán jelentsd be, és rögtön add meg, melyik munkacsatornán hangzik el a közlemény. Magát a közleményt azon a csatornán add le. Mondd el, mit észleltél, hol és mikor.\n\n*Bejelentés a 16-os csatornán:*\n\n"SECURITE, SECURITE, SECURITE.\n\nMinden állomásnak, minden állomásnak, minden állomásnak.\n\nItt a Galeb, Galeb, Galeb csónak.\n\nHajózási figyelmeztetés következik a 72-es csatornán.\n\nVége."\n\n*Közlemény a 72-es csatornán:*\n\n"SECURITE, SECURITE, SECURITE.\n\nMinden állomásnak, itt a Galeb csónak.\n\n10 óra 15 perckor körülbelül 5 méter hosszú úszó farönköt észleltünk a Spliti-csatorna közepén, az északi szélesség 43 fok 25 percénél és a keleti hosszúság 016 fok 20 percénél. Hajózási veszély.\n\nVége."',
			},
			{
				type: "visual",
				level: "B",
				visual: "pan-pan-scenarios",
				caption: "Melyik jelzést küldöd? Csoportosítsd a helyzeteket.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"PAN PAN: komoly gond, közvetlen életveszély nélkül.",
					"Orvosi tanácskérésnél a PAN PAN után mondd, hogy MEDICO.",
					"SECURITE: figyelmeztetés. Bejelentés a 16-os csatornán, közlemény a munkacsatornán.",
					"Mindig mondd meg, ki vagy, hol vagy és mi történik.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-025",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-027",
			},
		],
		cheatSheet: [
			"PAN PAN: motorhiba, a kormány vagy a hajócsavar elvesztése, súlyos sérülés.",
			"PAN PAN MEDICO: orvosi tanács. Írd le az érintettet és az állapotát.",
			"SECURITE: hajózási veszély. Bejelentés a 16-os csatornán, közlemény a munkacsatornán.",
			"A sorrend a MAYDAY-híváséhoz hasonló: 3-szor a jelzés, itt, 3-szor a név, helyzet, probléma.",
		],
		source: "original",
	},
	{
		slug: "rutinski-poziv",
		area: "vhf-radio",
		order: 7,
		title: "Rutinhívás",
		summary:
			"Így hívhatsz jachtkikötőt vagy másik csónakot, válthatsz munkacsatornára, és zárhatod le helyesen a beszélgetést.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Mielőtt megnyomod az adásgombot, **hallgasd meg**, szabad-e a csatorna. Beszélj lassan, érthetően és röviden. A **Vétel (OVER)** szóval átadod a szót a másik félnek, és várod a válaszát (a kapcsolat szimplex, lásd a Csatornák és rádióügyelet leckét). A beszélgetést csak a **Vége (OUT)** szóval zárd le.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Hívd a jachtkikötőt, és egyeztess kikötőhelyet.",
				props: {
					call: "routine",
				},
			},
			{
				type: "example",
				level: "B",
				title: "Jachtkikötő hívása (17-es csatorna, kis teljesítmény)",
				markdown:
					'**Galeb:** "Marina Kaštela, Marina Kaštela, itt a Galeb, Galeb csónak. Vétel."\n\n**Kikötő:** "Galeb, itt Marina Kaštela. Vétel."\n\n**Galeb:** "Körülbelül 20 perc múlva érkezünk. A csónak 8 méter hosszú, egy éjszakára kérünk kikötőhelyet. Vétel."\n\n**Kikötő:** "Galeb, vettük. Kikötőhely a B mólónál. A kikötői munkatárs a bejáratnál vár. Vétel."\n\n**Galeb:** "Vettük, B móló. Köszönjük, vége."',
			},
			{
				type: "example",
				level: "B",
				title: "Másik csónak hívása a 16-os csatornán",
				markdown:
					'*16-os csatorna, legfeljebb egy percig:*\n\n**Galeb:** "Luna, Luna, Luna, itt Galeb, Galeb. Vétel."\n\n**Luna:** "Galeb, itt Luna. Válts a 72-es csatornára. Vétel."\n\n**Galeb:** "72-es csatorna. Vétel."\n\n*Mindkét csónak átvált a 72-es csatornára, és ott folytatják a beszélgetést.*\n\n**Galeb:** "Luna, itt Galeb a 72-es csatornán. Vétel."',
			},
			{
				type: "remember",
				level: "B",
				items: [
					'Mondd a hívott állomás nevét legfeljebb háromszor, majd azt, hogy "itt", és a saját nevedet.',
					"A 16-os csatornán kezdeményezd a hívást, a beszélgetést munkacsatornán folytasd.",
					"Vétel (OVER): befejezted az adást, a másik fél beszélhet.",
					"Vége (OUT): a beszélgetés lezárult.",
					"Közeli állomáshoz használj kis teljesítményt (1 W).",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-029",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-030",
			},
		],
		cheatSheet: [
			"Először hallgass bele a csatornába, csak utána hívj.",
			"A hívás a 16-os csatornán legfeljebb egy percig tart. A beszélgetés a munkacsatornán folytatódik.",
			"A Vétel (OVER) átadja a szót, a Vége (OUT) lezárja a beszélgetést.",
			"Jachtkikötő: 17-es csatorna, kis teljesítmény.",
		],
		source: "original",
	},
	{
		slug: "dsc-i-gmdss",
		area: "vhf-radio",
		order: 8,
		title: "DSC és GMDSS",
		summary:
			"Digitális szelektív hívás a 70-es csatornán, a vörös DISTRESS gomb, GMDSS-körzetek és rádiójeladó bóják.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A **GMDSS** a globális tengeri vészjelző és biztonsági rendszer. 1999. 02. 01. óta működik teljes körűen. Összekapcsolja a műholdas és földi kommunikációt, hogy mindig legyen, aki veszi a vészhívást.",
			},
			{
				type: "table",
				level: "B",
				caption: "GMDSS-körzetek",
				columns: ["Körzet", "Lefedettség"],
				rows: [
					[
						"A1",
						"A DSC-csatornát (70-es csatorna) folyamatosan figyelő VHF-partiállomás hatótávolsága",
					],
					["A2", "MF-partiállomás hatótávolsága (az A1-en kívül)"],
					[
						"A3",
						"Az A1-en és A2-n kívüli terület, amelyet a hajón használt elismert műholdas szolgáltatás lefed (az Inmarsat körülbelül az északi 70° és a déli 70° között)",
					],
					[
						"A4",
						"Az A4 az A1, A2 és A3 körzeteken kívüli területeket foglalja magában (az északi és déli 70° feletti sarkvidéki területeket). Ha egy hajó a sarkvidéket lefedő elismert műholdas szolgáltatást használ (például Iridiumot), ott is az A3 körzetben van.",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A horvát tenger az **A1** körzetbe tartozik, ezért elegendő a VHF. A **DSC** (digitális szelektív hívás) rövid digitális üzenetet küld a **70-es csatornán**. Minden DSC-állomásnak saját **MMSI-száma** van (lásd az Engedélyek, hívójel és rádiónapló leckét). A DSC-hívások típusai:\n\n- **Distress**: vészhelyzet\n- **Urgency**: sürgősség\n- **Safety**: biztonság\n- **Routine**: rutinhívás\n- **Ship's business**: hajóüzemeltetési ügyek",
			},
			{
				type: "example",
				level: "B",
				title: "DSC-vészhívás",
				markdown:
					"1. Emeld fel a vörös **DISTRESS** gomb fedelét.\n2. Ha van rá időd, válaszd ki a veszély típusát (tűz, vízbetörés stb.).\n3. Tartsd lenyomva a gombot néhány másodpercig, ameddig a készüléked megköveteli.\n4. A készülék elküldi az MMSI-számodat és a helyzetedet (ha csatlakozik hozzá GPS).\n5. Rögtön ezután a **16-os csatornán** hangban add le a MAYDAY-hívást.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ha tévedésből küldtél DSC-vészjelzést, a készülék kikapcsolása nem elég. Állítsd le a riasztást a készüléken, majd azonnal add meg a 16-os csatornán minden állomásnak a nevedet, a hívójeledet és az MMSI-számodat, és közöld, hogy visszavonod a téves riasztást. Így a mentők nem indulnak útnak fölöslegesen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"DSC-hívás érkezésekor a készülék hangjelzést ad. Nézd meg a kijelzőn, milyen hívás érkezett. Vészjelzésnél figyeld a 16-os csatornát. Rutinhívást DSC-vel igazolj vissza, és válts a hívásban javasolt csatornára. A part menti vizeken a parti állomások reagálnak elsőként a DSC-vészjelzésre.",
			},
			{
				type: "table",
				level: "B",
				caption: "A megtalálást segítő eszközök",
				columns: ["Eszköz", "Mire való?"],
				rows: [
					[
						"EPIRB",
						"Úszó rádiójeladó bója, amely műholdon át (406 MHz-en) jelzi a vészhelyzetet és a pozíciót",
					],
					[
						"SART",
						"Radarválaszadó, amely a mentők radarján hozzád vezető pontsort jelenít meg",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Horvátország az A1 GMDSS-körzetbe tartozik (VHF-lefedettség).",
					"A DSC a 70-es csatornán működik. A DSC-vészjelzés után hangban mondd be a MAYDAY-hívást a 16-oson.",
					"Horvátországban a tengeri kutatást és mentést az MRCC Rijeka irányítja (195-ös telefonszám).",
					"A téves riasztást azonnal vond vissza a 16-os csatornán.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-031",
			},
			{
				type: "check",
				level: "B",
				questionId: "vhf-radio-033",
			},
		],
		cheatSheet: [
			"A GMDSS 1999. 02. 01. óta működik teljes körűen. Horvátország az A1 körzetbe tartozik.",
			"DSC a 70-es csatornán: Distress, Urgency, Safety, Routine, Ship's business.",
			"A DISTRESS gomb után hangban add le a MAYDAY-hívást a 16-os csatornán.",
			"Az EPIRB műholdon át jelez, a SART a radaron látszik.",
		],
		source: "original",
	},
];

export default translation;
