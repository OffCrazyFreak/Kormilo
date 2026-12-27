import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "dozvole-pozivni-znak-dnevnik",
		area: "vhf-radio",
		order: 1,
		title: "Dovoljenja, klicni znak in radijski dnevnik",
		summary:
			"Kdo sme upravljati postajo VHF, katere listine potrebuješ in kako čoln predstaviš po radiu.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Kdo mora imeti VHF:** čolni za gospodarske in javne namene morajo imeti postajo VHF odobrenega tipa in rezervno baterijo zanjo. Čoln za osebno uporabo je ne potrebuje, če pa jo vgradiš, mora biti odobrenega tipa.\n\n**Kdo jo sme upravljati:** voditelj čolna z najmanj kategorijo **B** (ali C). Radiotelefonija je zato samostojen predmet na tvojem izpitu.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Dovoljenje za radijsko postajo na plovilu** izda **HAKOM**. V njem so ime in oznaka plovila, klicni znak, lastnik in dovoljeni kanali. Dovoljenje velja do izbrisa plovila ali postaje. Novi lastnik mora pridobiti novo dovoljenje.",
			},
			{
				type: "remember",
				level: "B",
				title: "Listine na čolnu med plovbo",
				items: [
					"Vpisni list čolna.",
					"Potrdilo o usposobljenosti za voditelja čolna.",
					"Dovoljenje za radijsko postajo na plovilu, če imaš VHF.",
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Kako se postaje predstavijo",
				columns: ["Oznaka", "Oblika", "Primer"],
				rows: [
					[
						"Klicni znak čolna",
						"9A in štiri števke (9A pomeni Hrvaško)",
						"9A2817",
					],
					[
						"Klicni znak obalne postaje",
						"9A in začetnica mesta",
						"9AS Split radio, 9AR Rijeka radio, 9AD Dubrovnik radio",
					],
					[
						"MMSI (za DSC)",
						"Devet števk, prve tri označujejo državo (238 za Hrvaško)",
						"238xxxxxx",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					'Hrvaška ima tri obalne radijske postaje (kratica **ORP**), ki jih upravlja **Plovput**: Split radio, Rijeka radio in Dubrovnik radio. Obalna postaja se predstavi z imenom mesta in besedo "radio".',
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Radijski dnevnik** je knjiga, v katero vpisuješ vklop in izklop postaje, preverjanja delovanja ter vse signale v sili, o nujnosti in varnosti, ki jih slišiš ali oddaš. Pred prvo uporabo ga overi pristaniška kapitanija. Napačen vpis prečrtaj tako, da ostane čitljiv, saj dnevnik velja kot dokaz.",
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
			"Dovoljenje za radijsko postajo izda HAKOM in velja do izbrisa.",
			"Postajo sme upravljati voditelj čolna z najmanj kategorijo B.",
			"Klicni znak čolna: 9A in štiri števke.",
			"MMSI ima devet števk, hrvaški se začne z 238.",
			"Radijski dnevnik overi kapitanija. Napačen vpis prečrtaj tako, da ostane čitljiv.",
		],
		source: "original",
	},
	{
		slug: "vhf-uredaj",
		area: "vhf-radio",
		order: 2,
		title: "Naprava VHF in njene tipke",
		summary:
			"Deli postaje, uporaba nastavitev Volume, Squelch, Dual watch in 1/25 W ter namestitev antene.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Ladijska postaja VHF ima štiri dele:\n\n- **oddajnik in sprejemnik** (sprejema in oddaja)\n- **mikrotelefon** (slušalka, mikrofon in tipka za govor)\n- **anteno**\n- **vir napajanja** (enosmerni tok, običajno 12 V akumulator)\n\nZa napajanje iz električnega omrežja potrebuješ usmernik, ki izmenični tok pretvori v enosmernega.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Preizkusi tipke na plošči naprave.",
				props: {
					mode: "controls",
				},
			},
			{
				type: "table",
				level: "B",
				caption: "Glavni upravljalni elementi",
				columns: ["Upravljalni element", "Namen"],
				rows: [
					[
						"Volume",
						"Vklopi ali izklopi napravo in nastavlja glasnost. Po vklopu je naprava na kanalu 16.",
					],
					["Squelch", "Duši šum. Obrni ga samo toliko, da šum izgine."],
					["Dual watch", "Hkrati poslušaš kanal 16 in še en kanal."],
					["16 (rdeča tipka)", "Hiter preklop na kanal 16."],
					["1/25 W (L/H)", "Majhna ali velika oddajna moč."],
					["Dimmer", "Svetlost zaslona."],
					[
						"Tipka na mikrofonu (PTT)",
						"Ko jo držiš, govoriš in sveti Tx. Ko jo spustiš, poslušaš.",
					],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Pri najvišji nastavitvi squelch odreže šibke, oddaljene signale, tudi morebitne klice v sili. Če je sprejem slab, znižaj nastavitev squelch.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Moč:** največja dovoljena oddajna moč ladijske postaje VHF je **25 W**, naprava pa mora omogočati preklop na **1 W**. Ročne postaje imajo navadno od 1 do 5 W. Majhno moč uporabi za pogovor z bližnjo postajo (marino, sosednjim plovilom), veliko pa za večje razdalje in za sporočila v sili, o nujnosti in varnosti.\n\n**Doseg** je odvisen predvsem od višine antene. Za čoln se običajno navaja od 20 do 30 NM.",
			},
			{
				type: "remember",
				level: "B",
				title: "Kam namestiti postajo in anteno",
				items: [
					"Postaja naj bo na dosegu roke z mesta krmarjenja.",
					"Paličasto anteno, ki oddaja in sprejema v vseh smereh, namesti čim višje.",
					"Postajo ozemlji, zlasti na čolnu iz plastike.",
					"Naj bo stran od naprav, ki povzročajo motnje.",
					"Delovanja nikoli ne preverjaj na kanalu 16.",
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
			"Deli: oddajnik in sprejemnik, mikrotelefon, antena in enosmerno napajanje.",
			"Squelch nastavi le toliko, da šum izgine, nikoli do konca.",
			"Dual watch: kanal 16 in delovni kanal hkrati.",
			"Moč 25 W ali 1 W, pri ročnih postajah od 1 do 5 W.",
			"Anteno namesti čim višje. Delovanja nikoli ne preverjaj na kanalu 16.",
		],
		source: "original",
	},
	{
		slug: "kanali-i-bdijenje",
		area: "vhf-radio",
		order: 3,
		title: "Kanali in poslušanje v pripravljenosti",
		summary:
			"Zakaj je kanal 16 poseben, kdo posluša kateri kanal in kakšen je prednostni vrstni red sporočil.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pomorski VHF deluje v območju od **156 do 174 MHz**. Prikaz zajema kanale **od 1 do 26** in **od 60 do 88**. Kanal **70** je namenjen digitalnemu selektivnemu klicanju (DSC) in ne govoru.\n\n**Kanal 16 (156,8 MHz)** je mednarodni kanal za **klice v sili, varnostna sporočila in klicanje**. Obalne postaje ga poslušajo neprekinjeno.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Simpleks in dupleks:**\n\n- **Simpleks:** oddajanje in sprejemanje na isti frekvenci. Sogovornika govorita izmenično. Zveza med plovili je vedno simpleksna.\n- **Dupleks:** dve frekvenci, zato se lahko pogovarjaš kot po telefonu. Uporablja se za zvezo z obalno postajo, na primer s Split radio na kanalu 23 (157,150 / 161,750 MHz).\n\nNa prikazu so kot dupleksni označeni kanali od 1 do 5, kanal 7 ter kanali od 18 do 26, od 60 do 66 in od 78 do 86. Kot simpleksni so označeni kanal 6, kanali od 8 do 17, od 67 do 69 in od 71 do 77 ter kanala 87 in 88.\n\nITU je frekvence nekdanjih dupleksnih kanalov 27 in 28 prerazporedila. Spodnji frekvenci sta zdaj **1027 in 1028**, simpleksna kanala za analogni govor pri pristaniških postopkih in premikih plovil. Zgornji frekvenci sta **ASM 1 in ASM 2** za namenska digitalna sporočila.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-channels",
				caption:
					"Kanali od 1 do 26 in od 60 do 88. Dotakni se kanala, da vidiš njegovo vrsto.",
			},
			{
				type: "table",
				level: "B",
				caption: "Kdo posluša kateri kanal",
				columns: ["Postaja", "Kanal", "Kdaj"],
				rows: [
					["Obalne radijske postaje", "16", "Neprekinjeno"],
					["Pristaniška kapitanija", "10", "Neprekinjeno (24 h)"],
					["Izpostava kapitanije", "10", "Med delovnim časom"],
					["Marine in manjša pristanišča", "17", "Neprekinjeno, moč do 1 W"],
					[
						"Pristaniške uprave (pristaniški operativni center)",
						"09",
						"Neprekinjeno",
					],
					["Pomorski piloti", "12", "Med dežurstvom"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Pravilo ene minute:** klicanje na kanalu 16 sme trajati največ **eno minuto**. Takoj ko vzpostaviš zvezo, preklopi na delovni kanal. Če poznaš delovni kanal druge postaje, jo pokliči neposredno na njem. Kršitev je pomorski prekršek, za katerega sledi globa. Lahko ti tudi odvzamejo potrdilo.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Med plovbo pusti VHF vklopljen in poslušaj kanal 16. Z možnostjo Dual watch lahko spremljaš še drug kanal. V pristanišču smeš VHF uporabljati samo za pristaniške operacije, manevriranje ter sporočila v sili, o nujnosti in varnosti.",
			},
			{
				type: "remember",
				level: "B",
				title: "Prednostni vrstni red sporočil",
				items: [
					"1. MAYDAY: stiska.",
					"2. PAN PAN: nujnost (tudi PAN PAN MEDICO, zdravniški nasvet).",
					"3. SECURITE: varnost plovbe.",
					"4. Vse drugo (redni pogovori).",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Tako kot v poglavju Meteorologija, v lekciji Vremenska napoved in opozorila: obalne postaje (Rijeka radio, Split radio, Dubrovnik radio) oddajajo napoved na svojih kanalih, za srednji Jadran pa tudi na kanalu **67**. Kanale in ure oddaj (v UTC) najdeš v preglednici v tisti lekciji.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Na prikazu je 55 številk kanalov. [Dodatek 18 ITU (izvajanje po CEPT)](https://docdb.cept.org/download/4518#page=8) vključuje še druge oznake, kot so 1027, 1028, ASM 1 in ASM 2. Kanal 70 je namenjen DSC, za kanala 75 in 76 pa veljajo omejitve zaradi zaščite kanala 16. V starejših priročnikih in izpitnem gradivu lahko najdeš razpon od 1 do 28.\n\n[Plovputov urnik](https://www.plovput.hr/radijska-sluzba/emitiranje-msi-informacija) za pomorske varnostne informacije (MSI) postaj Split Radio in Dubrovnik Radio še vedno navaja **Ch 28**. Pred odhodom preveri veljavni urnik za svoje območje.",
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
			"Kanal 16 (156,8 MHz): stiska, varnost, klicanje.",
			"Kapitanija 10, marine 17, pristaniške uprave 09, pomorski piloti 12.",
			"Klic na kanalu 16 sme trajati največ eno minuto, nato preklopi na delovni kanal.",
			"Kanal 70 je namenjen DSC, ne govoru.",
			"Simpleks: ena frekvenca, izmeničen govor (med plovili). Dupleks: dve frekvenci, pogovor kot po telefonu (med plovilom in obalo).",
			"Prednost: MAYDAY, PAN PAN, SECURITE, preostalo.",
		],
		source: "original",
	},
	{
		slug: "sricanje",
		area: "vhf-radio",
		order: 4,
		title: "Črkovanje črk in številk",
		summary:
			"Mednarodna preglednica za črkovanje: črke in številke po zapisu ITU, z izgovorom črk.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pri slabi zvezi ali težko razumljivi besedi (imenu čolna, otoka ali klicnem znaku) besedo **črkuješ**. Vsako črko nadomestiš z dogovorjeno besedo, da sogovornik ne zamenja B in P ali M in N. Uporablja se **mednarodna preglednica ITU**. Na izpitu pogosto zahtevajo, da črkuješ svoje ime ali ime otoka.",
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Dotakni se črke ali števke in poglej, kako se izgovori.",
				props: {
					mode: "letters",
				},
			},
			{
				type: "table",
				level: "B",
				caption: "Črke: uradni zapis (ITU) in izgovor",
				columns: ["Črka", "Zapis ITU", "Izgovor"],
				rows: [
					["A", "Alfa", "Alfa"],
					["B", "Bravo", "Bravo"],
					["C", "Charlie", "Čarli"],
					["D", "Delta", "Delta"],
					["E", "Echo", "Eko"],
					["F", "Foxtrot", "Fokstrot"],
					["G", "Golf", "Golf"],
					["H", "Hotel", "Hotel"],
					["I", "India", "Indija"],
					["J", "Juliett", "Džulijet"],
					["K", "Kilo", "Kilo"],
					["L", "Lima", "Lima"],
					["M", "Mike", "Majk"],
					["N", "November", "November"],
					["O", "Oscar", "Oskar"],
					["P", "Papa", "Papa"],
					["Q", "Quebec", "Kebek"],
					["R", "Romeo", "Romio"],
					["S", "Sierra", "Siera"],
					["T", "Tango", "Tango"],
					["U", "Uniform", "Juniform"],
					["V", "Victor", "Viktor"],
					["W", "Whiskey", "Viski"],
					["X", "X-ray", "Iksrej"],
					["Y", "Yankee", "Jenki"],
					["Z", "Zulu", "Zulu"],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Številke: uradni zapis (ITU)",
				columns: ["Števka", "Zapis ITU"],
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
				title: "Primer: čoln Galeb, klicni znak 9A2817",
				markdown:
					"**Galeb:** Golf, Alfa, Lima, Echo, Bravo.\n\n**9A2817:** Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.\n\nVsako števko izgovori s celotno kodno besedo iz preglednice. V izpitnih vprašanjih je pogosto zapisan samo prvi del besede (nada, una, biso, tera, karte, panta, soksi, sete, okto, nove). Govori počasi in razločno.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Vedno črkuj po mednarodni preglednici. Ne uporabljaj izmišljenih besed (Havana, Roma).",
					"Otok Vis: Victor, India, Sierra.",
					"Preglednica ne pozna črk Č, Ć, Đ, Š in Ž. Črkuj osnovno črko (za Š rečeš Sierra) in po potrebi povej, da ima diakritično znamenje. Tako se dogovorimo za učenje. Preglednica ITU ima samo 26 črk.",
					"Števke izgovori s kodnimi besedami, počasi in razločno.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "phonetic-alphabet",
				caption: "Vaja: črkuj imena otokov.",
				props: {
					mode: "drill",
					words: ["Vis", "Hvar", "Krk", "Mljet", "Lastovo"],
				},
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Črke se po radiu zapisujejo in učijo po uradni preglednici ITU (Charlie, Juliett, Quebec). Tretji stolpec kaže približen izgovor (Čarli, Džulijet, Kebek). Ista beseda je zapisana na dva načina.",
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
			"Črkuj, kadar je zveza slaba ali je beseda težko razumljiva.",
			"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
			"Številke: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine.",
			"Č, Ć, Đ, Š, Ž: črkuj osnovno črko in po potrebi povej, da ima diakritično znamenje.",
		],
		source: "original",
	},
	{
		slug: "mayday",
		area: "vhf-radio",
		order: 5,
		title: "MAYDAY: klic v sili",
		summary:
			"Kdaj oddaš MAYDAY, kakšen je vrstni red klica in sporočila, kako potrdiš sprejem in kaj je MAYDAY RELAY.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**MAYDAY** (izgovor: mejdej) oddaj samo, kadar so **ljudje ali plovilo v neposredni življenjski nevarnosti**: požar, ki ga ne moreš pogasiti, vdor morske vode, trčenje, nasedanje s poškodbo, eksplozija, zapustitev plovila, oseba v morju, ki je ne vidiš več ali je ne moreš izvleči. O klicu odloči izključno voditelj čolna. Oddaš ga na **kanalu 16**, s polno močjo (25 W), vsem postajam.",
			},
			{
				type: "remember",
				level: "B",
				title: "Vrstni red",
				items: [
					"MAYDAY, MAYDAY, MAYDAY.",
					"Tukaj (THIS IS) in trikrat ime čolna, nato klicni znak (in MMSI, če ga imaš).",
					"MAYDAY, enkrat ime čolna in klicni znak.",
					"Položaj.",
					"Vrsta nevarnosti.",
					"Kakšno pomoč potrebuješ.",
					"Število oseb in drugi pomembni podatki.",
					"Sprejem (OVER).",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Sestavi klic MAYDAY v pravilnem vrstnem redu.",
				props: {
					call: "mayday",
					mode: "order",
				},
			},
			{
				type: "example",
				level: "B",
				title: "Celoten klic MAYDAY",
				markdown:
					'*Kanal 16, moč 25 W.*\n\n"MAYDAY, MAYDAY, MAYDAY.\n\nTukaj čoln Galeb, Galeb, Galeb, klicni znak Novenine Alfa Bissotwo Oktoeight Unaone Setteseven.\n\nMAYDAY, čoln Galeb, klicni znak 9A2817.\n\nPoložaj: 43 stopinj in 20 minut severno, 016 stopinj in 18 minut vzhodno, južno od otoka Šolta.\n\nPožar v motornem prostoru, ne moremo ga pogasiti.\n\nPotrebujemo takojšnjo pomoč, pripravljamo se na zapustitev čolna.\n\nNa čolnu so štiri osebe, vsi imamo rešilne jopiče.\n\nSprejem."',
			},
			{
				type: "example",
				level: "B",
				title: "Če prejmeš MAYDAY",
				markdown:
					'Zapiši podatke in potrdi sprejem. Blizu obale najprej na kratko počakaj, da se oglasi obalna postaja. Odpluj na pomoč, plovilu v stiski sporoči, da prihajaš, in povej predvideni čas prihoda. Kapitanijo obvesti neposredno ali prek obalne postaje. Na pomoč ti ni treba odpluti le, če bi bilo zaradi tega ogroženo tvoje plovilo z ljudmi na njem. To moraš znati dokazati (z radijskim dnevnikom ali pričami).\n\n**Potrditev sprejema:**\n\n"MAYDAY, Galeb, Galeb, Galeb.\n\nTukaj čoln Luna, Luna, Luna.\n\nSprejet MAYDAY (RECEIVED MAYDAY).\n\nSmo dve milji severno od Galeba in plujemo proti njemu. Prispemo čez približno 15 minut.\n\nSprejem."',
			},
			{
				type: "example",
				level: "B",
				title: "MAYDAY RELAY",
				markdown:
					'**MAYDAY RELAY** (mejdej rilej) odda postaja, ki je videla ali slišala signal v sili, plovilo v stiski pa se samo ne more oglasiti. Na primer, vidiš plovilo, ki se potaplja in nima radia ali ne more oddati klica. Pokliči na kanalu 16 in sporoči približni položaj. Če slišiš MAYDAY in ga približno 5 minut nihče ne potrdi, ga posreduj s sporočilom MAYDAY RELAY.\n\n"MAYDAY RELAY, MAYDAY RELAY, MAYDAY RELAY.\n\nTukaj čoln Luna, Luna, Luna, klicni znak 9A5306.\n\nOb 14. uri in 20 minut smo slišali MAYDAY z jadrnice Bura, ki se potaplja okoli dve milji zahodno od rta Ploča. Klica ni potrdil nihče.\n\nLuna pluje proti temu kraju.\n\nSprejem."',
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Med reševanjem so na kanalu 16 prepovedani vsi drugi klici. Postaja, ki vodi reševanje, odredi radijski molk z besedami **SEELONCE MAYDAY** (silonse mejdej) in ga na koncu prekliče s **SEELONCE FEENEE** (silonse fini). Šele nato je kanal 16 spet na voljo za redne klice.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Stisko lahko sporočiš tudi po telefonu: **MRCC Rijeka na 195** ali na **112**.",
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
			"MAYDAY oddaj samo, kadar so ljudje ali plovilo v neposredni življenjski nevarnosti.",
			"Kanal 16, 25 W: 3x MAYDAY, tukaj, 3x ime, klicni znak.",
			"Sporočilo: ime, položaj, nevarnost, potrebna pomoč, število oseb, sprejem.",
			"MAYDAY RELAY: sporočiš stisko namesto drugega plovila.",
			"SEELONCE MAYDAY: radijski molk. SEELONCE FEENEE: konec molka.",
			"Telefon: MRCC Rijeka 195 ali 112.",
		],
		source: "original",
	},
	{
		slug: "pan-pan-i-securite",
		area: "vhf-radio",
		order: 6,
		title: "PAN PAN in SECURITE",
		summary:
			"Sporočila o nujnosti in varnosti: kdaj in kako jih oddaš ter kako zaprosiš za zdravniški nasvet.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Tri stopnje klicev",
				columns: ["Signal", "Pomen", "Primeri"],
				rows: [
					[
						"MAYDAY",
						"Stiska: neposredna življenjska nevarnost",
						"Požar, ki se širi, vdor morja, zapustitev plovila",
					],
					[
						"PAN PAN",
						"Nujnost: resna težava brez neposredne življenjske nevarnosti",
						"Okvara motorja, izguba propelerja ali krmila, manjši požar, huda poškodba ali bolezen",
					],
					[
						"SECURITE",
						"Varnost: opozorilo drugim",
						"Plavajoče deblo, čoln brez priveza, ugasla luč, neurje, močnejše od napovedanega",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**PAN PAN** (izgovor: pan pan) oddaj na kanalu 16, vsem postajam ali samo eni. Vrstni red je kot pri klicu MAYDAY: trikrat signal, tukaj, trikrat ime, položaj, težava in potrebna pomoč. Ko se kdo oglasi, preklopita na delovni kanal, tako kot pri pravilu ene minute (lekcija Kanali in poslušanje v pripravljenosti).",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Sestavi klic PAN PAN.",
				props: {
					call: "pan-pan",
					mode: "order",
				},
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN: okvara motorja",
				markdown:
					'*Kanal 16.*\n\n"PAN PAN, PAN PAN, PAN PAN.\n\nVsem postajam, vsem postajam, vsem postajam (ALL STATIONS).\n\nTukaj čoln Galeb, Galeb, Galeb, klicni znak 9A2817.\n\nPoložaj: pol milje vzhodno od rta Ploča.\n\nOkvara motorja, ne moremo ga zagnati. Zasidrani smo, neposredne nevarnosti ni.\n\nPotrebujemo vleko do Rogoznice.\n\nNa čolnu so tri osebe.\n\nSprejem."',
			},
			{
				type: "example",
				level: "B",
				title: "PAN PAN MEDICO: zdravniški nasvet",
				markdown:
					'"PAN PAN, PAN PAN, PAN PAN.\n\nSplit radio, Split radio, Split radio.\n\nTukaj čoln Galeb, Galeb, Galeb, klicni znak 9A2817.\n\nMEDICO. Potrebujemo zdravniški nasvet.\n\nMoški, 58 let, huda bolečina v prsih in oteženo dihanje zadnjih 20 minut. Je pri zavesti.\n\nPoložaj: pristanišče Maslinica na otoku Šolta.\n\nSprejem."',
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Sestavi klic SECURITE.",
				props: {
					call: "securite",
					mode: "order",
				},
			},
			{
				type: "example",
				level: "B",
				title: "SECURITE: plavajoče deblo",
				markdown:
					'**SECURITE** (izgovor: sekurite) napovej na kanalu 16 in takoj povej, na katerem delovnem kanalu sledi obvestilo. Na tem kanalu sporoči, kaj se je zgodilo, kje in kdaj.\n\n*Kanal 16, napoved:*\n\n"SECURITE, SECURITE, SECURITE.\n\nVsem postajam, vsem postajam, vsem postajam.\n\nTukaj čoln Galeb, Galeb, Galeb.\n\nNavigacijsko opozorilo sledi na kanalu 72.\n\nKonec."\n\n*Kanal 72, obvestilo:*\n\n"SECURITE, SECURITE, SECURITE.\n\nVsem postajam, tukaj čoln Galeb.\n\nOb 10. uri in 15 minut smo na sredini Splitskega kanala opazili plavajoče deblo, dolgo okoli 5 metrov. Položaj: 43 stopinj in 25 minut severno, 016 stopinj in 20 minut vzhodno. Nevarnost za plovbo.\n\nKonec."',
			},
			{
				type: "visual",
				level: "B",
				visual: "pan-pan-scenarios",
				caption: "Kateri signal oddaš? Razvrsti situacije.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"PAN PAN: resna težava, ljudje niso v neposredni nevarnosti.",
					"MEDICO dodaj k PAN PAN, ko potrebuješ zdravniški nasvet.",
					"SECURITE: opozorilo, napoved na kanalu 16, obvestilo na delovnem kanalu.",
					"Vedno povej, kdo si, kje si in kaj se dogaja.",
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
			"PAN PAN: okvara motorja, izguba krmila ali propelerja, huda poškodba.",
			"PAN PAN MEDICO: zdravniški nasvet, opiši osebo in njeno stanje.",
			"SECURITE: nevarnost za plovbo, napoved na kanalu 16, obvestilo na delovnem kanalu.",
			"Vrstni red kot pri MAYDAY: 3x signal, tukaj, 3x ime, položaj, težava.",
		],
		source: "original",
	},
	{
		slug: "rutinski-poziv",
		area: "vhf-radio",
		order: 7,
		title: "Redni klic",
		summary:
			"Kako pokličeš marino ali drug čoln, preklopiš na delovni kanal in pravilno končaš pogovor.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Preden pritisneš tipko, **poslušaj**, ali je kanal prost. Govori počasi, razločno in kratko. Z besedo **Sprejem (OVER)** predaš besedo sogovorniku in počakaš na odgovor (zveza je simpleksna, glej lekcijo Kanali in poslušanje v pripravljenosti). Pogovor končaj z besedo **Konec (OUT)**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "vhf-radio-call",
				caption: "Pokliči marino in se dogovori za privez.",
				props: {
					call: "routine",
				},
			},
			{
				type: "example",
				level: "B",
				title: "Klic marini (kanal 17, majhna moč)",
				markdown:
					'**Galeb:** "Marina Kaštela, Marina Kaštela, tukaj čoln Galeb, Galeb. Sprejem."\n\n**Marina:** "Galeb, tukaj Marina Kaštela. Sprejem."\n\n**Galeb:** "Prispemo čez približno 20 minut. Čoln je dolg 8 metrov, potrebujemo privez za eno noč. Sprejem."\n\n**Marina:** "Galeb, sprejeto. Privez na pomolu B, mornar čaka pri vhodu. Sprejem."\n\n**Galeb:** "Sprejeto, pomol B. Hvala, konec."',
			},
			{
				type: "example",
				level: "B",
				title: "Klic drugemu čolnu na kanalu 16",
				markdown:
					'*Kanal 16, največ eno minuto:*\n\n**Galeb:** "Luna, Luna, Luna, tukaj Galeb, Galeb. Sprejem."\n\n**Luna:** "Galeb, tukaj Luna. Preklopi na kanal 72. Sprejem."\n\n**Galeb:** "Kanal 72. Sprejem."\n\n*Oba čolna preklopita na kanal 72 in se pogovarjata na njem.*\n\n**Galeb:** "Luna, tukaj Galeb na kanalu 72. Sprejem."',
			},
			{
				type: "remember",
				level: "B",
				items: [
					'Največ trikrat ime klicane postaje, nato "tukaj" in svoje ime.',
					"Na kanalu 16 samo pokličeš, pogovor pa nadaljuješ na delovnem kanalu.",
					"Sprejem (OVER): tvoja oddaja je končana, zdaj govori sogovornik.",
					"Konec (OUT): pogovor je končan.",
					"Za bližnje postaje uporabi majhno moč (1 W).",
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
			"Najprej poslušaj, nato pokliči.",
			"Klic na kanalu 16 traja največ eno minuto, pogovor poteka na delovnem kanalu.",
			"Sprejem (OVER) preda besedo sogovorniku, Konec (OUT) konča pogovor.",
			"Marina: kanal 17, majhna moč.",
		],
		source: "original",
	},
	{
		slug: "dsc-i-gmdss",
		area: "vhf-radio",
		order: 8,
		title: "DSC in GMDSS",
		summary:
			"Digitalno selektivno klicanje na kanalu 70, rdeča tipka DISTRESS, območja GMDSS in radijske boje.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**GMDSS** je svetovni pomorski sistem za stisko in varnost. V polni uporabi je od 1. 2. 1999. Povezuje satelitske in zemeljske zveze, tako da je klic v sili vedno mogoče sprejeti.",
			},
			{
				type: "table",
				level: "B",
				caption: "Območja GMDSS",
				columns: ["Območje", "Pokritost"],
				rows: [
					[
						"A1",
						"Doseg obalne postaje VHF, ki neprekinjeno spremlja DSC (kanal 70)",
					],
					["A2", "Doseg obalne postaje MF (zunaj A1)"],
					[
						"A3",
						"Zunaj A1 in A2, v dosegu priznane satelitske storitve, ki jo uporablja plovilo (Inmarsat približno od 70° severno do 70° južno)",
					],
					[
						"A4",
						"A4 obsega vse zunaj A1, A2 in A3 (polarna območja nad 70° severno in južno). Če ima plovilo priznano satelitsko storitev, ki pokriva polarno območje (npr. Iridium), je tam v območju A3.",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Hrvaško morje je v območju **A1**, zato zadostuje VHF. **DSC** (digitalno selektivno klicanje) pošlje kratko digitalno sporočilo na **kanalu 70**. Vsaka postaja DSC ima svojo številko **MMSI** (glej lekcijo Dovoljenja, klicni znak in radijski dnevnik). Vrste klicev DSC:\n\n- **Distress**: stiska\n- **Urgency**: nujnost\n- **Safety**: varnost\n- **Routine**: redni klic\n- **Ship's business**: ladijske zadeve",
			},
			{
				type: "example",
				level: "B",
				title: "Klic DSC v sili",
				markdown:
					"1. Dvigni pokrov rdeče tipke **DISTRESS**.\n2. Če imaš čas, izberi vrsto nevarnosti (požar, vdor morja ...).\n3. Tipko drži nekaj sekund, kot zahteva tvoja naprava.\n4. Naprava pošlje tvoj MMSI in položaj (če je priključen GPS).\n5. Takoj zatem na **kanalu 16** z glasom oddaj klic MAYDAY.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Če pomotoma oddaš klic DSC v sili, naprave ne izklopi. Na napravi prekliči alarm in na kanalu 16 takoj sporoči vsem postajam svoje ime, klicni znak in MMSI ter povej, da preklicuješ lažni alarm. Tako reševalci ne odplujejo zaman.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Ob sprejemu klica DSC se oglasi alarm. Na zaslonu poglej, za kaj gre. Ob klicu v sili poslušaj kanal 16. Redni klic potrdi prek DSC in preklopi na predlagani kanal. V obalnem morju se na klic DSC v sili prve odzovejo obalne postaje.",
			},
			{
				type: "table",
				level: "B",
				caption: "Naprave za iskanje",
				columns: ["Naprava", "Kaj dela"],
				rows: [
					[
						"EPIRB",
						"Plavajoča radijska boja, ki prek satelita (406 MHz) sporoča stisko in položaj",
					],
					[
						"SART",
						"Radarski odzivnik: na radarju reševalca prikaže niz točk, ki vodi do tebe",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Hrvaško morje je v območju GMDSS A1 (doseg VHF).",
					"DSC deluje na kanalu 70, klicu DSC v sili pa sledi glasovni MAYDAY na kanalu 16.",
					"MRCC Rijeka vodi iskanje in reševanje na morju na Hrvaškem (tel. 195).",
					"Lažni alarm takoj prekliči na kanalu 16.",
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
			"GMDSS je v uporabi od 1. 2. 1999. Hrvaško morje spada v območje A1.",
			"Kanal 70 (DSC): Distress, Urgency, Safety, Routine, Ship's business.",
			"Tipka DISTRESS, nato glasovni klic MAYDAY na kanalu 16.",
			"EPIRB sporoča prek satelita, SART je viden na radarju.",
		],
		source: "original",
	},
];

export default translation;
