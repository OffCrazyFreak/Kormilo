import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "vjetrovi-jadrana",
		area: "meteorologija",
		order: 1,
		title: "Roža vetrov na Jadranu",
		summary: "Osem vetrov, njihova imena in smeri, iz katerih pihajo.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Na Jadranu ima vsaka glavna smer svoj veter z lastnim imenom. Veter vedno dobi ime po smeri, **iz katere prihaja**. Burja prihaja s severovzhoda in piha proti jugozahodu.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Dotakni se vetra na zemljevidu in poglej, od kod piha in kakšen je.",
				props: {
					mode: "explore",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Osem vetrov",
				columns: ["Smer", "Veter", "Druga imena"],
				rows: [
					["N (sever)", "tramontana", ""],
					["NE (severovzhod)", "burja", ""],
					["E (vzhod)", "levanat", "levant"],
					["SE (jugovzhod)", "jugo", "šilok, široko"],
					["S (jug)", "oštro", ""],
					["SW (jugozahod)", "lebič", "garbin"],
					["W (zahod)", "ponente", "pulenat"],
					["NW (severozahod)", "maestral", ""],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Veter dobi ime po smeri, iz katere piha.",
					"Burja NE, jugo SE, maestral NW.",
					"Lebič SW, oštro S, tramontana N.",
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
			"Veter dobi ime po smeri, iz katere prihaja.",
			"N tramontana, NE burja, E levanat, SE jugo.",
			"S oštro, SW lebič, W ponente, NW maestral.",
		],
		source: "original",
	},
	{
		slug: "bura-i-jugo",
		area: "meteorologija",
		order: 2,
		title: "Burja in jugo",
		summary:
			"Dva najpomembnejša jadranska vetrova in kako ju pravočasno prepoznaš.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Burja** je hladen in suh veter s kopnega. Z gora se spušča proti morju v močnih sunkih (refulih) in dviga morski pršec. Lahko nastopi skoraj brez opozorila in hitro doseže orkansko moč. Velja za **najnevarnejši veter na Jadranu**.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Jugo** je topel in vlažen veter z morja. Piha enakomerno, krepi se postopoma ter prinaša oblake in dež. Ker piha vzdolž celotnega Jadrana, dviga velike in dolge valove, zlasti na odprtem morju in na jugu.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Primerjaj burjo in jugo: smer, znake in kam se lahko umakneš.",
				props: {
					compare: ["bura", "jugo"],
					show: "signs",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Kako ju prepoznaš",
				columns: ["", "Burja", "Jugo"],
				rows: [
					["Smer", "NE, s kopnega", "SE, z morja"],
					["Zrak", "hladen, suh, prozoren", "topel, vlažen, moten"],
					["Tlak", "raste", "pada"],
					[
						"Nebo",
						"bela kapa iz oblakov na obalnih gorah",
						"meglica na jugovzhodu, vse več oblakov",
					],
					["Morje", "nižja gladina (oseka)", "višja gladina (plima)"],
					["Kako nastopi", "nenadoma, v sunkih", "postopoma, enakomerno"],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Takoj ko opaziš znake burje, **odpluj v najbližje varno pristanišče ali zaliv**. Ob jugu imaš več časa, vendar valovi rastejo več ur, zato tudi takrat ne čakaj do zadnjega trenutka.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Burja je hladna in suha, nastopi nenadoma in piha v sunkih.",
					"Kapa iz oblakov nad gorami napoveduje burjo.",
					"Jugo je topel in vlažen, krepi se postopoma ter prinaša valove in dež.",
					"Padanje tlaka in meglica na jugovzhodu napovedujeta jugo.",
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
			"Burja je najnevarnejša: nenadna, sunkovita, hladna in suha.",
			"Znaki burje so kapa iz oblakov, suh zrak in naraščanje tlaka.",
			"Jugo je topel in vlažen, krepi se postopoma in dviga velike valove.",
			"Znaki juga so padanje tlaka, meglica na SE in večja vlažnost.",
			"Če opaziš znake burje, se takoj umakni v zavetje.",
		],
		source: "original",
	},
	{
		slug: "maestral-nevera-i-ostali",
		area: "meteorologija",
		order: 3,
		title: "Maestral, nevera in drugi vetrovi",
		summary:
			"Poletni dnevni veter, nenadne nevihte in vetrovi, ki jih redkeje omenjamo.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Maestral** je prijeten poletni veter s severozahoda. Podnevi se kopno segreje hitreje od morja, zato zrak teče z morja proti obali. Maestral navadno začne pihati pred poldnevom, najmočnejši je zgodaj popoldne in slabi proti sončnemu zahodu. V ozkih kanalih, denimo v Hvarskem in Pelješkem, zna biti precej močan.",
			},
			{
				type: "visual",
				level: "common",
				visual: "adriatic-winds",
				caption:
					"Prestavi uro in poglej, kako se maestral čez dan krepi in slabi.",
				props: {
					highlight: "maestral",
					show: "day-cycle",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Redni maestral je znak **ustaljenega lepega vremena**. Ponoči ga zamenja šibek **burin** s kopnega, ker se kopno ponoči ohlaja hitreje od morja.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"**Nevera** je kratka in močna poletna nevihta. Nastopi nenadoma, navadno z zahodne strani (od NW do SW), z grmenjem, nalivom in močnimi sunki vetra. Težko jo je natančno napovedati. Ko na zahodu zagledaš visoke temne oblake ali zaslišiš grmenje, se odpravi v najbližje pristanišče ali zaliv.",
			},
			{
				type: "table",
				level: "common",
				caption: "Drugi vetrovi",
				columns: ["Veter", "Kaj moraš vedeti"],
				rows: [
					["Tramontana (N)", "hladen veter s severa, podoben burji"],
					[
						"Levanat (E)",
						"vzhodnik, ki ima pogosto značilnosti burje, ob ciklonu lahko prinese dež, včasih pa je topel veter lepega vremena",
					],
					["Oštro (S)", "topel in vlažen veter z juga, podoben jugu"],
					[
						"Lebič (SW)",
						"piha z odprtega morja in razburka morje v pristaniščih in zalivih, odprtih proti jugozahodu",
					],
					[
						"Ponente (W)",
						"redek zahodni veter pri nas, ki nastopi hitro, traja kratek čas in je lahko nevaren",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Maestral piha poleti podnevi z morja in je znak lepega vremena.",
					"Burin je šibek nočni veter s kopnega.",
					"Nevera nastopi nenadoma z zahoda, je kratka in močna.",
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
			"Maestral NW: poleti podnevi, najmočnejši je zgodaj popoldne.",
			"Redni maestral pomeni ustaljeno vreme.",
			"Nevera je kratka in močna nevihta z zahoda. Takoj se umakni v zavetje.",
			"Lebič SW je nevaren za pristanišča, odprta proti jugozahodu.",
		],
		source: "original",
	},
	{
		slug: "elementi-vremena",
		area: "meteorologija",
		order: 4,
		title: "Vremenski elementi in merilne naprave",
		summary: "Temperatura, tlak, vlažnost, vidljivost in kako jih merimo.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Vreme** je trenutno stanje ozračja nad nekim krajem. Opišemo ga z vremenskimi elementi: temperaturo, tlakom, vlažnostjo, vidljivostjo, oblačnostjo, padavinami, vetrom in stanjem morja. Najpomembnejši so prvi trije, saj se z njihovimi spremembami spreminja tudi vse drugo.\n\nVremenski pojavi nastajajo v **troposferi**, najnižji plasti ozračja, debeli približno deset kilometrov.",
			},
			{
				type: "table",
				level: "B",
				caption: "Kaj merimo in s čim",
				columns: ["Element", "Merilna naprava", "Enota"],
				rows: [
					["Temperatura zraka", "termometer", "°C"],
					["Zračni tlak", "barometer (aneroid)", "hPa"],
					["Vlažnost", "higrometer", "% (relativna vlažnost)"],
					[
						"Hitrost vetra",
						"anemometer",
						"vozli, m/s ali stopnje po Beaufortu",
					],
					["Vidljivost", "ocena na oko", "km, v megli m"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Vidljivost pod 1 km je **megla**, od 1 do 10 km pa **meglica**.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Ko se zrak hladi in količina pare v njem ostaja enaka, **relativna vlažnost raste**. Zato ponoči nastajata rosa in megla.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Barometer meri tlak v hPa.",
					"Higrometer meri vlažnost v odstotkih.",
					"Pod 1 km megla, od 1 do 10 km meglica.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-026",
			},
		],
		cheatSheet: [
			"Najpomembnejši elementi so temperatura, tlak in vlažnost.",
			"Barometer tlak v hPa, higrometer vlažnost v %, termometer temperaturo v °C, anemometer veter.",
			"Megla pod 1 km, meglica od 1 do 10 km.",
		],
		source: "original",
	},
	{
		slug: "tlak-ciklone-anticiklone",
		area: "meteorologija",
		order: 5,
		title: "Tlak, cikloni in anticikloni",
		summary: "Zakaj piha veter in kaj barometer pove o vremenu.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Veter** je tok zraka iz območja višjega v območje nižjega tlaka. Razlike v tlaku nastanejo, ker se kopno hitro segreva in ohlaja, morje pa počasi. Brez razlike v tlaku ni vetra.",
			},
			{
				type: "visual",
				level: "B",
				visual: "pressure-systems",
				caption: "Tlak, veter in barometer.",
			},
			{
				type: "table",
				level: "B",
				caption: "Dva tlačna sistema",
				columns: ["", "Anticiklon", "Ciklon"],
				rows: [
					["Tlak", "visok", "nizek"],
					["Vreme", "večinoma lepo", "oblaki, dež, veter"],
					[
						"Kroženje (severna polobla)",
						"v smeri urnega kazalca",
						"v nasprotni smeri urnega kazalca",
					],
					["Barometer ob približevanju", "raste", "pada"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Zrak kroži zaradi vrtenja Zemlje (Coriolisova sila). Na plovilu je najkoristneje spremljati, **kako se tlak spreminja**. Odčitek barometra zapiši vsakih nekaj ur.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Nenaden padec tlaka v kratkem času napoveduje poslabšanje vremena in močan veter. Hitreje ko pada, bližje je poslabšanje in močnejši bo veter.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Veter piha iz območja visokega tlaka proti območju nizkega tlaka.",
					"Anticiklon prinaša lepo vreme, ciklon slabo.",
					"Ciklon se na severni polobli vrti v nasprotni smeri urnega kazalca.",
					"Nenaden padec tlaka napoveduje neurje.",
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
			"Veter piha od višjega proti nižjemu tlaku.",
			"Anticiklon: visok tlak, lepo vreme.",
			"Ciklon: nizek tlak, slabo vreme, kroži v nasprotni smeri urnega kazalca.",
			"Spremljaj spremembe tlaka. Nenaden padec pomeni neurje.",
		],
		source: "original",
	},
	{
		slug: "oblaci-magla-oborine",
		area: "meteorologija",
		order: 6,
		title: "Oblaki, megla in padavine",
		summary: "Vrste oblakov, nevihtni oblak in zakaj megla ovira plovbo.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Oblak** je vidna množica drobnih kapljic ali ledenih kristalčkov v zraku. Osnovne oblike so **cirus** (tanek, visok in podoben pramenom), **stratus** (siva plast čez nebo), **kumulus** (bele tvorbe, podobne vati) in **kumulonimbus** (visok nevihtni oblak).",
			},
			{
				type: "table",
				level: "B",
				caption: "Višina oblakov",
				columns: ["Raven", "Višina"],
				rows: [
					["Nizki", "do približno 2 km"],
					["Srednji", "približno 2 do 7 km"],
					["Visoki", "približno 5 do 13 km"],
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Kumulonimbus** raste visoko, pri dnu je temen in ima pogosto vrh v obliki nakovala. Prinaša grmenje, naliv, včasih točo in močne sunke vetra. To je oblak nevere.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Megla** je oblak tik ob gladini morja. Zmanjšuje vidljivost in otežuje plovbo. Tudi **padavine** (dež, pršenje, sneg, toča) zmanjšujejo vidljivost. Takrat prižgi luči, zmanjšaj hitrost in daj signale za meglo.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Kumulonimbus prinaša grmenje in nevero.",
					"Nizki oblaki do 2 km, srednji približno 2 do 7 km, visoki približno 5 do 13 km (meje se prekrivajo).",
					"V megli in padavinah prižgi luči, upočasni in daj signale.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-030",
			},
		],
		cheatSheet: [
			"Oblike: cirus, stratus, kumulus in kumulonimbus.",
			"Kumulonimbus prinaša grmenje in nevero.",
			"Nizki do 2 km, srednji približno 2 do 7 km, visoki približno 5 do 13 km.",
		],
		source: "original",
	},
	{
		slug: "beaufort-i-valovi",
		area: "meteorologija",
		order: 7,
		title: "Beaufortova lestvica in valovi",
		summary: "Kako izražamo jakost vetra in kako opisujemo valove.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Jakost vetra izražamo v **vozlih** ali stopnjah **Beaufortove lestvice** (boforih), od 0 do 12. Napovedi za Jadran pogosto uporabljajo Beaufortovo lestvico, zato moraš vedeti, kaj pomeni posamezna stopnja.",
			},
			{
				type: "visual",
				level: "B",
				visual: "beaufort-scale",
				caption: "Premikaj drsnik in opazuj, kako se spreminja morje.",
				props: {
					mode: "explore",
				},
			},
			{
				type: "table",
				level: "B",
				caption: "Beaufortova lestvica",
				columns: ["Bf", "Ime", "Vozli"],
				rows: [
					["0", "brezvetrje", "manj kot 1"],
					["1", "lahna sapica", "1 do 3"],
					["2", "vetrič", "4 do 6"],
					["3", "šibek veter", "7 do 10"],
					["4", "zmeren veter", "11 do 16"],
					["5", "zmerno močan veter", "17 do 21"],
					["6", "močan veter", "22 do 27"],
					["7", "zelo močan veter", "28 do 33"],
					["8", "viharni veter", "34 do 40"],
					["9", "močan viharni veter", "41 do 47"],
					["10", "orkanski veter", "48 do 55"],
					["11", "močan orkanski veter", "56 do 63"],
					["12", "orkan", "64 in več"],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Val opišeš s tremi merami: **višina** je navpična razdalja od doline do grebena, **dolžina** je vodoravna razdalja med dvema grebenoma, **perioda** pa čas med prehodoma dveh grebenov čez isto točko.\n\n**Živo morje** ustvarja veter, ki pravkar piha. **Mrtvo morje** so dolgi, zaobljeni valovi brez vetra, ki ostanejo po neurju ali ga napovedujejo od daleč.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Že pri približno 4 boforih se na morju pojavijo beli grebeni in majhen odprt čoln postane moker in nestabilen. Če še nimaš izkušenj, pred izplutjem preveri napoved in ob napovedanem močnem vetru ostani v pristanišču.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Lestvica ima stopnje od 0 do 12.",
					"Vsaka stopnja zajema razpon hitrosti.",
					"Živo morje nastane zaradi vetra, mrtvo morje valovi brez vetra.",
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
			"Beaufortova lestvica ima stopnje od 0 do 12. 6 Bf pomeni 22 do 27 vozlov.",
			"Val opišejo višina, dolžina in perioda.",
			"Živo morje ustvarja veter, mrtvo morje ostane, ko veter poneha.",
		],
		source: "original",
	},
	{
		slug: "struje-plima-oseka",
		area: "meteorologija",
		order: 8,
		title: "Morski tokovi, plima in oseka",
		summary: "Kako teče jadranski tok in zakaj je plima pri nas majhna.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"**Jadranski tok** je del sredozemskega toka. Vstopa skozi Otrantska vrata, teče ob vzhodni obali (Albanija, Črna gora, Hrvaška) proti severozahodu in se vrača ob italijanski obali. Kroži **v nasprotni smeri urnega kazalca**. Navadno je šibek, v kanalih in ožinah pa močnejši.",
			},
			{
				type: "visual",
				level: "B",
				visual: "adriatic-current",
				caption: "Sledi toku od vhoda do vzhodne in nato do italijanske obale.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Plima** je periodično dviganje gladine morja, **oseka** pa njeno spuščanje. Povzroča ju privlačnost Lune in Sonca, pri čemer ima Luna večji vpliv. Na Jadranu sta plima in oseka majhni in mešani: najpogosteje sta dve plimi in dve oseki na dan, včasih pa le po ena.\n\nRazlika v gladini je na jugu približno 20 do 30 cm, na severu pa 30 do 50 cm (največ približno en meter). Ponekod v oceanih preseže 10 metrov.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Na gladino morja vplivata tudi **tlak in veter**. Ob jugu in nizkem tlaku je gladina višja, ob burji in visokem tlaku pa nižja.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Tok vstopa ob hrvaški obali proti severozahodu in izstopa ob italijanski.",
					"Plima in oseka sta na Jadranu majhni.",
					"Jugo dviga gladino morja, burja jo spušča.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "meteorologija-037",
			},
		],
		cheatSheet: [
			"Jadranski tok kroži v nasprotni smeri urnega kazalca.",
			"Plima in oseka nastajata zaradi privlačnosti Lune in Sonca.",
			"Na Jadranu je razlika v gladini približno 20 do 30 cm na jugu in 30 do 50 cm na severu.",
		],
		source: "original",
	},
	{
		slug: "prognoza-i-upozorenja",
		area: "meteorologija",
		order: 9,
		title: "Vremenska napoved in opozorila",
		summary: "Kdo pripravlja pomorsko napoved in kje jo slišiš na morju.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Pomorsko vremensko napoved za Jadran pripravlja **Državni hidrometeorološki zavod (DHMZ), Pomorski meteorološki centar v Splitu**, večkrat na dan. Napoved vsebuje tudi opozorila pred močnim vetrom in neurji.\n\nPred izplutjem najdeš napoved na oglasni deski pristaniške kapitanije ali na spletu (meteo.hr). Na morju jo poslušaš prek obalnih radijskih postaj (Rijeka, Split, Dubrovnik) na njihovih kanalih VHF, štirikrat na dan ob objavljenih urah, v hrvaščini in angleščini. Za srednji Jadran se posneto vremensko poročilo neprekinjeno ponavlja še na kanalu VHF **67**, v hrvaščini, angleščini, nemščini in italijanščini (starejši priročniki navajajo ponavljanje približno vsakih deset minut).",
			},
			{
				type: "table",
				level: "B",
				caption: "Redne objave obalnih radijskih postaj (čas UTC)",
				columns: ["Postaja", "Kanali VHF", "Ure (UTC)"],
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
					"Čas je zapisan v **UTC**. Poleti je krajevni čas UTC plus 2 uri, pozimi pa UTC plus 1 ura. Kanali in ure se lahko spremenijo.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Napoved pripravlja DHMZ, Pomorski meteorološki centar Split.",
					"Na morju napoved predvajajo obalne radijske postaje na VHF, v hrvaščini in angleščini.",
					"Ure so v UTC.",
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
			"Pomorska napoved: DHMZ, PMC Split.",
			"Pred izplutjem: pristaniška kapitanija ali meteo.hr.",
			"Na morju: Rijeka, Split in Dubrovnik radio na VHF.",
			"Ure so v UTC.",
		],
		source: "original",
	},
];

export default translation;
