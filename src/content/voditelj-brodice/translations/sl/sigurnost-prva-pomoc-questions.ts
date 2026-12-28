import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "sigurnost-prva-pomoc-001",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt: "Koliko rešilnih jopičev mora biti na čolnu za osebne namene?",
		options: [
			{
				id: "a",
				text: "Po en za vsako osebo na čolnu, tudi za otroke",
				correct: true,
			},
			{
				id: "b",
				text: "En, za voditelja čolna",
				correct: false,
			},
			{
				id: "c",
				text: "Dva, ne glede na število oseb",
				correct: false,
			},
			{
				id: "d",
				text: "Samo za otroke",
				correct: false,
			},
		],
		explanation:
			"Vsaka oseba na čolnu med plovbo mora imeti rešilni jopič ustrezne velikosti, odrasli in otroci.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), preglednica opreme",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-002",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "true-false",
		prompt:
			"Vodotesna baterijska svetilka je obvezna na vseh območjih plovbe, tudi v pristanišču.",
		options: [
			{
				id: "t",
				text: "Drži",
				correct: true,
			},
			{
				id: "f",
				text: "Ne drži",
				correct: false,
			},
		],
		explanation:
			"Vodotesna svetilka je na seznamu opreme za vsa območja, od IV do I.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), preglednica opreme",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-003",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Od katerega območja plovbe naprej mora imeti čoln za osebno uporabo sprejemnik GNSS, kompas in daljnogled?",
		options: [
			{
				id: "a",
				text: "Od območja III naprej",
				correct: true,
			},
			{
				id: "b",
				text: "Že v območju IV",
				correct: false,
			},
			{
				id: "c",
				text: "Samo v območju I",
				correct: false,
			},
			{
				id: "d",
				text: "Nikoli, to je priporočilo",
				correct: false,
			},
		],
		explanation:
			"Navigacijska oprema (GNSS, osvetljen kompas, daljnogled, posodobljene karte) je zahtevana za plovbo v območju III ali dlje.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), preglednica opreme",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-004",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"V katerih območjih mora imeti čoln za osebno uporabo rakete s padalom in ročne bakle?",
		options: [
			{
				id: "a",
				text: "V območjih II in I",
				correct: true,
			},
			{
				id: "b",
				text: "V vseh območjih",
				correct: false,
			},
			{
				id: "c",
				text: "Samo v območju IV",
				correct: false,
			},
			{
				id: "d",
				text: "Od območja IIIc naprej",
				correct: false,
			},
		],
		explanation:
			"Pirotehnična signalna sredstva (rakete, bakle, dimni signal) so predpisana šele za plovbo v območjih II in I.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), preglednica opreme",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-005",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "single",
		prompt:
			"Čemu služi varnostna zapestnica na vodnem skuterju ali hitrem gumenjaku?",
		options: [
			{
				id: "a",
				text: "Ustavi motor, če voditelj pade s plovila",
				correct: true,
			},
			{
				id: "b",
				text: "Prižge luč, ko se stemni",
				correct: false,
			},
			{
				id: "c",
				text: "Pošlje klic na pomoč",
				correct: false,
			},
			{
				id: "d",
				text: "Meri hitrost plovila",
				correct: false,
			},
		],
		explanation:
			"Zapestnica je z vrvico povezana z izklopnim stikalom motorja. Če voditelj pade, vrvica izvleče stikalo in ustavi motor, da plovilo ne odpelje brez njega.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-006",
		area: "sigurnost-prva-pomoc",
		lesson: "oprema-brodice",
		level: "B",
		type: "multi",
		prompt: "Kaj morajo imeti na sebi osebe na vodnem skuterju?",
		options: [
			{
				id: "a",
				text: "Rešilni jopič",
				correct: true,
			},
			{
				id: "b",
				text: "Zaščitno čelado",
				correct: true,
			},
			{
				id: "c",
				text: "Potapljaško obleko",
				correct: false,
			},
			{
				id: "d",
				text: "Ročno baklo",
				correct: false,
			},
		],
		explanation:
			"Vsi na vodnem skuterju nosijo rešilni jopič in zaščitno čelado. Voditelj ima pripeto tudi varnostno zapestnico.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-007",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Katero od teh sredstev je skupinsko reševalno sredstvo?",
		options: [
			{
				id: "a",
				text: "Rešilni splav",
				correct: true,
			},
			{
				id: "b",
				text: "Rešilni jopič",
				correct: false,
			},
			{
				id: "c",
				text: "Rešilni obroč",
				correct: false,
			},
			{
				id: "d",
				text: "Rešilna obleka",
				correct: false,
			},
		],
		explanation:
			"Rešilni splav in rešilni čoln lahko hkrati rešujeta več ljudi, zato sta skupinski sredstvi. Jopič, obroč in obleka so osebna sredstva.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-008",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt: "Kako napihneš napihljivi rešilni jopič?",
		options: [
			{
				id: "a",
				text: "Potegneš ročico, ki odpre plinsko jeklenko. Po potrebi ga dopihneš z usti",
				correct: true,
			},
			{
				id: "b",
				text: "Samo s črpalko na čolnu",
				correct: false,
			},
			{
				id: "c",
				text: "Ves čas je napihnjen in ti ni treba storiti ničesar",
				correct: false,
			},
		],
		explanation:
			"Ročica odpre jeklenko s CO2 in jopič se napihne. Če izgubi del zraka, ga dopihneš skozi cevko.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-009",
		area: "sigurnost-prva-pomoc",
		lesson: "sredstva-za-spasavanje",
		level: "B",
		type: "single",
		prompt:
			"V katerih območjih mora imeti jopič piščalko in lučko, ki se prižge sama?",
		options: [
			{
				id: "a",
				text: "V območjih II in I, pa tudi ponoči na čolnih, hitrejših od 20 vozlov",
				correct: true,
			},
			{
				id: "b",
				text: "Samo v pristaniščih",
				correct: false,
			},
			{
				id: "c",
				text: "Nikjer, to je dodatna oprema",
				correct: false,
			},
			{
				id: "d",
				text: "Samo na jadrnicah",
				correct: false,
			},
		],
		explanation:
			"Pravilnik zahteva jopič s piščalko in samodejno lučko v območjih II in I, bližje obali pa, kadar čoln, hitrejši od 20 vozlov, pluje ponoči.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (NN 13/20), preglednica opreme",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-010",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Ponoči vidiš rdečo raketo, ki se počasi spušča na padalu. Kaj to pomeni?",
		options: [
			{
				id: "a",
				text: "Signal v sili, nekdo potrebuje pomoč",
				correct: true,
			},
			{
				id: "b",
				text: "Ognjemet v bližnjem pristanišču",
				correct: false,
			},
			{
				id: "c",
				text: "Ribiči označujejo mreže",
				correct: false,
			},
			{
				id: "d",
				text: "Opozorilo pred neurjem",
				correct: false,
			},
		],
		explanation:
			"Rdeča raketa s padalom je mednarodni signal v sili. Sporoči ga na kanalu VHF 16 ali na 195 in pomagaj, če lahko to storiš brez nevarnosti zase.",
		ruleRef: "COLREG, dodatek IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-011",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Kakšen je signal SOS, oddan s svetlobo ali zvokom?",
		media: {
			visual: "sound-signal-player",
			props: {
				pattern: "sos",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Trije kratki, trije dolgi, trije kratki",
				correct: true,
			},
			{
				id: "b",
				text: "Trije dolgi, trije kratki, trije dolgi",
				correct: false,
			},
			{
				id: "c",
				text: "Pet kratkih",
				correct: false,
			},
			{
				id: "d",
				text: "En dolg na vsaki dve minuti",
				correct: false,
			},
		],
		explanation:
			'SOS v Morsejevi abecedi sestavljajo tri pike, tri črte in tri pike. Pet kratkih pomeni "ne razumem tvojega namena", dolg signal na vsaki dve minuti pa je signal v megli.',
		ruleRef: "COLREG, dodatek IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-012",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Kakšne barve je dim pri dimnem signalu v sili?",
		options: [
			{
				id: "a",
				text: "Oranžne",
				correct: true,
			},
			{
				id: "b",
				text: "Zelene",
				correct: false,
			},
			{
				id: "c",
				text: "Modre",
				correct: false,
			},
			{
				id: "d",
				text: "Bele",
				correct: false,
			},
		],
		explanation:
			"Posoda z dimnim signalom v sili oddaja oranžen dim, ki ga podnevi dobro vidiš s plovila in iz zraka.",
		ruleRef: "COLREG, dodatek IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-013",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt:
			"Oseba na čolnu počasi in večkrat dvigne in spusti iztegnjene roke. Kaj sporoča?",
		options: [
			{
				id: "a",
				text: "Potrebuje pomoč, to je signal v sili",
				correct: true,
			},
			{
				id: "b",
				text: "Pozdravlja te",
				correct: false,
			},
			{
				id: "c",
				text: "Kaže ti, naj jo obpluješ",
				correct: false,
			},
			{
				id: "d",
				text: "Prosi, da zaradi potapljačev zmanjšaš hitrost",
				correct: false,
			},
		],
		explanation:
			"Počasno dviganje in spuščanje iztegnjenih rok je uradni signal v sili, ki se razlikuje od mahanja v pozdrav.",
		ruleRef: "COLREG, dodatek IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-014",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "multi",
		prompt: "Kateri od teh signalov so signali v sili?",
		options: [
			{
				id: "a",
				text: "Rdeča ročna bakla",
				correct: true,
			},
			{
				id: "b",
				text: "Neprekinjen zvok sirene",
				correct: true,
			},
			{
				id: "c",
				text: "En dolg zvočni signal",
				correct: false,
			},
			{
				id: "d",
				text: "Streli v razmiku približno ene minute",
				correct: true,
			},
		],
		explanation:
			"Bakla, neprekinjen zvok in streli približno vsako minuto so signali v sili. En dolg zvočni signal je opozorilo, na primer pri približevanju ovinku, za katerega ne vidiš.",
		ruleRef: "COLREG, dodatek IV",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-015",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt: "Za ogenj, s katerim oddajaš signal v sili, smeš uporabiti bencin.",
		options: [
			{
				id: "t",
				text: "Drži",
				correct: false,
			},
			{
				id: "f",
				text: "Ne drži",
				correct: true,
			},
		],
		explanation:
			"Bencin eksplozivno zagori in lahko zaneti požar na celotnem čolnu. Za signalni ogenj uporabi snov, ki gori in oddaja gost dim. Bencina nikoli ne uporabi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-016",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "single",
		prompt: "Kako z glasom oddaš signal v sili po radiu?",
		options: [
			{
				id: "a",
				text: "Trikrat izgovoriš MAYDAY na kanalu VHF 16",
				correct: true,
			},
			{
				id: "b",
				text: "Enkrat izgovoriš SECURITE na poljubnem kanalu",
				correct: false,
			},
			{
				id: "c",
				text: "PAN PAN na kanalu 70",
				correct: false,
			},
			{
				id: "d",
				text: "HELP na kanalu 10",
				correct: false,
			},
		],
		explanation:
			"Stisko sporočiš tako, da na kanalu 16 trikrat izgovoriš MAYDAY. PAN PAN sporoča nujnost, SECURITE pa varnostno obvestilo.",
		ruleRef: "COLREG, dodatek IV",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-017",
		area: "sigurnost-prva-pomoc",
		lesson: "signali-pogibelji",
		level: "common",
		type: "true-false",
		prompt:
			"Signal v sili smeš oddati, če ti na mirnem morju samo zmanjka goriva in nihče ni v nevarnosti.",
		options: [
			{
				id: "t",
				text: "Drži",
				correct: false,
			},
			{
				id: "f",
				text: "Ne drži",
				correct: true,
			},
		],
		explanation:
			"Signal v sili je namenjen resni življenjski nevarnosti. Pri okvari ali praznem rezervoarju brez neposredne nevarnosti poišči pomoč drugače, na primer s klicem o nujnosti (PAN PAN) ali po telefonu.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-018",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "Na kateri številki pokličeš MRCC Rijeka?",
		options: [
			{
				id: "a",
				text: "195",
				correct: true,
			},
			{
				id: "b",
				text: "9155",
				correct: false,
			},
			{
				id: "c",
				text: "192",
				correct: false,
			},
			{
				id: "d",
				text: "1987",
				correct: false,
			},
		],
		explanation: "MRCC Rijeka dosežeš na številki 195.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-019",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "multi",
		prompt: "Kako lahko na morju pokličeš službo za iskanje in reševanje?",
		options: [
			{
				id: "a",
				text: "Po telefonu na 195",
				correct: true,
			},
			{
				id: "b",
				text: "Po telefonu na 112",
				correct: true,
			},
			{
				id: "c",
				text: "Prek kanala VHF 16",
				correct: true,
			},
			{
				id: "d",
				text: "S sporočilom na družbenih omrežjih",
				correct: false,
			},
		],
		explanation:
			"Pomoč pokliči na 195 (MRCC Rijeka), 112 ali na kanalu VHF 16. Družbena omrežja niso namenjena prijavi stiske.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-020",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "single",
		prompt: "Kdo sestavlja podcentre službe za iskanje in reševanje na morju?",
		options: [
			{
				id: "a",
				text: "Pristaniške kapitanije",
				correct: true,
			},
			{
				id: "b",
				text: "Marine",
				correct: false,
			},
			{
				id: "c",
				text: "Policijske postaje",
				correct: false,
			},
			{
				id: "d",
				text: "Turistične organizacije",
				correct: false,
			},
		],
		explanation:
			"Nacionalno središče je MRCC Rijeka, podcentri pa so v osmih pristaniških kapitanijah. Njihove izpostave so obalne opazovalne enote.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-021",
		area: "sigurnost-prva-pomoc",
		lesson: "sar-sluzba",
		level: "B",
		type: "true-false",
		prompt:
			"Če na morju opaziš oljni madež, ga moraš prijaviti in navesti natančen položaj.",
		options: [
			{
				id: "t",
				text: "Drži",
				correct: true,
			},
			{
				id: "f",
				text: "Ne drži",
				correct: false,
			},
		],
		explanation:
			"Vsak udeleženec v plovbi mora čim prej prijaviti opaženo onesnaženje ali nevarnost z natančnim položajem in počakati na navodila.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-022",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt: "Na čolnu izbruhne manjši požar. Kaj storiš najprej?",
		options: [
			{
				id: "a",
				text: "Takoj začneš gasiti, najprej s prenosnim gasilnikom",
				correct: true,
			},
			{
				id: "b",
				text: "Počakaš, da vidiš, ali bo sam ugasnil",
				correct: false,
			},
			{
				id: "c",
				text: "Takoj skočiš v morje",
				correct: false,
			},
			{
				id: "d",
				text: "Dodaš plin, da veter pogasi plamen",
				correct: false,
			},
		],
		explanation:
			"Požar na čolnu gasi takoj, ko je še majhen, z vsemi sredstvi in obvezno s prenosnim gasilnikom. Zračni tok zaradi večje hitrosti ogenj samo razplamti.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-023",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "single",
		prompt:
			"Kateri prenosni gasilnik je navadno najbolj primeren za majhen čoln?",
		options: [
			{
				id: "a",
				text: "Gasilnik na prah",
				correct: true,
			},
			{
				id: "b",
				text: "Gasilnik na vodo",
				correct: false,
			},
			{
				id: "c",
				text: "Vedro morske vode",
				correct: false,
			},
		],
		explanation:
			"Gasilnik na prah gasi gorivo, olje in električne napeljave, zato je običajno najboljša izbira za majhen čoln.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-024",
		area: "sigurnost-prva-pomoc",
		lesson: "pozar",
		level: "B",
		type: "true-false",
		prompt: "Goreči bencin je najbolje gasiti z vodo.",
		options: [
			{
				id: "t",
				text: "Drži",
				correct: false,
			},
			{
				id: "f",
				text: "Ne drži",
				correct: true,
			},
		],
		explanation:
			"Bencin plava na vodi. Voda ga raznese in s tem razširi požar. Gasi ga s prahom, peno ali z zadušitvijo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-025",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "V čoln vdira morje. Kaj storiš?",
		options: [
			{
				id: "a",
				text: "Vodo odstranjuješ z vsemi sredstvi in začasno zamašiš odprtino",
				correct: true,
			},
			{
				id: "b",
				text: "Takoj zapustiš čoln",
				correct: false,
			},
			{
				id: "c",
				text: "Pospešiš, da voda izteka čez krmo",
				correct: false,
			},
			{
				id: "d",
				text: "Počakaš, da voda sama neha vdirati",
				correct: false,
			},
		],
		explanation:
			"Najprej poskusi rešiti čoln: črpaj vodo in jo izlivaj z vedrom ter zamaši luknjo. Čoln zapustiš šele, ko ti to ne uspe, po ukazu voditelja.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-026",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "multi",
		prompt: "Čoln je nasedel. Kaj najprej ugotoviš?",
		options: [
			{
				id: "a",
				text: "Kakšno je dno",
				correct: true,
			},
			{
				id: "b",
				text: "Ali v čoln vdira voda",
				correct: true,
			},
			{
				id: "c",
				text: "Kako velika je škoda in kolikšen del trupa leži na dnu",
				correct: true,
			},
			{
				id: "d",
				text: "Kolikšna je bila poraba goriva na poti",
				correct: false,
			},
		],
		explanation:
			"Šele ko veš, kakšno je dno, kolikšna je škoda in ali vdira voda, se odločiš, ali se je varno potegniti s plitvine ali je varneje ostati in poklicati pomoč.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-027",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt:
			"Čoln se potaplja in ne moreš ga rešiti. Kaj poskusi storiti voditelj?",
		options: [
			{
				id: "a",
				text: "Umakniti ga s plovne poti in ga nasaditi na primerno dno ter paziti na ljudi",
				correct: true,
			},
			{
				id: "b",
				text: "Pustiti ga sredi plovne poti, da ga drugi vidijo",
				correct: false,
			},
			{
				id: "c",
				text: "Pospešiti proti odprtemu morju",
				correct: false,
			},
		],
		explanation:
			"Potopljen čoln na plovni poti je nevaren za druge. Če je mogoče, ga nasadiš na primerno dno, vendar ima reševanje ljudi prednost.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-028",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Tvoj čoln trči v drugega. Kdaj smeš zapustiti kraj trčenja?",
		options: [
			{
				id: "a",
				text: "Ko se prepričaš, da so ljudje na drugem čolnu varni, in si izmenjate podatke",
				correct: true,
			},
			{
				id: "b",
				text: "Takoj, če tvoj čoln ni poškodovan",
				correct: false,
			},
			{
				id: "c",
				text: "Ko pride policija, ne glede na drugi čoln",
				correct: false,
			},
			{
				id: "d",
				text: "Ko drugi čoln prvi odpluje",
				correct: false,
			},
		],
		explanation:
			"Kraja ne smeš zapustiti, dokler se ne prepričaš, da so ljudje na drugem čolnu varni. Pomagaj, kolikor lahko, in si obvezno izmenjajte podatke.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-029",
		area: "sigurnost-prva-pomoc",
		lesson: "prodor-nasukavanje-sudar",
		level: "B",
		type: "single",
		prompt: "Ali za reševanje pripada nagrada?",
		options: [
			{
				id: "a",
				text: "Za reševanje ljudi nagrada ne pripada, za reševanje premoženja pa pripada pravična nagrada",
				correct: true,
			},
			{
				id: "b",
				text: "Vedno pripada, za ljudi in premoženje",
				correct: false,
			},
			{
				id: "c",
				text: "Nikoli ne pripada",
				correct: false,
			},
			{
				id: "d",
				text: "Pripada samo za reševanje ljudi",
				correct: false,
			},
		],
		explanation:
			"Reševanje ljudi je dolžnost in se ne plača. Za rešeno premoženje pripada pravična nagrada, največ do njegove vrednosti.",
		ruleRef: "Pomorski zakonik",
		difficulty: 3,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-030",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Če se z rešilnim jopičem znajdeš v hladnem morju, kako najbolje ohraniš toploto?",
		options: [
			{
				id: "a",
				text: "Ostaneš oblečen, miruješ in potegneš kolena k prsim",
				correct: true,
			},
			{
				id: "b",
				text: "Slečeš se, da lažje plavaš",
				correct: false,
			},
			{
				id: "c",
				text: "Hitro plavaš, da se ogreješ",
				correct: false,
			},
			{
				id: "d",
				text: "Snameš rešilni jopič, da se lažje premikaš",
				correct: false,
			},
		],
		explanation:
			"Gibanje v vodi telo hitreje ohlaja. Oblačila in skrčen položaj ohranjajo toploto. Rešilni jopič te drži na površju, brez napora.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-031",
		area: "sigurnost-prva-pomoc",
		lesson: "prezivljavanje-u-moru",
		level: "B",
		type: "true-false",
		prompt:
			"Če se čoln prevrne, a še plava, je bolje ostati ob njem, kot plavati proti oddaljeni obali.",
		options: [
			{
				id: "t",
				text: "Drži",
				correct: true,
			},
			{
				id: "f",
				text: "Ne drži",
				correct: false,
			},
		],
		explanation:
			"Reševalci lažje opazijo čoln kot glavo v morju. Pri plavanju izgubljaš moč in toploto. Ostani ob čolnu in se ga drži.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-032",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt:
			"S čim dokažeš, da ti pri izpitu za voditelja čolna kategorije B ni treba opravljati prve pomoči?",
		options: [
			{
				id: "a",
				text: "S pisnim dokazilom o opravljenem izpitu iz prve pomoči",
				correct: true,
			},
			{
				id: "b",
				text: "Z osebno izkaznico",
				correct: false,
			},
			{
				id: "c",
				text: "S potrdilom o tečaju plavanja",
				correct: false,
			},
			{
				id: "d",
				text: "Z ničimer, prvo pomoč opravljajo vsi",
				correct: false,
			},
		],
		explanation:
			"Če komisiji predložiš pisno dokazilo o opravljenem izpitu iz prve pomoči pri drugem organu, ti ga ni treba ponavljati. Pri uradu preveri, ali sprejme kopijo tvojega vozniškega dovoljenja.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 in spremembe), 63. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-033",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-osnove",
		level: "B",
		type: "single",
		prompt: "Kakšno vrsto poškodbe lahko povzroči kislina iz akumulatorja?",
		options: [
			{
				id: "a",
				text: "Kemično",
				correct: true,
			},
			{
				id: "b",
				text: "Mehansko",
				correct: false,
			},
			{
				id: "c",
				text: "Toplotno",
				correct: false,
			},
		],
		explanation:
			"Poškodbe na čolnu delimo na toplotne (izpušni kolektor, požar), mehanske (padci, udarci) in kemične (kislina, zgorevalni plini).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-034",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Odrasla oseba se ne odziva in ne diha normalno. V kakšnem razmerju izvajaš oživljanje?",
		options: [
			{
				id: "a",
				text: "30 stisov prsnega koša, nato 2 vpiha",
				correct: true,
			},
			{
				id: "b",
				text: "5 stisov, nato 1 vpih",
				correct: false,
			},
			{
				id: "c",
				text: "15 vpihov, nato 2 stisa",
				correct: false,
			},
			{
				id: "d",
				text: "Samo vpihi, brez stisov",
				correct: false,
			},
		],
		explanation:
			"Po smernicah za oživljanje odraslih narediš 30 stisov na sredini prsnega koša, nato 2 vpiha, in ponavljaš, dokler ne prispe pomoč.",
		ruleRef: "Smernice Evropskega reanimacijskega sveta (ERC)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-035",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Po reševanju iz morja je oseba nezavestna, vendar normalno diha. Kaj storiš?",
		options: [
			{
				id: "a",
				text: "Namestiš jo v stabilni bočni položaj in ves čas spremljaš dihanje",
				correct: true,
			},
			{
				id: "b",
				text: "Začneš stise prsnega koša",
				correct: false,
			},
			{
				id: "c",
				text: "Posedeš jo in ji daš vodo",
				correct: false,
			},
			{
				id: "d",
				text: "Pustiš jo na hrbtu in greš po pomoč",
				correct: false,
			},
		],
		explanation:
			"Bočni položaj ohrani dihalno pot odprto. Spremljaj dihanje, če pa oseba preneha normalno dihati, jo začni oživljati.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-036",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "multi",
		prompt: "Kaj storiš s podhlajeno osebo, ki je pri zavesti?",
		options: [
			{
				id: "a",
				text: "Slečeš ji mokra oblačila in jo zaviješ v odeje",
				correct: true,
			},
			{
				id: "b",
				text: "Daš ji topel, sladek napitek",
				correct: true,
			},
			{
				id: "c",
				text: "Daš ji alkohol, da se ogreje",
				correct: false,
			},
			{
				id: "d",
				text: "Močno ji drgneš roke in noge",
				correct: false,
			},
		],
		explanation:
			"Podhlajeno osebo ogrevaj počasi. Naj bo suha in zavita, topel napitek pa ji daj, če lahko požira. Alkohol in drgnjenje razširita žile in pospešita izgubo toplote.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-037",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt:
			"Član posadke ima po vsem dnevu na soncu glavobol, je pordel in zmeden. Kaj storiš?",
		options: [
			{
				id: "a",
				text: "Premakneš ga v senco, hladiš z mokrimi brisačami in pokličeš pomoč",
				correct: true,
			},
			{
				id: "b",
				text: "Pokriješ ga z odejo, da se ogreje",
				correct: false,
			},
			{
				id: "c",
				text: "Pustiš mu, da počiva na soncu",
				correct: false,
			},
			{
				id: "d",
				text: "Daš mu alkohol, da se sprosti",
				correct: false,
			},
		],
		explanation:
			"To so znaki vročinskega udara. Takoj pokliči 112 (na morju tudi 195), osebo premakni v senco in jo hladi, dokler ne prispe pomoč.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "sigurnost-prva-pomoc-038",
		area: "sigurnost-prva-pomoc",
		lesson: "prva-pomoc-postupci",
		level: "B",
		type: "single",
		prompt: "Kako začneš oživljati osebo po utopitvi?",
		options: [
			{
				id: "a",
				text: "S 5 vpihi, nato s 30 stisi in 2 vpihoma",
				correct: true,
			},
			{
				id: "b",
				text: "Obrneš jo z glavo navzdol, da odteče voda",
				correct: false,
			},
			{
				id: "c",
				text: "Počakaš, da sama izkašlja vodo",
				correct: false,
			},
		],
		explanation:
			"Pri utopitvi je glavna težava pomanjkanje kisika, zato smernice priporočajo najprej 5 vpihov. Ne izgubljaj časa z odstranjevanjem vode.",
		ruleRef: "Smernice Evropskega reanimacijskega sveta (ERC)",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
