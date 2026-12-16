import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "vhf-radio-001",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt: "Kdo izda dovoljenje za radijsko postajo na plovilu?",
		options: [
			{
				id: "a",
				text: "HAKOM",
				correct: true,
			},
			{
				id: "b",
				text: "Pristaniška kapitanija",
				correct: false,
			},
			{
				id: "c",
				text: "Plovput",
				correct: false,
			},
			{
				id: "d",
				text: "Hrvaški hidrografski inštitut",
				correct: false,
			},
		],
		explanation:
			"Dovoljenje izda HAKOM (hrvaška regulativna agencija za omrežne dejavnosti). V njem so klicni znak, podatki o plovilu in lastniku ter dovoljeni kanali.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-002",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "single",
		prompt: "Kako je sestavljen klicni znak hrvaškega čolna?",
		options: [
			{
				id: "a",
				text: "9A in štiri števke",
				correct: true,
			},
			{
				id: "b",
				text: "HR in ime pristanišča vpisa",
				correct: false,
			},
			{
				id: "c",
				text: "Devet števk, ki se začnejo z 238",
				correct: false,
			},
			{
				id: "d",
				text: "Dve črki pristanišča vpisa in NIB",
				correct: false,
			},
		],
		explanation:
			"Klicni znak se začne z 9A, oznako Hrvaške. Devetmestna oznaka z začetkom 238 je MMSI, črke pristanišča in NIB pa so oznaka čolna na trupu.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-003",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "multi",
		prompt:
			"Na čolnu je postaja VHF. Katere listine morajo biti na njem med plovbo?",
		options: [
			{
				id: "a",
				text: "Vpisni list čolna",
				correct: true,
			},
			{
				id: "b",
				text: "Potrdilo o usposobljenosti za voditelja čolna",
				correct: true,
			},
			{
				id: "c",
				text: "Dovoljenje za radijsko postajo na plovilu",
				correct: true,
			},
			{
				id: "d",
				text: "Račun za nakup naprave VHF",
				correct: false,
			},
		],
		explanation:
			"Med plovbo potrebuješ vpisni list, svoje potrdilo in, če imaš VHF, dovoljenje za radijsko postajo. Račun ni listina za plovbo.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-004",
		area: "vhf-radio",
		lesson: "dozvole-pozivni-znak-dnevnik",
		level: "B",
		type: "true-false",
		prompt:
			"Napačen vpis v radijski dnevnik moraš prečrtati tako, da ostane čitljiv.",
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
			"Radijski dnevnik je dokaz pred kapitanijo in sodiščem. Vpisov ne brišeš in listov ne trgaš. Napako prečrtaš, da ostane vidna.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-005",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Kako pravilno nastaviš dušenje šuma (squelch)?",
		options: [
			{
				id: "a",
				text: "Na najvišjo nastavitev, da šuma sploh ni",
				correct: false,
			},
			{
				id: "b",
				text: "Samo toliko, da šum ravno izgine",
				correct: true,
			},
			{
				id: "c",
				text: "Vedno na ničlo",
				correct: false,
			},
			{
				id: "d",
				text: "Squelch nastavlja glasnost, zato ga nastaviš po želji",
				correct: false,
			},
		],
		explanation:
			"Pri najvišji nastavitvi squelch odreže tudi šibke, oddaljene signale. Med njimi so lahko klici v sili. Nastavi ga samo toliko, da šum ne moti več.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-006",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Čemu je namenjena tipka Dual watch?",
		options: [
			{
				id: "a",
				text: "Hkrati poslušaš kanal 16 in še en kanal",
				correct: true,
			},
			{
				id: "b",
				text: "Poveča oddajno moč na 50 W",
				correct: false,
			},
			{
				id: "c",
				text: "Snema pogovore za radijski dnevnik",
				correct: false,
			},
			{
				id: "d",
				text: "Vključi dva mikrofona",
				correct: false,
			},
		],
		explanation:
			"Dual watch izmenično spremlja kanal 16 in drug izbrani kanal, na primer kanal kapitanije. Tako ne preslišiš klica v sili.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-007",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Kolikšna je največja dovoljena moč ladijske postaje VHF?",
		options: [
			{
				id: "a",
				text: "1 W",
				correct: false,
			},
			{
				id: "b",
				text: "5 W",
				correct: false,
			},
			{
				id: "c",
				text: "25 W",
				correct: true,
			},
			{
				id: "d",
				text: "100 W",
				correct: false,
			},
		],
		explanation:
			"Ladijska postaja sme imeti največ 25 W moči in mora omogočati preklop na 1 W. Ročne postaje imajo navadno od 1 do 5 W.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-008",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "true-false",
		prompt: "Delovanje postaje VHF smeš preveriti na kanalu 16.",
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
			"Kanal 16 je namenjen klicem v sili, varnostnim sporočilom in klicanju. Poskusni klici so na njem prepovedani.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-009",
		area: "vhf-radio",
		lesson: "vhf-uredaj",
		level: "B",
		type: "single",
		prompt: "Kam je najbolje namestiti anteno VHF?",
		options: [
			{
				id: "a",
				text: "Čim višje na čolnu",
				correct: true,
			},
			{
				id: "b",
				text: "V kabino, kjer je zaščitena pred soljo",
				correct: false,
			},
			{
				id: "c",
				text: "K motorju, blizu akumulatorja",
				correct: false,
			},
			{
				id: "d",
				text: "Na premec, čim nižje ob vodi",
				correct: false,
			},
		],
		explanation:
			"Valovi VHF potujejo skoraj naravnost, zato je doseg odvisen od višine antene. Višja antena ima večji doseg.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-010",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Čemu služi kanal VHF 16?",
		options: [
			{
				id: "a",
				text: "Klicem v sili, varnostnim sporočilom in klicanju",
				correct: true,
			},
			{
				id: "b",
				text: "Pogovoru z marino",
				correct: false,
			},
			{
				id: "c",
				text: "Digitalnemu selektivnemu klicanju (DSC)",
				correct: false,
			},
			{
				id: "d",
				text: "Vremenski napovedi",
				correct: false,
			},
		],
		explanation:
			"Kanal 16 (156,8 MHz) je mednarodni kanal za klice v sili, varnostna sporočila in klicanje. Marine so na kanalu 17, DSC pa na 70.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-011",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Na katerem kanalu dežurajo pristaniške kapitanije?",
		options: [
			{
				id: "a",
				text: "10",
				correct: true,
			},
			{
				id: "b",
				text: "17",
				correct: false,
			},
			{
				id: "c",
				text: "70",
				correct: false,
			},
			{
				id: "d",
				text: "12",
				correct: false,
			},
		],
		explanation:
			"Pristaniške kapitanije neprekinjeno poslušajo kanal 10, izpostave pa ga poslušajo med delovnim časom. Kanal 17 je za marine, 12 za pomorske pilote, 70 pa za DSC.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-012",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Kako dolgo sme najdlje trajati klicanje na kanalu 16?",
		options: [
			{
				id: "a",
				text: "Eno minuto",
				correct: true,
			},
			{
				id: "b",
				text: "Pet minut",
				correct: false,
			},
			{
				id: "c",
				text: "Dokler se sogovornik ne oglasi",
				correct: false,
			},
			{
				id: "d",
				text: "Čas ni omejen",
				correct: false,
			},
		],
		explanation:
			"Klicanje na kanalu 16 sme trajati največ eno minuto, pogovor pa se nadaljuje na delovnem kanalu. Kršitev je pomorski prekršek.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-013",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt: "Kateri je pravilen prednostni vrstni red sporočil?",
		options: [
			{
				id: "a",
				text: "MAYDAY, PAN PAN, SECURITE",
				correct: true,
			},
			{
				id: "b",
				text: "PAN PAN, MAYDAY, SECURITE",
				correct: false,
			},
			{
				id: "c",
				text: "SECURITE, PAN PAN, MAYDAY",
				correct: false,
			},
			{
				id: "d",
				text: "MAYDAY, SECURITE, PAN PAN",
				correct: false,
			},
		],
		explanation:
			"Stiska (MAYDAY) ima najvišjo prednost, nato nujnost (PAN PAN) in varnost (SECURITE). Redni pogovori so zadnji.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-014",
		area: "vhf-radio",
		lesson: "kanali-i-bdijenje",
		level: "B",
		type: "single",
		prompt:
			"Vpluješ v marino. Na katerem kanalu jo pokličeš in s kolikšno močjo?",
		options: [
			{
				id: "a",
				text: "Kanal 17, majhna moč (1 W)",
				correct: true,
			},
			{
				id: "b",
				text: "Kanal 16, polna moč (25 W)",
				correct: false,
			},
			{
				id: "c",
				text: "Kanal 70, polna moč",
				correct: false,
			},
			{
				id: "d",
				text: "Kanal 10, majhna moč",
				correct: false,
			},
		],
		explanation:
			"Marine in manjša pristanišča poslušajo kanal 17. Ker je razdalja majhna, uporabiš 1 W in ne motiš drugih postaj.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-015",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Kako črkuješ ime otoka HVAR?",
		options: [
			{
				id: "a",
				text: "Hotel, Victor, Alfa, Romeo",
				correct: true,
			},
			{
				id: "b",
				text: "Hotel, Whiskey, Alfa, Romeo",
				correct: false,
			},
			{
				id: "c",
				text: "Hotel, Victor, Alfa, Radio",
				correct: false,
			},
			{
				id: "d",
				text: "Havana, Victor, Amerika, Roma",
				correct: false,
			},
		],
		explanation:
			"H je Hotel, V Victor, A Alfa, R Romeo. Whiskey je beseda za črko W, Radio in imena mest pa niso v preglednici.",
		ruleRef: "Radijski pravilnik ITU, dodatek 14 (preglednica za črkovanje)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-016",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Katera beseda v preglednici za črkovanje označuje črko J?",
		options: [
			{
				id: "a",
				text: "Juliett (izgovor Džulijet)",
				correct: true,
			},
			{
				id: "b",
				text: "Yankee (izgovor Jenki)",
				correct: false,
			},
			{
				id: "c",
				text: "Uniform (izgovor Juniform)",
				correct: false,
			},
			{
				id: "d",
				text: "Jadran",
				correct: false,
			},
		],
		explanation:
			"Črka J je Juliett (izgovor Džulijet). Yankee (izgovor Jenki) je Y, Uniform (izgovor Juniform) pa U, čeprav se obe besedi izgovarjata z glasom j.",
		ruleRef: "Radijski pravilnik ITU, dodatek 14 (preglednica za črkovanje)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-017",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "single",
		prompt: "Klicni znak je 9A5306. Katero črkovanje je pravilno?",
		options: [
			{
				id: "a",
				text: "Nove, Alfa, Panta, Tera, Nada, Soksi",
				correct: true,
			},
			{
				id: "b",
				text: "Nove, Alfa, Panta, Tera, Okto, Soksi",
				correct: false,
			},
			{
				id: "c",
				text: "Nove, Alfa, Sete, Tera, Nada, Soksi",
				correct: false,
			},
			{
				id: "d",
				text: "Nove, Alfa, Panta, Biso, Nada, Sete",
				correct: false,
			},
		],
		explanation:
			"9 je nove, A Alfa, 5 panta, 3 tera, 0 nada, 6 soksi. Okto je 8, sete 7, biso pa 2.",
		ruleRef: "Radijski pravilnik ITU, dodatek 14 (preglednica za črkovanje)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-018",
		area: "vhf-radio",
		lesson: "sricanje",
		level: "B",
		type: "multi",
		prompt: "Kdaj je potrebno črkovanje?",
		options: [
			{
				id: "a",
				text: "Ko je slišnost slaba",
				correct: true,
			},
			{
				id: "b",
				text: "Ko izgovarjaš težko ime, kratico ali klicni znak",
				correct: true,
			},
			{
				id: "c",
				text: "Samo pri klicu MAYDAY, sicer nikoli",
				correct: false,
			},
			{
				id: "d",
				text: "Nikoli, saj vsi razumejo številke in črke",
				correct: false,
			},
		],
		explanation:
			"Črkuj, kadar te morda ne bodo prav razumeli, na primer pri slabi zvezi ali pri neznanih imenih, kraticah, številkah in klicnih znakih.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-019",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "V kateri situaciji oddaš MAYDAY?",
		options: [
			{
				id: "a",
				text: "Požar se širi in pripravljaš se na zapustitev čolna",
				correct: true,
			},
			{
				id: "b",
				text: "Motor se je pokvaril, čoln pa je varno zasidran",
				correct: false,
			},
			{
				id: "c",
				text: "V kanalu vidiš plavajoče deblo",
				correct: false,
			},
			{
				id: "d",
				text: "Potrebuješ privez v marini",
				correct: false,
			},
		],
		explanation:
			"MAYDAY je namenjen le neposredni življenjski nevarnosti za ljudi ali plovilo. Okvara motorja na varnem je PAN PAN, plavajoče deblo je SECURITE, privez pa redni klic.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-020",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "V kakšnem vrstnem redu začneš klic MAYDAY?",
		options: [
			{
				id: "a",
				text: "Trikrat MAYDAY, tukaj, trikrat ime čolna",
				correct: true,
			},
			{
				id: "b",
				text: "Ime čolna, položaj, enkrat MAYDAY",
				correct: false,
			},
			{
				id: "c",
				text: "Enkrat MAYDAY, nato takoj položaj",
				correct: false,
			},
			{
				id: "d",
				text: "Vsem postajam, nato trikrat PAN PAN",
				correct: false,
			},
		],
		explanation:
			"Klic začneš s trikratnim MAYDAY, besedo tukaj in trikratnim imenom čolna, ki mu sledi klicni znak. Nato oddaš sporočilo s položajem, nevarnostjo in potrebno pomočjo.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-021",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "multi",
		prompt: "Katere podatke mora vsebovati sporočilo v sili?",
		options: [
			{
				id: "a",
				text: "Ime ali klicni znak plovila",
				correct: true,
			},
			{
				id: "b",
				text: "Položaj",
				correct: true,
			},
			{
				id: "c",
				text: "Vrsto nevarnosti in potrebno pomoč",
				correct: true,
			},
			{
				id: "d",
				text: "Številko potrdila voditelja čolna",
				correct: false,
			},
		],
		explanation:
			"Reševalci morajo vedeti, kdo si, kje si, kaj se dogaja in kakšno pomoč potrebuješ. Koristno je tudi število oseb na čolnu. Številke potrdila ne potrebujejo.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-022",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt:
			"Vidiš rdečo raketo s padalom, na radiu pa se nihče ne oglasi. Kaj oddaš na kanalu 16?",
		options: [
			{
				id: "a",
				text: "MAYDAY RELAY s približnim položajem",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE",
				correct: false,
			},
			{
				id: "c",
				text: "Nič, to je naloga obalne postaje",
				correct: false,
			},
			{
				id: "d",
				text: "SEELONCE FEENEE",
				correct: false,
			},
		],
		explanation:
			"Rdeča raketa je signal v sili. Če se plovilo samo ne oglasi, v njegovem imenu oddaj MAYDAY RELAY in sporoči približni položaj in čas.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-023",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Kaj pomeni SEELONCE MAYDAY?",
		options: [
			{
				id: "a",
				text: "Na kanalu 16 velja radijski molk, dovoljen je le promet v zvezi s stisko",
				correct: true,
			},
			{
				id: "b",
				text: "Stiska je končana",
				correct: false,
			},
			{
				id: "c",
				text: "Plovilo v stiski se ne odziva več",
				correct: false,
			},
			{
				id: "d",
				text: "Vsi morajo preklopiti na kanal 70",
				correct: false,
			},
		],
		explanation:
			"Postaja, ki vodi reševanje, s tem drugim naroči, naj ne motijo kanala 16. Konec radijskega molka naznani s SEELONCE FEENEE.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-024",
		area: "vhf-radio",
		lesson: "mayday",
		level: "B",
		type: "single",
		prompt: "Z bližnjega plovila prejmeš MAYDAY. Kakšna je tvoja dolžnost?",
		options: [
			{
				id: "a",
				text: "Potrdiš sprejem, odpluješ na pomoč, sporočiš čas prihoda in obvestiš kapitanijo",
				correct: true,
			},
			{
				id: "b",
				text: "Klic samo vpišeš v radijski dnevnik",
				correct: false,
			},
			{
				id: "c",
				text: "Izključiš radio, da ne motiš",
				correct: false,
			},
			{
				id: "d",
				text: "Pomagaš le, če te plovilo pokliče po imenu",
				correct: false,
			},
		],
		explanation:
			"Voditelj, ki prejme MAYDAY, mora pomagati, če s tem ne ogroža svojega plovila in ljudi. Sporoči, da prihaja, in pove, kdaj bo prispel. Kapitanijo obvesti neposredno ali prek obalne postaje.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-025",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"Čoln je izgubil krmilo, vendar je stabilen in nihče ni poškodovan. Kateri signal uporabiš?",
		options: [
			{
				id: "a",
				text: "MAYDAY",
				correct: false,
			},
			{
				id: "b",
				text: "PAN PAN",
				correct: true,
			},
			{
				id: "c",
				text: "SECURITE",
				correct: false,
			},
			{
				id: "d",
				text: "Nobenega, pokličeš marino na kanalu 17",
				correct: false,
			},
		],
		explanation:
			"Izguba krmila je resna težava, pri kateri potrebuješ pomoč, ljudje pa niso v neposredni življenjski nevarnosti. Gre za nujnost, zato uporabi PAN PAN.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-026",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt: "Kako zaprosiš za zdravniški nasvet po radiu?",
		options: [
			{
				id: "a",
				text: "PAN PAN, nato MEDICO in opis osebe ter njenega stanja",
				correct: true,
			},
			{
				id: "b",
				text: "SECURITE MEDICO",
				correct: false,
			},
			{
				id: "c",
				text: "MAYDAY RELAY",
				correct: false,
			},
			{
				id: "d",
				text: "Redni klic na kanalu 17",
				correct: false,
			},
		],
		explanation:
			"Prošnja za zdravniški nasvet je nujna. Za PAN PAN dodaj MEDICO in na kratko opiši osebo (spol, starost) ter simptome.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-027",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "single",
		prompt:
			"Vidiš odtrgano bojo, ki plava na plovni poti. Kateri signal uporabiš?",
		options: [
			{
				id: "a",
				text: "SECURITE",
				correct: true,
			},
			{
				id: "b",
				text: "PAN PAN",
				correct: false,
			},
			{
				id: "c",
				text: "MAYDAY",
				correct: false,
			},
		],
		explanation:
			"Plavajoči predmet je nevaren za druge, vendar nihče ni v stiski. Gre za opozorilo za varnost plovbe, zato uporabi SECURITE.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-028",
		area: "vhf-radio",
		lesson: "pan-pan-i-securite",
		level: "B",
		type: "true-false",
		prompt:
			"SECURITE napoveš na kanalu 16, samo obvestilo pa oddaš na delovnem kanalu.",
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
			"Na kanalu 16 samo napovej opozorilo in povej, na katerem delovnem kanalu sledi sporočilo, da kanal 16 ostane prost. Podrobnosti, vključno s položajem in časom, sporoči na delovnem kanalu.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-029",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt: 'Kaj pomeni beseda "Sprejem" (OVER) na koncu povedi?',
		options: [
			{
				id: "a",
				text: "Moja oddaja je končana, zdaj govori ti",
				correct: true,
			},
			{
				id: "b",
				text: "Pogovor je končan, izključujem radio",
				correct: false,
			},
			{
				id: "c",
				text: "Prejel sem MAYDAY",
				correct: false,
			},
			{
				id: "d",
				text: "Preklopi na drug kanal",
				correct: false,
			},
		],
		explanation:
			"Na simpleksnem kanalu govori le ena stran naenkrat. S Sprejem (OVER) predaš besedo sogovorniku, s Konec (OUT) pa končaš pogovor.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-030",
		area: "vhf-radio",
		lesson: "rutinski-poziv",
		level: "B",
		type: "single",
		prompt: "Na kanalu 16 pokličeš drug čoln in ta se oglasi. Kaj sledi?",
		options: [
			{
				id: "a",
				text: "Dogovorita se za delovni kanal in na njem nadaljujeta pogovor",
				correct: true,
			},
			{
				id: "b",
				text: "Na kanalu 16 se pogovarjata, kolikor je treba",
				correct: false,
			},
			{
				id: "c",
				text: "Preklopita na kanal 70",
				correct: false,
			},
			{
				id: "d",
				text: "Prekineta zvezo in pošljeta SMS",
				correct: false,
			},
		],
		explanation:
			"Kanal 16 služi samo vzpostavitvi zveze. Pogovor takoj prestavi na delovni kanal, na primer kanal 72 za zvezo med plovili. Kanal 70 je za DSC in ne za govor.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 3,
		source: "original",
	},
	{
		id: "vhf-radio-031",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "Na katerem kanalu deluje DSC (digitalno selektivno klicanje)?",
		options: [
			{
				id: "a",
				text: "70",
				correct: true,
			},
			{
				id: "b",
				text: "16",
				correct: false,
			},
			{
				id: "c",
				text: "10",
				correct: false,
			},
			{
				id: "d",
				text: "17",
				correct: false,
			},
		],
		explanation:
			"DSC pošilja digitalne klice na kanalu 70, ki zato ni namenjen govoru. Po klicu DSC govoriš na kanalu 16 ali delovnem kanalu.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "vhf-radio-032",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "V katero območje GMDSS spada hrvaško morje?",
		options: [
			{
				id: "a",
				text: "A1, v dosegu obalnih postaj VHF",
				correct: true,
			},
			{
				id: "b",
				text: "A2, v dosegu postaj MF",
				correct: false,
			},
			{
				id: "c",
				text: "A3, satelitsko območje",
				correct: false,
			},
			{
				id: "d",
				text: "A4, polarna območja",
				correct: false,
			},
		],
		explanation:
			"Hrvaške obalne postaje pokrivajo hrvaško morje s postajami VHF, ki podpirajo DSC. Zato spada v območje A1.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-033",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt:
			"Čoln se potaplja, zato pritisneš tipko DSC DISTRESS. Kaj storiš takoj zatem?",
		options: [
			{
				id: "a",
				text: "Na kanalu 16 z glasom oddaš klic MAYDAY",
				correct: true,
			},
			{
				id: "b",
				text: "Izključiš radio, da prihraniš akumulator",
				correct: false,
			},
			{
				id: "c",
				text: "Preklopiš na kanal 70 in čakaš",
				correct: false,
			},
			{
				id: "d",
				text: "Oddaš SECURITE",
				correct: false,
			},
		],
		explanation:
			"Klic DSC samo opozori postaje in pošlje tvoj MMSI ter položaj. Podrobnosti sporočiš z glasom v klicu MAYDAY na kanalu 16.",
		ruleRef:
			"Radijski pravilnik ITU (postopki v sili, ob nujnosti in za varnost)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "vhf-radio-034",
		area: "vhf-radio",
		lesson: "dsc-i-gmdss",
		level: "B",
		type: "single",
		prompt: "Koliko števk ima številka MMSI in čemu služi?",
		options: [
			{
				id: "a",
				text: "Devet števk. Označuje postajo v sistemu DSC, prve tri števke pa označujejo državo",
				correct: true,
			},
			{
				id: "b",
				text: "Šest števk. To je številka vpisa čolna",
				correct: false,
			},
			{
				id: "c",
				text: "Štiri števke za 9A. To je klicni znak",
				correct: false,
			},
			{
				id: "d",
				text: "Dvanajst števk. To je serijska številka naprave",
				correct: false,
			},
		],
		explanation:
			"MMSI ima devet števk in enolično označuje radijsko postajo v sistemu DSC. Hrvaške številke se začnejo z 238.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 5",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
