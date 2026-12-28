import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "oprema-brodice",
		area: "sigurnost-prva-pomoc",
		order: 1,
		title: "Obvezna oprema čolna",
		summary:
			"Kaj mora biti na čolnu za osebne namene in kako se seznam spreminja z oddaljenostjo od obale.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Opremo določa Pravilnik o brodicama, čamcima i jahtama. Koliko je potrebuješ, je odvisno od **namena** čolna in **območja plovbe**. Dlje od obale pluješ, daljši je seznam.\n\nOprema obsega opremo trupa (sidro, vrvi, privezne bitve), strojno opremo, opremo za gašenje požara, sredstva za reševanje, sredstva za signalizacijo in navigacijo ter opremo proti onesnaženju.",
			},
			{
				type: "table",
				level: "B",
				caption: "Izbor s seznama za čoln za osebne namene",
				columns: ["Oprema", "Kje je obvezna"],
				rows: [
					[
						"Sidro s sidrno vrvjo ali verigo, rezervna vrv ali veriga",
						"vsa območja",
					],
					[
						"Privezna bitev na premcu, pri dolžini nad 6 m tudi bitev na krmi",
						"vsa območja",
					],
					[
						"3 privezne vrvi (dolge kot čoln, vendar najmanj 5 m) in vlečna vrv (4 dolžine čolna)",
						"vsa območja",
					],
					[
						"Vodotesna svetilka, 2 škatlici vžigalic ali vžigalnik",
						"vsa območja",
					],
					["Vedro z zajemalko, posoda za odpadke", "vsa območja"],
					[
						"Navigacijske luči",
						"vsa območja, ponoči in pri zmanjšani vidljivosti",
					],
					["2 vesli", "IV, za čoln brez motorja"],
					["Rešilni jopič za vsako osebo", "IV do III"],
					["Komplet prve pomoči", "IIIc do III"],
					[
						"Radarski reflektor",
						"Čoln z največjo hitrostjo nad 20 vozlov potrebuje radarski reflektor na območjih od IIIc do I. Zaradi varnosti ga imej na čolnu na vsakem območju, kadar pluješ ponoči ali ob zmanjšani vidljivosti.",
					],
					[
						"Rezervno sidro, sredstvo za zvočno signalizacijo",
						"od IIIb naprej",
					],
					[
						"Krmiljenje v sili (jadrnica ali en vgrajen motor)",
						"od IIIa naprej",
					],
					["Rešilni obroč", "od III naprej"],
					[
						"GNSS, osvetljen kompas, daljnogled, posodobljene karte, pribor za delo na karti",
						"od III naprej",
					],
					[
						"Peljar za mala plovila, seznam luči in signalov v megli",
						"od III naprej",
					],
					[
						"Rešilni splav ali pomožni čoln",
						"II in I (čoln za gospodarske namene: III, II in I)",
					],
					[
						"Postaja VHF DSC (čoln, zgrajen pred 1. julijem 2006, ima lahko navadni VHF do vgradnje nove postaje)",
						"II in I",
					],
					["Jopič s piščalko in lučko", "II in I"],
					[
						"3 rakete s padalom, 3 ročne bakle, dimni signal (1 v II, 2 v I)",
						"II in I",
					],
					["Satelitska boja EPIRB", "samo I"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Čoln z vgrajenim motorjem mora imeti tudi **posodo za odpadno olje** in sredstvo za vpijanje olja.\n\nVsak čoln s prostorom pod palubo za bivanje potnikov ali posadke ali z zaprto kuhinjo pod palubo s plinsko napeljavo, pomivalnim koritom ali obojim potrebuje **sistem za zaznavanje ogljikovega monoksida (CO)**. Sistem namestiš v spalne kabine, kuhinje s plinsko napeljavo ali pomivalnim koritom in ločene zaprte sanitarne prostore, dostopne z glavne palube.\n\nNovi in obstoječi čolni s pogonsko napravo, vgrajeno pod palubo, morajo imeti na območjih I in II do 31. 12. 2026 vir električne energije v sili. Ta mora šest ur hkrati napajati predpisane vgrajene sisteme, na primer navigacijske luči in radijsko opremo.\n\n**Gasilnik:** čoln z bivalnim prostorom potrebuje prenosni gasilnik z najmanj 1 kg prahu, 3 kg CO2 ali 1,8 l pene. Odprt čoln z izvenkrmnim bencinskim motorjem, močnejšim od 25 kW, na krmnem zrcalu in s prenosnim rezervoarjem za gorivo na prostem potrebuje na vseh območjih gasilnik z najmanj 2 kg prahu, 5 kg CO2 ali 1,8 l pene.\n\n**Vodni skuter:** voditelj potrebuje varnostno zapestnico (vrvico okoli zapestja, povezano z izklopnim stikalom motorja). Vsi na skuterju nosijo **rešilni jopič in čelado**. Odprti čolni in gumenjaki, hitrejši od **20 vozlov**, prav tako potrebujejo varnostno zapestnico, voditelj pa jo mora imeti pripeto nase.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"To je izbor najpomembnejše opreme. Natančen seznam za tvoj čoln je odvisen od območja plovbe ter vrste čolna in motorja. Gasilnik obravnavamo v lekciji o požaru.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), dodatek 10, točke 4.1.12 in 4.1.23 do 4.1.28 ter preglednici 4.2-1 in 4.2-2, spremenjeni s 5. in 6. členom v NN 52/20.\n\nTočka 4.1.12(7) zahteva reflektor tudi za vse čolne, ki plujejo ponoči in v razmerah zmanjšane vidljivosti. Pri tem ne navede območja, v preglednicah 4.2-1 in 4.2-2 pa je polje za IV prazno. Zaradi varnosti ga imej na čolnu na vsakem območju, kadar pluješ ponoči ali ob zmanjšani vidljivosti.\n\nNazadnje preverjeno 21. 12. 2026. Pravila se lahko spremenijo.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Priporočena dodatna oprema** (dobra praksa, ni predpisana)\n\n- Rezervno sidro tudi v IV in IIIc, kjer ga predpis ne zahteva.\n- 2 vesli ali pomožni motor, tudi če že imaš motor.\n- Čaklja (mezomarinero).\n- Posoda z rezervnim gorivom.\n- Dovolj pitne vode.\n- Čelada in piščalka.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Rešilni jopič za vsako osebo na čolnu.",
					"Svetilka, sidro in vrvi so potrebni povsod.",
					"Dlje od obale potrebuješ več opreme: obroč in navigacijsko opremo od III naprej, rakete šele v II in I.",
					"Vodni skuter in hitri odprti čolni: varnostna zapestnica.",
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
			"Oprema je odvisna od namena in območja plovbe.",
			"Povsod: sidro, 3 privezne vrvi, vlečna vrv, svetilka, vžigalice, vedro, posoda za odpadke.",
			"Rezervno sidro in sredstvo za zvočno signalizacijo od IIIb naprej. Splav in VHF DSC v II in I (na čolnih, zgrajenih pred 1. julijem 2006, lahko ostane navadni VHF). EPIRB samo v I.",
			"Rešilni jopič za vsako osebo, komplet prve pomoči od IIIc naprej.",
			"Od III: obroč, GNSS, kompas, daljnogled, karte.",
			"Vodni skuter: varnostna zapestnica, jopič in čelada.",
		],
		source: "original",
	},
	{
		slug: "sredstva-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		order: 2,
		title: "Reševalna sredstva",
		summary:
			"Rešilni jopič, obroč in splav: katera sredstva so osebna, katera skupinska in kako jih uporabljaš.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "table",
				level: "B",
				caption: "Dve skupini sredstev",
				columns: ["Osebna", "Skupinska"],
				rows: [
					["rešilni jopič", "rešilni čoln"],
					["rešilni obroč ali pas", "rešilni splav (tog ali napihljiv)"],
					["rešilna obleka", "reševalni čoln"],
					[
						"sredstva za toplotno zaščito (proti ohlajanju)",
						"hitri reševalni čoln",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Rešilni jopič** mora biti odobrenega tipa in prave velikosti za osebo, tudi za otroke. Napihljivi jopič napolniš tako, da **potegneš ročico**, ki odpre jeklenko s plinom (CO2). Številni jopiči se napolnijo samodejno, ko pridejo v vodo. Če iz jopiča uhaja zrak, ga dopihni skozi cevko.\n\nV območjih II in I mora imeti jopič **piščalko in lučko**, ki se samodejno prižge. Enako velja za čolne, hitrejše od 20 vozlov, ki plujejo ponoči.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Rešilni obroč** vrzi tako, da pade blizu osebe v morju in je ne zadene. Če je na vrvi, drži prosti konec.\n\nO številu sredstev na čolnu odloči pristaniška kapitanija, za jahte pa Hrvaški register ladij.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Osebna sredstva: jopič, obroč, obleka, toplotna zaščita.",
					"Skupinska sredstva: rešilni čoln, splav, reševalni čoln.",
					"Napihljivi jopič: potegni ročico in ga po potrebi dopihni z usti.",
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
			"Osebna sredstva: jopič, obroč, obleka, toplotna zaščita.",
			"Skupinska sredstva: rešilni čoln in rešilni splav.",
			"Jopič odobrenega tipa in prave velikosti.",
			"II in I: jopič s piščalko in lučko.",
		],
		source: "original",
	},
	{
		slug: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		order: 3,
		title: "Signali v sili",
		summary:
			"Kako sporočiš, da si v stiski: radio, svetloba, dim, zvok in gibi rok.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Signal v sili oddaš, kadar so **človeška življenja resno ogrožena**: čoln se potaplja, gori, je nasedel ali je kdo padel v morje. Signale prepozna vsak na morju. Kdor jih vidi ali sliši, mora pomagati ali sporočilo posredovati naprej.",
			},
			{
				type: "table",
				level: "common",
				caption: "Mednarodni signali v sili",
				columns: ["Vrsta", "Signal"],
				rows: [
					["Radio", "MAYDAY trikrat izgovoriš na kanalu VHF 16"],
					["Vidni", "rdeča raketa s padalom, rdeča ročna bakla"],
					["Vidni", "oranžen dim iz posode z dimnim signalom"],
					["Vidni", "počasno dviganje in spuščanje iztegnjenih rok"],
					["Vidni", "ogenj na čolnu, ki oddaja gost dim"],
					["Svetloba ali zvok", "SOS: trije kratki, trije dolgi, trije kratki"],
					[
						"Zvok",
						"neprekinjen zvok iz poljubne naprave za zvočno signalizacijo",
					],
					["Zvok", "streli v razmiku približno ene minute"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Poslušaj SOS: trije kratki, trije dolgi, trije kratki.",
				props: {
					pattern: "sos",
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Za ogenj nikoli ne uporabi bencina, ker eksplodira. Signalov v sili ne oddajaj za šalo ali preizkus: lažni alarm sproži reševanje in se kaznuje.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Na čolnu s postajo VHF, ki podpira **DSC**, stisko sporočiš tudi z rdečo tipko **DISTRESS**, nato pa na kanalu 16 z glasom oddaš MAYDAY. Postopek je v lekciji DSC in GMDSS.",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Prekrižana vesla niso na mednarodnem seznamu (COLREG, dodatek IV), zato niso uradni signal v sili.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapomni si",
				items: [
					"MAYDAY trikrat na kanalu 16.",
					"Rdeča raketa ali bakla, oranžen dim.",
					"SOS: trije kratki, trije dolgi, trije kratki (... --- ...).",
					"Dviganje in spuščanje iztegnjenih rok, neprekinjen zvok.",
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
			"Radio: MAYDAY ×3 na kanalu 16 in tipka DSC DISTRESS.",
			"Vidni signali: rdeča raketa ali bakla, oranžen dim, dviganje in spuščanje rok.",
			"SOS s svetlobo ali zvokom: trije kratki, trije dolgi, trije kratki.",
			"Zvok: neprekinjen zvok sirene, streli v razmiku približno ene minute.",
			"Signalni ogenj: bencina nikoli ne uporabi.",
		],
		source: "original",
	},
	{
		slug: "sar-sluzba",
		area: "sigurnost-prva-pomoc",
		order: 4,
		title: "Iskanje in reševanje (SAR, MRCC)",
		summary: "Kdo na Hrvaškem vodi reševanje na morju in kako ga pokličeš.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**SAR** (Search and Rescue) je služba za iskanje in reševanje na morju. Na Hrvaškem je organizirana tako:\n\n- **MRCC Rijeka**, nacionalno središče, ki vodi in usklajuje vse akcije;\n- **podcentri**: osem pristaniških kapitanij (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik);\n- **obalne opazovalne enote**: izpostave kapitanij;\n- **reševalne enote**: pomorske, zračne in kopenske.",
			},
			{
				type: "remember",
				level: "B",
				title: "Kako pokličeš pomoč",
				items: [
					"Telefon MRCC Rijeka: 195",
					"Splošna številka za klic v sili: 112",
					"Kanal VHF 16 ali klic DSC na kanalu 70",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"MRCC usklajuje iskanje, na pomoč pokliče enote in bližnja plovila ter sodeluje s službami sosednjih držav.\n\nTvoja dolžnost je, da vsako nevarnost za plovbo (npr. plavajoči zabojnik) in vsako **onesnaženje morja** čim prej sporočiš z **natančnim položajem** in počakaš na navodila.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"MRCC Rijeka pokličeš na **195**, na voljo sta tudi 112 in kanal VHF 16.",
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
			"MRCC Rijeka vodi iskanje in reševanje na morju.",
			"Telefon 195, na voljo sta tudi 112 in kanal VHF 16.",
			"Podcentri: osem pristaniških kapitanij.",
			"Pri prijavi nevarnosti ali onesnaženja navedi natančen položaj.",
		],
		source: "original",
	},
	{
		slug: "pozar",
		area: "sigurnost-prva-pomoc",
		order: 5,
		title: "Požar na čolnu",
		summary:
			"S čim gasiš, kako pravilno uporabiš gasilnik in kdaj zapustiš čoln.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Gorivo, olje, plin in električne napeljave so na čolnu blizu skupaj, zato se požar hitro širi. Gasi **takoj**, ko opaziš požar, z vsemi sredstvi, ki jih imaš. Najprej uporabi **prenosni gasilnik**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Sredstva za gašenje** so lahko:\n\n- **namenska**: prenosni gasilniki ali vgrajeni sistemi s **prahom**, **peno** ali **CO2**. Za male čolne je navadno najprimernejši gasilnik na **prah**;\n- **priročna**: pesek, odeja ali mokra tkanina, s katero prekriješ plamen.\n\nNa gasilniku piše, za katere vrste požarov je primeren in do kdaj velja. Po izteku roka ga odnesi na servis.",
			},
			{
				type: "example",
				level: "B",
				title: "Kako gasiš",
				markdown:
					"1. Ugasni motor ter zapri dovod goriva in plina.\n2. Obrni čoln tako, da veter odnese plamen in dim stran od ljudi.\n3. Curek iz gasilnika usmeri **v vznožje plamenov**, ne v vrh.\n4. Če gori motorni prostor, pokrova ne odpiraj na stežaj, ker s tem dovajaš zrak. Gasi skozi odprtino za gašenje, če jo čoln ima.\n5. Če požara ne moreš pogasiti, si nadenite jopiče, oddaj signal v sili in po ukazu voditelja zapustite čoln.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fire-wind",
				caption:
					"Obrni čoln tako, da veter odnese dim stran od ljudi, in poglej, kam gre curek.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Gorečega goriva ali olja **ne gasi z vodo**. Voda ju raznese in požar se razširi. Z vodo ne gasi električne napeljave, dokler je pod napetostjo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Gasi takoj, najprej s prenosnim gasilnikom.",
					"Za majhen čoln je navadno najbolj primeren gasilnik na prah.",
					"Curek usmeri v vznožje plamenov.",
					"Goriva in električnih napeljav pod napetostjo ne gasi z vodo.",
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
			"Gasi takoj, s prenosnim gasilnikom.",
			"Gasilniki: prah, pena, CO2. Priročni sredstvi: pesek in odeja.",
			"Ugasni motor, zapri dovod goriva in obrni čoln tako, da veter odnese plamene stran od ljudi.",
			"Curek usmeri v vznožje plamenov. Goriva ne gasi z vodo.",
			"Po izteku roka odnesi gasilnik na servis.",
		],
		source: "original",
	},
	{
		slug: "prodor-nasukavanje-sudar",
		area: "sigurnost-prva-pomoc",
		order: 6,
		title: "Vdor vode, nasedanje in trčenje",
		summary:
			"Kaj storiš, ko vdira voda, ko nasedeš na dno in ko trčiš v drugo plovilo.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Vdor vode:** vodo odstranjuj z vsemi sredstvi (črpalka, vedro) in poskusi začasno zamašiti luknjo (z zamaškom, krpo ali blazino). Preveri, ali so odprti ventili in odprtine, skozi katere vdira voda.\n\nČe čolna ne moreš rešiti, ga umakni s plovne poti in ga poskusi **nasaditi na primerno dno**. Najprej poskrbi za ljudi.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Nasedanje:** ne poskušaj takoj zapeljati vzvratno s polnim plinom, saj lahko narediš več škode. Najprej ugotovi:\n\n- kakšno je dno (pesek, kamenje);\n- kako velika je škoda in kolikšen del trupa leži na dnu;\n- ali v čoln vdira voda.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Trčenje:** kraja ne smeš zapustiti, dokler ne ugotoviš, da so ljudje na drugem plovilu varni. Če je tvoj čoln manj poškodovan, pomagaj drugemu. Najprej reši **ljudi**, šele nato premoženje. Obvezno si **izmenjaj podatke**.\n\nZa reševanje ljudi **nagrada ne pripada**. Za reševanje premoženja pripada **pravična nagrada**, največ do vrednosti rešenega premoženja.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Zapustitev čolna** odredi voditelj, šele ko je bilo vse preizkušeno. Pred tem si vsi nadenejo rešilne jopiče, oddajo signal v sili in vzamejo predmete, ki plavajo in jih lahko ponesejo s seboj. Nezgodo ali nesrečo pozneje prijavi kapitaniji.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Vdor vode: odstrani vodo in zamaši odprtino.",
					"Nasedanje: najprej preveri dno, škodo in ali vdira voda.",
					"Trčenje: ostani, pomagaj in si izmenjaj podatke.",
					"Najprej reši ljudi, nato premoženje. Za reševanje ljudi nagrada ne pripada.",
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
			"Vdor vode: odstranjuj vodo in zamaši luknjo.",
			"Čoln se potaplja: umakni ga s plovne poti in ga nasadi na primerno dno.",
			"Nasedanje: preveri dno, škodo in ali vdira voda.",
			"Trčenje: ostani, pomagaj in si izmenjaj podatke.",
			"Reševanje ljudi je brez nagrade, za reševanje premoženja pa pripada pravična nagrada.",
		],
		source: "original",
	},
	{
		slug: "prezivljavanje-u-moru",
		area: "sigurnost-prva-pomoc",
		order: 7,
		title: "Preživetje v morju",
		summary: "Kako ohraniš toploto in moč, če se znajdeš v vodi.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Morje ohlaja telo veliko hitreje kot zrak enake temperature. V vodi je zato pomembno, da **ostaneš na površju** in **ohraniš toploto**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Kaj storiš:\n\n- **takoj si nadeni rešilni jopič** in ga napihni;\n- prve trenutke v mrzli vodi dihaj počasi in brez panike;\n- **ne slači oblačil**, saj tudi mokra zadržujejo toploto. Če lahko, si pokrij glavo;\n- **ne plavaj brez cilja**, saj s premikanjem porabljaš moč in ohlajaš telo;\n- oprimi se česar koli, kar plava. Če čoln plava, ostani ob njem, saj ga reševalci lažje opazijo;\n- skrči se, da zadržiš toploto: potegni kolena k prsim in prekrižaj roke na prsih;\n- če vas je več, se stisnite skupaj.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Podhladitev (hipotermija) nastaja postopoma. Najprej se pojavi drgetanje, nato zmedenost in zaspanost. Rešilni jopič in hiter klic na pomoč sta zato najpomembnejša.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Takoj si nadeni rešilni jopič.",
					"Ne sleci oblačil in si pokrij glavo.",
					"Čim manj se premikaj in se skrči. Če vas je več, se stisnite skupaj.",
					"Ostani ob čolnu, če plava.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "sigurnost-prva-pomoc-030",
			},
		],
		cheatSheet: [
			"Takoj si nadeni jopič.",
			"Ne slači oblačil in si pokrij glavo.",
			"Ne plavaj brez cilja in ohranjaj toploto.",
			"Potegni kolena k prsim. Če vas je več, se stisnite skupaj.",
			"Ostani ob čolnu, ki še plava.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-osnove",
		area: "sigurnost-prva-pomoc",
		order: 8,
		title: "Prva pomoč na čolnu: osnove",
		summary:
			"Od kod grozijo poškodbe na čolnu, kaj mora biti v kompletu in kdaj ti ni treba opravljati prve pomoči.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Če komisiji predložiš pisno dokazilo o opravljenem izpitu iz prve pomoči pri drugem organu, ti ga ni treba ponavljati. Pri uradu preveri, ali sprejme kopijo tvojega vozniškega dovoljenja (glej lekcijo Kako do dovoljenja).\n\nZnanje na čolnu vseeno potrebuješ, saj je pomoč daleč.",
			},
			{
				type: "table",
				level: "B",
				caption: "Viri poškodb na čolnu",
				columns: ["Vrsta", "Primeri"],
				rows: [
					["Toplotni", "vroč izpušni kolektor motorja, požar, sonce"],
					[
						"Mehanski",
						"padci na mokri palubi, udarci ob opremo, prsti, ujeti v vrv ali v propeler",
					],
					["Kemični", "kislina iz akumulatorja, zgorevalni plini, gorivo"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Komplet prve pomoči** mora biti na čolnu v območjih plovbe, navedenih v lekciji Obvezna oprema čolna. V I in II potrebuješ omarico prve pomoči. Hrani jo na suhem in na mestu, ki ga vsi poznajo. Preveri roke uporabe in dopolni, kar porabiš.\n\nV nujnem primeru pokliči **112**, na morju pa **MRCC na 195** ali po kanalu VHF 16. Za zdravniški nasvet po radiu uporabi klic PAN PAN MEDICO.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Za oprostitev potrebuješ pisno dokazilo.",
					"Poškodbe: toplotne, mehanske, kemične.",
					"Komplet prve pomoči naj bo suh in dostopen. Preveri roke uporabnosti.",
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
			"Pri uradu preveri, ali sprejme kopijo tvojega vozniškega dovoljenja.",
			"Viri poškodb: toplotni, mehanski, kemični.",
			"Komplet prve pomoči od območja IIIc naprej.",
			"Nujno: 112, na morju 195 in kanal VHF 16.",
		],
		source: "original",
	},
	{
		slug: "prva-pomoc-postupci",
		area: "sigurnost-prva-pomoc",
		order: 9,
		title: "Prva pomoč: oživljanje, podhladitev in vročina",
		summary:
			"Najpomembnejši postopki, ko oseba ne diha, se podhladi ali jo prizadene vročina.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Oseba se ne odziva.** Preveri, ali je kraj varen, glasno jo ogovori in jo rahlo stresi za ramena. Če se ne odziva, takoj pokliči **112** (na morju 195) ali za to prosi koga drugega. Nato ji zvrni glavo nazaj, dvigni brado in največ 10 sekund opazuj, poslušaj in čuti, ali normalno diha.\n\n- **Diha normalno:** namesti jo v **stabilni bočni položaj** in jo ves čas spremljaj.\n- **Ne diha normalno:** takoj začni **oživljanje**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "first-aid-flow",
				caption: "Dotakni se gumba Da ali Ne in opravi korake postopka.",
			},
			{
				type: "example",
				level: "B",
				title: "Oživljanje odrasle osebe",
				markdown:
					"1. Roke položi na sredino prsnega koša in iztegni komolce.\n2. Naredi **30 stisov** prsnega koša, hitro in odločno (približno 100 do 120 na minuto, globoko od 5 do 6 cm).\n3. Daj **2 vpiha** usta na usta.\n4. Ponavljaj v razmerju 30 : 2, dokler ne prispe pomoč ali oseba ne zadiha.\n\nPri utopitvi najprej daj **5 vpihov**, nato nadaljuj v razmerju 30 : 2. Če je v bližini avtomatski zunanji defibrilator (AED), ga vklopi in sledi glasovnim navodilom.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Podhladitev (hipotermija):** osebo previdno in brez sunkovitih gibov umakni z vetra in iz vode. Sleci ji mokra oblačila, zavij jo v odeje ali toplotno folijo in ji pokrij glavo. Če je pri zavesti in lahko požira, ji daj topel, sladek napitek.\n\n**Omrzline:** ogrevaj jih počasi. Kože ne drgni in je ne približuj močnemu ognju.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Vročina:** pri sončarici ali vročinskem udaru takoj pokliči 112 (na morju tudi 195). Osebo premakni v senco in jo do prihoda pomoči hladi z mokrimi brisačami ali morsko vodo na koži.\n\n**Opekline:** dolgo jih hladi z mlačno do hladno vodo, ne z ledom, in pokrij s čisto gazo. Če pride **kislina iz akumulatorja** na kožo ali v oko, spiraj z veliko vode.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Podhlajeni osebi ne daj alkohola in ji ne drgni rok ali nog. To je povzetek snovi, ki jo potrebuješ za izpit.",
			},
			{
				type: "remember",
				level: "B",
				title: "Zapomni si",
				items: [
					"Ne odziva se, a diha: stabilni bočni položaj.",
					"Ne diha: 112 in oživljanje, 30 stisov : 2 vpiha.",
					"Utopitev: najprej 5 vpihov.",
					"Podhladitev: suho in toplo, brez alkohola in drgnjenja.",
					"Vročina: senca, hlajenje, tekočina.",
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
			"Ne diha normalno: 112 in 30 stisov : 2 vpiha.",
			"Utopitev: najprej 5 vpihov.",
			"Diha, a je nezavestna: stabilni bočni položaj.",
			"Podhladitev: sleci mokra oblačila, osebo zavij in ji ne daj alkohola.",
			"Vročinski udar: takoj 112, senca, hlajenje.",
		],
		source: "original",
	},
];

export default translation;
