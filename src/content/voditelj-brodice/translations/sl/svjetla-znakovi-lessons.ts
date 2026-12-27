import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "vrste-i-sektori-svjetala",
		area: "svjetla-znakovi",
		order: 1,
		title: "Vrste luči in njihovi sektorji",
		summary: "Katere luči poznamo, kakšne barve so in v katero smer svetijo.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ponoči trupa drugega plovila ne vidiš, vidiš samo njegove luči. Iz njih moraš razbrati, **kakšno** je plovilo, **kam** pluje in **ali moraš ukrepati**.\n\nLuči prižigamo od sončnega zahoda do vzhoda. Uporabljamo jih tudi podnevi ob zmanjšani vidljivosti, na primer v megli ali močnem dežju.",
			},
			{
				type: "table",
				level: "common",
				caption: "Osnovne luči",
				columns: ["Luč", "Barva", "Lok", "Kam sveti"],
				rows: [
					["Jamborna", "bela", "225°", "naprej in vstran, malo za prečnico"],
					[
						"Desna bočna",
						"zelena",
						"112,5°",
						"od premca desno, malo za prečnico",
					],
					["Leva bočna", "rdeča", "112,5°", "od premca levo, malo za prečnico"],
					["Krmna", "bela", "135°", "nazaj"],
					["Za vleko", "rumena", "135°", "nazaj, nad krmno lučjo"],
					["Krožna", "bela, rdeča, zelena ali rumena", "360°", "na vse strani"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Pomikaj se okoli plovila in poglej, katere luči vidiš iz posamezne smeri.",
				props: {
					focus: "sectors",
					vessel: "power-12-50m",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Te luči skupaj pokrivajo cel krog, zato iz vsake smeri vidiš vsaj eno luč.\n\nMeja je 22,5° za prečnico (to je črta pravokotno na vzdolžnico plovila, naravnost ob boku). Za to mejo vidiš samo krmno luč.",
			},
			{
				type: "remember",
				level: "common",
				title: "Zapomni si",
				items: [
					"Desno je zelena, levo rdeča.",
					"Če vidiš obe bočni luči, plovilo pluje naravnost proti tebi.",
					"Če vidiš le belo krmno luč, plovilo gledaš od zadaj. Oddaljuje se ali pa ga dohitevaš.",
					"Rumena luč nad krmno pomeni, da plovilo nekaj vleče.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-006",
			},
			{
				type: "table",
				level: "B",
				caption: "Najmanjši domet luči v navtičnih miljah",
				columns: ["Dolžina plovila", "Jamborna", "Bočni", "Krmna", "Krožne"],
				rows: [
					["50 m in več", "6", "3", "3", "3"],
					[
						"Od 12 m do manj kot 50 m",
						"5 (3, če je plovilo krajše od 20 m)",
						"2",
						"2",
						"2",
					],
					["krajše od 12 m", "2", "1", "2", "2"],
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-007",
			},
		],
		cheatSheet: [
			"Bela jamborna 225°, bela krmna 135°, bočni po 112,5°.",
			"Desno zelena, levo rdeča.",
			"Luči gorijo od sončnega zahoda do vzhoda ter ob zmanjšani vidljivosti.",
			"Rumena luč za vleko je nad krmno lučjo.",
		],
		source: "original",
	},
	{
		slug: "svjetla-motornih-plovila",
		area: "svjetla-znakovi",
		order: 2,
		title: "Luči motornih plovil",
		summary: "Katere luči ima motorno plovilo glede na dolžino.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Motorno je vsako plovilo, ki ga poganja motor. Jadrnica na motor je tudi motorno plovilo, četudi ima dvignjena jadra (glej lekcijo Jadrnice in čolni na vesla).\n\nDaljše ko je plovilo, več luči ima.",
			},
			{
				type: "table",
				level: "common",
				caption: "Motorna plovila na poti",
				columns: ["Plovilo", "Luči"],
				rows: [
					[
						"Krajše od 7 m, z največjo hitrostjo do 7 vozlov",
						"bela krožna, po možnosti tudi bočni",
					],
					[
						"Krajše od 12 m",
						"bočni in bela krožna (ali jamborna, bočni in krmna)",
					],
					["Od 12 m do manj kot 50 m", "jamborna, bočni in krmna"],
					["50 m in več", "dve jamborni (zadnja višje), bočni in krmna"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Spremeni dolžino plovila in primerjaj luči od spredaj, z boka in od zadaj.",
				props: {
					focus: "power-driven",
					vessel: "power-over-50m",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Kaj vidiš iz posamezne smeri",
				markdown:
					"Od spredaj: jamborno, rdečo in zeleno.\n\nZ desnega boka: jamborno in zeleno.\n\nZ levega boka: jamborno in rdečo.\n\nOd zadaj: samo krmno.",
			},
			{
				type: "text",
				level: "A",
				markdown:
					"S kategorijo A lahko upravljaš čoln do 7 m in 15 kW. Če je motorni čoln dolg natanko 7 m ali njegova največja hitrost presega 7 vozlov, poleg bele krožne luči potrebuješ tudi bočni luči.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Bela jamborna luč označuje motorno plovilo.",
					"Motorno plovilo, krajše od 12 m, lahko ob bočnih lučeh namesto jamborne in krmne luči kaže eno belo krožno luč.",
					"Od 50 m sta jamborni luči dve. Ko sta v isti navpičnici, ladja pluje naravnost proti tebi.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-010",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Plovilo na zračni blazini (lebdilnik), ki pluje brez izpodrivanja vode (nad vodo), poleg luči motornega plovila prižge tudi **rumeno bliskajočo krožno luč**.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-015",
			},
		],
		cheatSheet: [
			"Pod 7 m, z največjo hitrostjo do 7 vozlov: bela krožna luč in bočni luči, če ju je mogoče pokazati.",
			"Pod 12 m sta bočni luči in bela krožna luč dovoljena možnost.",
			"Od 12 m do manj kot 50 m: jamborna, bočni, krmna. Dovoljena je še druga jamborna luč.",
			"Od 50 m: dve jamborni, zadnja višje.",
		],
		source: "original",
	},
	{
		slug: "svjetla-jedrilica-i-vesla",
		area: "svjetla-znakovi",
		order: 3,
		title: "Jadrnice in čolni na vesla",
		summary:
			"Luči jadrnic, tribarvna svetilka in kaj pomeni jadrnica na motor.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Jadrnica, ki pluje samo na jadra, **nima bele jamborne luči**. Njene luči so v spodnji tabeli.\n\n**Tribarvna svetilka** na vrhu jambora združuje bočni luči in krmno v eno. Tako je bolje vidna nad valovi. Ko gori tribarvna svetilka, bočni luči in krmna ne smejo goreti.",
			},
			{
				type: "table",
				level: "common",
				caption: "Jadrnice in čolni na vesla",
				columns: ["Plovilo", "Luči"],
				rows: [
					["Jadrnica katere koli dolžine", "bočni in krmna"],
					[
						"Jadrnica krajša od 20 m",
						"bočni in krmna ali tribarvna na vrhu jambora",
					],
					[
						"Jadrnica, po želji dodatno",
						"rdeča krožna nad zeleno krožno na vrhu jambora (brez tribarvne)",
					],
					[
						"Jadrnica krajša od 7 m",
						"bočni in krmna, če je mogoče, sicer pripravljena bela svetilka",
					],
					["Čoln na vesla", "kot jadrnica ali pripravljena bela svetilka"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption: "Primerjaj jadrnico pod jadri in jadrnico na motor.",
				props: {
					focus: "sailing",
					vessel: "sailing-under-20m",
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Ko jadrnico poganja motor, postane **motorno plovilo**. Prižge jamborno luč, podnevi pa izobesi črn stožec s konico navzdol. S tem izgubi tudi prednost, ki jo ima jadrnica pred motornimi plovili.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Jadrnica na jadra: brez bele jamborne luči.",
					"Tribarvna svetilka je dovoljena samo na jadrnici, krajši od 20 m, brez drugih bočnih luči in krmne luči.",
					"Jadrnica na motor je motorno plovilo.",
					"Čoln na vesla: luči jadrnice ali pripravljena bela svetilka.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-021",
			},
		],
		cheatSheet: [
			"Jadrnica na jadra: bočni in krmna, brez jamborne.",
			"Pod 20 m lahko uporabi tribarvno luč na vrhu jambora.",
			"Na motor: luči motornega plovila in stožec s konico navzdol.",
			"Čolni na vesla in majhne jadrnice: luči jadrnice ali pripravljena bela svetilka.",
		],
		source: "original",
	},
	{
		slug: "svjetla-posebnih-plovila",
		area: "svjetla-znakovi",
		order: 4,
		title: "Ribiška plovila, vlačilci, sidro in posebna plovila",
		summary: "Krožne luči v navpičnici, ki ti povedo, kaj plovilo počne.",
		level: "common",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Plovila, ki opravljajo delo ali so v težavah, imajo **krožne luči drugo nad drugo**. Bereš jih od zgoraj navzdol.\n\nČe se takšno plovilo premika skozi vodo, prižge tudi navadne luči (bočni in krmno, nekatera pa tudi jamborno).\n\nNasedlemu plovilu, krajšemu od 12 m, ni treba imeti dveh dodatnih rdečih krožnih luči ali treh krogel (NN 52/2025, čl. 33).",
			},
			{
				type: "table",
				level: "common",
				caption: "Krožne luči, od zgoraj navzdol",
				columns: ["Plovilo", "Luči"],
				rows: [
					[
						"Zasidrano",
						"ena bela krožna luč, kjer je najbolje vidna; od 50 m dve, sprednja višje",
					],
					["Ne more manevrirati", "rdeča, rdeča"],
					["Nasedlo, od 12 m", "sidrne luči ter rdeča, rdeča"],
					["Omejena sposobnost manevriranja", "rdeča, bela, rdeča"],
					["Omejeno z ugrezom", "rdeča, rdeča, rdeča"],
					["Plovilo z vlečno mrežo", "zelena, bela"],
					["Drugi ribolov", "rdeča, bela"],
					["Pilotsko plovilo na delu", "bela, rdeča"],
					[
						"Odstranjuje mine",
						"tri zelene (na vrhu jambora in dve ob straneh)",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption: "Izberi stanje plovila in poglej njegove luči ponoči.",
				props: {
					focus: "special",
					vessel: "trawler",
				},
			},
			{
				type: "remember",
				level: "common",
				title: "Kako si jih zapomniš",
				items: [
					"Bela zgoraj, rdeča spodaj: pilotsko plovilo.",
					"Rdeča zgoraj, bela spodaj: ribiško plovilo.",
					"Zelena zgoraj, bela spodaj: plovilo z vlečno mrežo.",
					"Dve rdeči: plovilo se ne more umakniti. Tri rdeče: velik ugrez.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Vlačilec** ima dve jamborni luči v navpičnici, tri pa, če je vleka daljša od 200 m. Ima tudi bočni, krmno in rumeno luč za vleko (glej lekcijo Vrste luči in njihovi sektorji). Vlečeni objekt ima bočni in krmno luč.\n\nZasidrana ladja, dolga 100 m ali več, mora prižgati tudi delovne luči na krovu.",
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Vlačilec ponoči: spremeni dolžino vleke in poglej, koliko jambornih luči ima.",
				props: {
					vessel: "towing",
					tow: "long",
					view: "bow",
					focus: "special",
				},
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-026",
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Ladji, ki odstranjuje mine, se ne približuj na manj kot **1000 m**.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Plovila, krajša od 12 m, lahko plujejo brez luči, ki označujejo nesposobnost ali omejeno sposobnost manevriranja. Izjema je potapljanje: plovilo s potapljači mora pokazati, da ga je treba obpluti.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-030",
			},
		],
		cheatSheet: [
			"Sidro: bela krožna, od 50 m dve.",
			"Dve rdeči: plovilo ne more manevrirati. Pri plovilu, dolgem vsaj 12 m, dve rdeči krožni luči poleg sidrnih luči označujeta, da je nasedlo.",
			"Rdeča, bela, rdeča: omejeno manevriranje. Tri rdeče: omejeno z ugrezom.",
			"Zelena in bela: plovilo z vlečno mrežo. Rdeča in bela: ribiško plovilo. Bela in rdeča: pilotsko plovilo.",
			"Vlačilec: dve jamborni (tri nad 200 m) in rumena nad krmno.",
		],
		source: "original",
	},
	{
		slug: "dnevni-znakovi",
		area: "svjetla-znakovi",
		order: 5,
		title: "Dnevni znaki",
		summary: "Črne oblike, ki podnevi nadomeščajo posebne luči.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Podnevi se luči slabo vidijo, zato plovila izobesijo **črne oblike**: kroglo, stožec, valj in dvojni stožec. Obesijo jih tja, kjer so najbolje vidne, navadno na jambor.\n\nVečina znakov ustreza nočnim lučem. Kjer ponoči gori rdeča luč, podnevi pogosto visi krogla.\n\nNasedlemu plovilu, krajšemu od 12 m, ni treba imeti dveh dodatnih rdečih krožnih luči ali treh krogel (NN 52/2025, čl. 33).",
			},
			{
				type: "visual",
				level: "common",
				visual: "day-shapes",
				caption: "Na jambor namesti znake za dano stanje plovila.",
				props: {
					mode: "builder",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Dnevni znaki",
				columns: ["Stanje plovila", "Znak"],
				rows: [
					["Zasidrano", "ena krogla na premcu"],
					["Ne more manevrirati", "dve krogli v navpičnici"],
					["Nasedlo, od 12 m", "tri krogle v navpičnici"],
					[
						"Omejena sposobnost manevriranja",
						"krogla, dvojni stožec, staknjen z osnovama, krogla",
					],
					["Omejeno z ugrezom", "valj"],
					["Ribolov", "dva stožca, staknjena s konicama"],
					["Jadrnica na motor", "stožec s konico navzdol"],
					[
						"Vleka, daljša od 200 m",
						"dvojni stožec, staknjen z osnovama, na vlačilcu in na vlečenem objektu",
					],
					[
						"Odstranjuje mine",
						"tri krogle (na vrhu jambora in dve ob straneh)",
					],
					["Pilotsko plovilo", "zastava H (belo-rdeča) iz signalnega kodeksa"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					'Za pilotsko plovilo zastavo H podnevi zahteva hrvaški Pravilnik o pomorskom peljarenju (NN 52/25, 17. člen, 1. odstavek). COLREG te zahteve nima. V Mednarodnem signalnem kodeksu H pomeni "Na plovilu imam pilota".',
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Ena krogla: zasidrano. Dve: ne more se umakniti. Tri: nasedlo.",
					"Stožec s konico navzdol: jadrnica na motor.",
					"Peščena ura (stožca s konicama skupaj): ribiško plovilo.",
					"Valj: omejeno z ugrezom.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-035",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-037",
			},
		],
		cheatSheet: [
			"Vsi dnevni znaki so črni.",
			"Ena krogla: sidro. Dve krogli: plovilo ne more manevrirati. Tri krogle: nasedlo.",
			"Stožec s konico navzdol: jadrnica na motor.",
			"Stožca s konicama skupaj: ribolov. Valj: ugrez.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-manevru",
		area: "svjetla-znakovi",
		order: 6,
		title: "Zvočni signali, ko se plovila vidijo",
		summary:
			"Kratki in dolgi signali za zavijanje, vzvratni pogon, prehitevanje in ovinke.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ko se plovila vidijo, si s sireno sporočajo, kaj počnejo. **Kratek** signal traja približno 1 sekundo, **dolg** pa 4 do 6 sekund.",
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Poslušaj vsak signal in ugani, kaj pomeni.",
				props: {
					set: "manoeuvre",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Signali med manevriranjem",
				columns: ["Signal", "Pomen"],
				rows: [
					["1 kratek", "spreminjam kurz v desno"],
					["2 kratka", "spreminjam kurz v levo"],
					["3 kratki", "uporabljam vzvratni pogon"],
					["5 ali več kratkih", "ne razumem tvoje namere, pozor"],
					[
						"1 dolg",
						"prihajam izza ovinka ali rta, odgovor je prav tako 1 dolg signal",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"V ozkem kanalu se je treba za prehitevanje dogovoriti. Plovilo zadaj vpraša, plovilo spredaj odgovori:\n\n- 2 dolga in 1 kratek: mimo želim po tvoji desni strani.\n- 2 dolga in 2 kratka: mimo želim po tvoji levi strani.\n- dolg, kratek, dolg, kratek: strinjam se.\n\nPrehitevaj samo s soglasjem. Poleg sirene se lahko dogovoriš tudi po VHF.",
			},
			{
				type: "visual",
				level: "common",
				visual: "manoeuvre-signals",
				caption:
					"Izberi, kaj vpraša plovilo zadaj in kako odgovori plovilo spredaj.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Število kratkih signalov: en desno, dva levo, trije za vzvratni pogon.",
					"Pet kratkih signalov pomeni dvom in opozorilo.",
					"En dolg signal pri ovinku ali rtu.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-041",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-042",
			},
		],
		cheatSheet: [
			"Kratek signal približno 1 s, dolg 4 do 6 s.",
			"1 kratek desno, 2 kratka levo, 3 kratki za vzvratni pogon.",
			"5 kratkih: ne razumem, pozor.",
			"Prehitevanje v kanalu: 2 dolga + 1 ali 2 kratka. Soglasje: dolg, kratek, dolg, kratek.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		order: 7,
		title: "Zvočni signali v megli",
		summary: "Kako se oglasiš, ko ničesar ne vidiš, in kako prepoznaš druge.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"V megli se plovila ne vidijo, zato se oglašajo z zvokom. Signali se ponavljajo v presledkih, ki **niso daljši od 2 minut**. Zasidrana in nasedla plovila zvonijo vsaj **enkrat na minuto**.",
			},
			{
				type: "table",
				level: "common",
				caption: "Signali ob zmanjšani vidljivosti",
				columns: ["Plovilo", "Signal"],
				rows: [
					["Motorno plovilo, ki se premika skozi vodo", "1 dolg"],
					["Motorno plovilo, ki je na poti, vendar se ne premika", "2 dolga"],
					[
						"Jadrnica, ribiško plovilo, vlačilec, plovilo, ki ne more manevrirati, ali plovilo, omejeno pri manevriranju ali z ugrezom",
						"1 dolg in 2 kratka",
					],
					[
						"Zasidrano",
						"hitro zvonjenje približno 5 s, pri dolžini od 100 m še gong na krmi",
					],
					["Nasedlo", "3 udarci zvona, zvonjenje, 3 udarci zvona"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Signali v megli: kdo se oglaša?",
				props: {
					set: "fog",
				},
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"Dolg signal v megli traja **4 do 6 sekund**, enako kot med manevriranjem.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"En dolg: motorno plovilo se premika.",
					"Dva dolga: motorno plovilo stoji.",
					"Dolg in dva kratka: plovilo se težko umakne.",
					"Zvon: sidro. Trije udarci pred zvonjenjem in po njem: nasedlo plovilo.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-047",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Plovilo, dolgo 12 m ali več, mora imeti piščal (sireno), od 20 m tudi zvon in od 100 m še gong. Plovilu, krajšemu od 12 m, predpisanih signalov ni treba dajati, vendar mora dati drug učinkovit zvočni signal v presledkih največ 2 minut.\n\nVlečeni objekt s posadko se oglasi z enim dolgim in tremi kratkimi signali takoj za signalom vlačilca. Pilotsko plovilo sme poleg svojega signala dati še 4 kratke za prepoznavo.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-050",
			},
		],
		cheatSheet: [
			"Signal v presledkih do 2 minut, na sidru vsaj enkrat na minuto.",
			"1 dolg med plovbo, 2 dolga, ko stoji.",
			"Dolg in 2 kratka: jadrnica, ribiško plovilo, vlačilec, plovilo z omejitvami.",
			"Zvon 5 s: sidro. Trije udarci pred zvonjenjem in po njem: nasedlo plovilo.",
		],
		source: "original",
	},
];

export default translation;
