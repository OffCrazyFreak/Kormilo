import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "karte-navigacija-001",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Kdo na Hrvaškem izdaja uradne pomorske karte?",
		options: [
			{
				id: "a",
				text: "Hrvatski hidrografski institut (HHI) v Splitu",
				correct: true,
			},
			{
				id: "b",
				text: "Plovput d.o.o.",
				correct: false,
			},
			{
				id: "c",
				text: "Pristaniška kapitanija",
				correct: false,
			},
			{
				id: "d",
				text: "Državni hidrometeorološki zavod",
				correct: false,
			},
		],
		explanation:
			"Karte, priročnike Peljar, Popis svjetala in Oglase za pomorce izdaja HHI iz Splita. Plovput postavlja in vzdržuje oznake in luči na morju.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-002",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Merilo karte je 1:100 000. Koliko v naravi meri 1 cm na karti?",
		options: [
			{
				id: "a",
				text: "100 m",
				correct: false,
			},
			{
				id: "b",
				text: "1 km",
				correct: true,
			},
			{
				id: "c",
				text: "10 km",
				correct: false,
			},
			{
				id: "d",
				text: "1 navtična milja",
				correct: false,
			},
		],
		explanation: "1 cm na karti je 100 000 cm v naravi, torej 1000 m ali 1 km.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-003",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Katera karta prikazuje največ podrobnosti?",
		options: [
			{
				id: "a",
				text: "Karta v merilu 1:1 000 000",
				correct: false,
			},
			{
				id: "b",
				text: "Karta v merilu 1:300 000",
				correct: false,
			},
			{
				id: "c",
				text: "Karta v merilu 1:100 000",
				correct: false,
			},
			{
				id: "d",
				text: "Načrt pristanišča v merilu 1:5 000",
				correct: true,
			},
		],
		explanation:
			"Manjše ko je število za dvopičjem, večje je merilo karte. Zajema manjše območje in ima več podrobnosti. Načrti pristanišč imajo največje merilo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-004",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Kaj na karti pomeni pikčast krog s križcem na sredini?",
		options: [
			{
				id: "a",
				text: "Podvodna skala neznane globine, nevarna za plovbo",
				correct: true,
			},
			{
				id: "b",
				text: "Sidrišče",
				correct: false,
			},
			{
				id: "c",
				text: "Območje prepovedi ribolova",
				correct: false,
			},
			{
				id: "d",
				text: "Mesto, kjer je položen podmorski kabel",
				correct: false,
			},
		],
		explanation:
			"Pikčast krog s križcem označuje podvodno skalo neznane globine, nevarno za plovbo. S čolnom jo obpluj v širokem loku.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-005",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "multi",
		prompt:
			"Katere oznake vrste dna na karti kažejo, da je dno primerno za sidranje?",
		options: [
			{
				id: "a",
				text: "M (blato)",
				correct: true,
			},
			{
				id: "b",
				text: "P (pesek)",
				correct: true,
			},
			{
				id: "c",
				text: "K (kamen)",
				correct: false,
			},
			{
				id: "d",
				text: "Čer (skala)",
				correct: false,
			},
		],
		explanation:
			"V blato in pesek se sidro dobro zarije in drži. Na kamnu ali čeri drsi ali se zatakne, zato ga težko dvigneš.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-006",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"Karto imaš že nekaj let in vmes je ni nihče popravljal. Kaj velja?",
		options: [
			{
				id: "a",
				text: "Uporabiš jo lahko, ker se morje in obala ne spreminjata",
				correct: false,
			},
			{
				id: "b",
				text: "Nezanesljiva je, dokler je ne popraviš po Oglasih za pomorce",
				correct: true,
			},
			{
				id: "c",
				text: "Velja samo za dnevno plovbo",
				correct: false,
			},
			{
				id: "d",
				text: "Velja, če je merilo večje od 1:100 000",
				correct: false,
			},
		],
		explanation:
			"Luči, boje, kabli in valobrani se spreminjajo. Za plovbo uporabi karto, ki je popravljena po Oglasih za pomorce (OZP).",
		ruleRef: "Oglasi za pomorce, HHI",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-007",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: 'Na karti ob zalivu piše "V pl". Kaj to pomeni?',
		options: [
			{
				id: "a",
				text: "Glej načrt: za ta kraj obstaja prikaz v večjem merilu",
				correct: true,
			},
			{
				id: "b",
				text: "Visoka plima: mesto je ob oseki plitvo",
				correct: false,
			},
			{
				id: "c",
				text: "Privezi za plovila",
				correct: false,
			},
			{
				id: "d",
				text: "Vojaško območje, plovba prepovedana",
				correct: false,
			},
		],
		explanation:
			'"V pl" napotuje na načrt, podrobnejši prikaz manjšega območja (pristanišča, prehoda ali zaliva). Če ob kratici stoji številka, je to številka načrta, ki ga potrebuješ.',
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-008",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Kaj na pomorski karti označuje vijugasta škrlatno rdeča (magenta) črta v morju?",
		options: [
			{
				id: "a",
				text: "Trajektno linijo",
				correct: false,
			},
			{
				id: "b",
				text: "Podmorski kabel",
				correct: true,
			},
			{
				id: "c",
				text: "Mejo teritorialnega morja",
				correct: false,
			},
			{
				id: "d",
				text: "Priporočeno pot za manjše čolne",
				correct: false,
			},
		],
		explanation:
			"Vijugasta črta v barvi magenta označuje podmorski kabel (elektrika, telefon). Podmorski cevovod je označen s črtkano črto v isti barvi in napisom, na primer Oil ali Gas.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-009",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Kaj je prepovedano na mestu, kjer je na karti vrisan podmorski kabel ali cevovod?",
		options: [
			{
				id: "a",
				text: "Plovba ponoči",
				correct: false,
			},
			{
				id: "b",
				text: "Kopanje in potapljanje",
				correct: false,
			},
			{
				id: "c",
				text: "Sidranje in ribolov z vlečno mrežo",
				correct: true,
			},
			{
				id: "d",
				text: "Plovba s hitrostjo nad 5 vozlov",
				correct: false,
			},
		],
		explanation:
			"Sidro ali vlečna mreža se lahko zatakne ob napeljavo na dnu in jo poškoduje. Zato so tam prepovedani sidranje, ribolov z vlečno mrežo in podobna dejanja.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-010",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"Na obali vidiš belo tablo z narisanim črnim sidrom, obrnjenim na glavo. Kaj pomeni?",
		options: [
			{
				id: "a",
				text: "Tu je sidrišče",
				correct: false,
			},
			{
				id: "b",
				text: "Sidranje je prepovedano, tu se začne podmorska napeljava",
				correct: true,
			},
			{
				id: "c",
				text: "Privezišče za čolne",
				correct: false,
			},
			{
				id: "d",
				text: "Mesto za oskrbo z gorivom",
				correct: false,
			},
		],
		explanation:
			"Na vsakem koncu podmorskega kabla ali cevovoda stoji bela tabla s črnim sidrom, obrnjenim na glavo. Vidi se z morja in pomeni prepoved sidranja.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-011",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt: "Kaj na karti pomeni sidro s plamenom v črtkanem okvirju?",
		options: [
			{
				id: "a",
				text: "Sidrišče za ladje, ki prevažajo nevarni tovor",
				correct: true,
			},
			{
				id: "b",
				text: "Sidrišče samo za čolne",
				correct: false,
			},
			{
				id: "c",
				text: "Prepoved sidranja",
				correct: false,
			},
			{
				id: "d",
				text: "Sidrišče med burjo",
				correct: false,
			},
		],
		explanation:
			"Sidro in plamen v črtkanem okvirju označujeta sidrišče za ladje z nevarnim tovorom. Samo sidro v okvirju označuje območje sidrišča, črno pokončno sidro označuje sidrišče in prečrtano sidro prepoved sidranja.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-012",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "true-false",
		prompt: "Črno pokončno sidro v morju na karti označuje prepoved sidranja.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Črno pokončno sidro označuje sidrišče, kjer je sidranje dovoljeno. Prepoved sidranja na karti označuje prečrtano sidro.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-013",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Koliko metrov meri ena navtična milja?",
		options: [
			{
				id: "a",
				text: "1000 m",
				correct: false,
			},
			{
				id: "b",
				text: "1609 m",
				correct: false,
			},
			{
				id: "c",
				text: "1852 m",
				correct: true,
			},
			{
				id: "d",
				text: "1952 m",
				correct: false,
			},
		],
		explanation:
			"Navtična milja meri 1852 m in je enaka eni minuti geografske širine. Kopenska (angleška) milja meri 1609 m.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-014",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Kje na karti odčitaš razdaljo, ki jo izmeriš s šestilom?",
		options: [
			{
				id: "a",
				text: "Na skali geografske širine ob levem ali desnem robu karte",
				correct: true,
			},
			{
				id: "b",
				text: "Na skali geografske dolžine ob zgornjem ali spodnjem robu karte",
				correct: false,
			},
			{
				id: "c",
				text: "Na kompasni roži",
				correct: false,
			},
			{
				id: "d",
				text: "Z ravnilom v centimetrih, ki jih preračunaš po merilu",
				correct: false,
			},
		],
		explanation:
			"Ena minuta širine je ena navtična milja, zato razmik šestila prenesi na stransko skalo širine in odčitaj milje in kable.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-015",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Zakaj razdalje ne meriš na skali geografske dolžine?",
		options: [
			{
				id: "a",
				text: "Ker je skala dolžine v kilometrih",
				correct: false,
			},
			{
				id: "b",
				text: "Ker minuta dolžine ni enaka milji in se krajša proti poloma",
				correct: true,
			},
			{
				id: "c",
				text: "Ker je skala dolžine namenjena samo merjenju globine",
				correct: false,
			},
			{
				id: "d",
				text: "Lahko jo meriš, obe skali data enak rezultat",
				correct: false,
			},
		],
		explanation:
			"Poldnevniki se proti poloma približujejo, zato je minuta dolžine na Jadranu krajša od milje. Minuta širine pa je vedno ena milja.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-016",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Čoln je v 3 urah preplul 18 navtičnih milj. Kolikšna je njegova povprečna hitrost?",
		options: [
			{
				id: "a",
				text: "3 vozli",
				correct: false,
			},
			{
				id: "b",
				text: "6 vozlov",
				correct: true,
			},
			{
				id: "c",
				text: "9 vozlov",
				correct: false,
			},
			{
				id: "d",
				text: "54 vozlov",
				correct: false,
			},
		],
		explanation:
			"Hitrost je pot, deljena s časom. 18 milj v 3 urah je 6 milj na uro ali 6 vozlov.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-017",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Do pristanišča imaš 15 navtičnih milj in pluješ s hitrostjo 6 vozlov. Koliko časa potrebuješ?",
		options: [
			{
				id: "a",
				text: "1 uro in 30 minut",
				correct: false,
			},
			{
				id: "b",
				text: "2 uri in 15 minut",
				correct: false,
			},
			{
				id: "c",
				text: "2 uri in 30 minut",
				correct: true,
			},
			{
				id: "d",
				text: "3 ure",
				correct: false,
			},
		],
		explanation:
			"Čas je pot, deljena s hitrostjo: 15 / 6 = 2,5 ure, torej 2 uri in 30 minut.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-018",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "true-false",
		prompt:
			"Vsaka točka na Jadranu ima severno geografsko širino (N) in vzhodno geografsko dolžino (E).",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: true,
			},
			{
				id: "f",
				text: "Napačno",
				correct: false,
			},
		],
		explanation:
			"Jadran je severno od ekvatorja in vzhodno od Greenwicha, zato je širina vedno N, dolžina pa vedno E.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-019",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Razmik šestila na skali širine sega od 43° 10,0' do 43° 14,5'. Kolikšna je razdalja?",
		options: [
			{
				id: "a",
				text: "0,45 navtične milje",
				correct: false,
			},
			{
				id: "b",
				text: "4,5 navtične milje",
				correct: true,
			},
			{
				id: "c",
				text: "4,5 kilometra",
				correct: false,
			},
			{
				id: "d",
				text: "45 navtičnih milj",
				correct: false,
			},
		],
		explanation:
			"Razlika je 4,5 minute širine. Vsaka minuta širine je ena milja, zato je razdalja 4,5 milje (4 milje in 5 kablov).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-020",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Kaj je kurz ladje?",
		options: [
			{
				id: "a",
				text: "Kot med poldnevnikom (smerjo severa) in vzdolžnico ladje, merjen v smeri urnega kazalca",
				correct: true,
			},
			{
				id: "b",
				text: "Kot med vzdolžnico ladje in smerjo proti izbranemu objektu",
				correct: false,
			},
			{
				id: "c",
				text: "Razdalja od izhodiščnega do ciljnega pristanišča",
				correct: false,
			},
			{
				id: "d",
				text: "Kot med smerjo vetra in premcem",
				correct: false,
			},
		],
		explanation:
			"Kurz je smer plovbe ladje, izražena kot kot od severa do premca, od 0 do 360 stopinj v smeri urnega kazalca.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-021",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Pluješ v kurzu 135°. Proti kateri strani neba pluje čoln?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "course",
				trueCourse: 135,
			},
		},
		options: [
			{
				id: "a",
				text: "Proti severovzhodu (NE)",
				correct: false,
			},
			{
				id: "b",
				text: "Proti jugovzhodu (SE)",
				correct: true,
			},
			{
				id: "c",
				text: "Proti jugozahodu (SW)",
				correct: false,
			},
			{
				id: "d",
				text: "Proti severozahodu (NW)",
				correct: false,
			},
		],
		explanation:
			"135° je v drugem kvadrantu (od 90° do 180°), natanko med vzhodom in jugom, torej na jugovzhodu.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-022",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Kako na karti odčitaš kurz med dvema točkama?",
		options: [
			{
				id: "a",
				text: "S šestilom izmeriš razdaljo in jo odčitaš na skali širine",
				correct: false,
			},
			{
				id: "b",
				text: "Z enim trikotnikom prekriješ črto kurza, ob drugem ga pomakneš do središča rože in kot odčitaš na robu rože",
				correct: true,
			},
			{
				id: "c",
				text: "Odčitaš ga na skali geografske dolžine",
				correct: false,
			},
			{
				id: "d",
				text: "Kurz lahko odčitaš samo s kompasa, na karti pa ne",
				correct: false,
			},
		],
		explanation:
			"Z dvema navigacijskima trikotnikoma črto kurza vzporedno premakneš do najbližje rože. Na njenem robu odčitaš kot v stopinjah.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-023",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: 'Kaj pomenita izraza "severni veter" in "severni tok"?',
		options: [
			{
				id: "a",
				text: "Oba prihajata s severa",
				correct: false,
			},
			{
				id: "b",
				text: "Oba potekata proti severu",
				correct: false,
			},
			{
				id: "c",
				text: "Veter piha s severa, tok pa teče proti severu",
				correct: true,
			},
			{
				id: "d",
				text: "Veter piha proti severu, tok pa prihaja s severa",
				correct: false,
			},
		],
		explanation:
			"Veter dobi ime po smeri, iz katere prihaja, tok pa po smeri, v katero teče. Pri istem imenu se smeri zato razlikujeta za 180°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-024",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "Kaj je azimut?",
		options: [
			{
				id: "a",
				text: "Kot od severa do smeri proti izbranemu objektu, merjen v smeri urnega kazalca",
				correct: true,
			},
			{
				id: "b",
				text: "Kot med premcem in krmo",
				correct: false,
			},
			{
				id: "c",
				text: "Višina objekta nad morjem",
				correct: false,
			},
			{
				id: "d",
				text: "Razlika med pravim in kompasnim kurzom",
				correct: false,
			},
		],
		explanation:
			"Azimut je smer proti objektu (svetilniku, rtu ali cerkvi), merjena od severa. Kurz je smer tvojega premca.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-025",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Pluješ v kurzu 090° (proti vzhodu) in s severa piha močan veter. Kaj se zgodi, če kurza ne popraviš?",
		options: [
			{
				id: "a",
				text: "Veter te bo zanašal proti jugu",
				correct: true,
			},
			{
				id: "b",
				text: "Veter te bo zanašal proti severu",
				correct: false,
			},
			{
				id: "c",
				text: "Samo upočasniš",
				correct: false,
			},
			{
				id: "d",
				text: "Samo pospešiš",
				correct: false,
			},
		],
		explanation:
			"Veter z boka potiska čoln vstran v smeri, v katero piha. Severni veter piha proti jugu in te zato zanaša južno od črte kurza.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-026",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"Od točke A do točke B pluješ v kurzu 045°. V katerem kurzu se vrneš iz B v A?",
		options: [
			{
				id: "a",
				text: "135°",
				correct: false,
			},
			{
				id: "b",
				text: "225°",
				correct: true,
			},
			{
				id: "c",
				text: "315°",
				correct: false,
			},
			{
				id: "d",
				text: "045°",
				correct: false,
			},
		],
		explanation:
			"Povratni kurz je nasproten in se razlikuje za 180°: 45 + 180 = 225°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-027",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Kaj je variacija?",
		options: [
			{
				id: "a",
				text: "Odklon igle kompasa zaradi Zemljinega magnetizma, razlika med pravim in magnetnim severom",
				correct: true,
			},
			{
				id: "b",
				text: "Odklon igle kompasa zaradi železa in elektrike na istem čolnu",
				correct: false,
			},
			{
				id: "c",
				text: "Napaka zaradi zibanja čolna",
				correct: false,
			},
			{
				id: "d",
				text: "Razlika med kurzom in azimutom",
				correct: false,
			},
		],
		explanation:
			"Variacijo povzroča Zemlja, saj magnetni sever ni na istem mestu kot pravi (geografski) sever. Vpisana je ob roži na karti.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-028",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "Kaj povzroča deviacijo kompasa?",
		options: [
			{
				id: "a",
				text: "Zemljino magnetno polje",
				correct: false,
			},
			{
				id: "b",
				text: "Magnetizem čolna (motor, železo, elektrika)",
				correct: true,
			},
			{
				id: "c",
				text: "Morski tokovi",
				correct: false,
			},
			{
				id: "d",
				text: "Temperatura tekočine v ohišju",
				correct: false,
			},
		],
		explanation:
			"Deviacija je odklon zaradi magnetnih mas in električnih tokov na plovilu. Spreminja se s kurzom, zato za plovilo izdelamo tabelo deviacije.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-029",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt:
			"Pravi kurz s karte je 090°. Variacija je +3° (vzhodna), deviacija v tem kurzu pa -2° (zahodna). Kateri kompasni kurz držiš?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "variation-deviation",
				trueCourse: 90,
				variation: 3,
				deviation: -2,
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "085°",
				correct: false,
			},
			{
				id: "b",
				text: "089°",
				correct: true,
			},
			{
				id: "c",
				text: "091°",
				correct: false,
			},
			{
				id: "d",
				text: "095°",
				correct: false,
			},
		],
		explanation:
			"Od pravega kurza odšteješ variacijo: 90 - 3 = 87° (magnetni). Nato odšteješ deviacijo: 87 - (-2) = 89° (kompasni).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-030",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "true-false",
		prompt: "Deviacija kompasa je enaka v vseh kurzih.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Ko plovilo zavija, se položaj njegovih magnetnih mas glede na iglo spreminja, zato se spreminja tudi deviacija. Tabela deviacije ima zato vrednost za vsak kurz.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-031",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "multi",
		prompt: "Katerih predmetov ne smeš pustiti ob magnetnem kompasu?",
		options: [
			{
				id: "a",
				text: "Mobilnega telefona",
				correct: true,
			},
			{
				id: "b",
				text: "Jeklenega orodja (ključa, izvijača)",
				correct: true,
			},
			{
				id: "c",
				text: "Plastične steklenice vode",
				correct: false,
			},
			{
				id: "d",
				text: "Bombažne brisače",
				correct: false,
			},
		],
		explanation:
			"Železo, magneti in elektronika (na primer zvočniki v telefonu) odklanjajo iglo in povzročajo dodatno deviacijo. Plastika in tkanina na kompas ne vplivata.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-032",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Hkrati izmeriš azimuta do dveh znanih objektov, vrisanih na karti. Kje je tvoj položaj?",
		options: [
			{
				id: "a",
				text: "V presečišču obeh črt azimuta",
				correct: true,
			},
			{
				id: "b",
				text: "Na polovici razdalje med objektoma",
				correct: false,
			},
			{
				id: "c",
				text: "Pri bližjem objektu",
				correct: false,
			},
			{
				id: "d",
				text: "Na črti kurza, eno miljo od obale",
				correct: false,
			},
		],
		explanation:
			"Vsaka črta azimuta poteka skozi tvoj položaj. Čoln je na obeh črtah hkrati samo v njunem presečišču.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-033",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"Svetilnik je ob 10:00 pod premčnim kotom 45°, ob 10:30 pa točno ob boku (90°). Pluješ z 8 vozli. Kako daleč od svetilnika si ob 10:30?",
		options: [
			{
				id: "a",
				text: "2 navtični milji",
				correct: false,
			},
			{
				id: "b",
				text: "4 navtične milje",
				correct: true,
			},
			{
				id: "c",
				text: "8 navtičnih milj",
				correct: false,
			},
			{
				id: "d",
				text: "Brez radarja tega ne moreš določiti",
				correct: false,
			},
		],
		explanation:
			"Po pravilu 45° in 90° je pot med opazovanjema enaka razdalji do objekta, ko je ta ob boku. V pol ure pri 8 vozlih prepluješ 4 milje.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-034",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt: "Kako določiš sešteti položaj?",
		options: [
			{
				id: "a",
				text: "Iz dveh sočasnih azimutov",
				correct: false,
			},
			{
				id: "b",
				text: "Iz znanega kurza, hitrosti in časa od zadnjega zanesljivega položaja",
				correct: true,
			},
			{
				id: "c",
				text: "Samo z napravo GPS",
				correct: false,
			},
			{
				id: "d",
				text: "Iz globine, odčitane z globinomera",
				correct: false,
			},
		],
		explanation:
			"Sešteti položaj izračunaš tako, da od zadnje zanesljive točke vrišeš kurz in razdaljo (hitrost krat čas). Ko upoštevaš še veter in tok, dobiš ocenjeni položaj.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-035",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "true-false",
		prompt:
			"Azimut, izmerjen z magnetnim kompasom, lahko takoj vrišeš na karto brez popravka.",
		options: [
			{
				id: "t",
				text: "Pravilno",
				correct: false,
			},
			{
				id: "f",
				text: "Napačno",
				correct: true,
			},
		],
		explanation:
			"Karta je usmerjena proti pravemu severu. Kompasni azimut najprej popraviš za deviacijo in variacijo ter ga nato vrišeš.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-036",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt: "Kako globinomer (ehosonder) določi globino?",
		options: [
			{
				id: "a",
				text: "Meri vodni tlak na dnu čolna",
				correct: false,
			},
			{
				id: "b",
				text: "Odda ultrazvočni impulz in izmeri čas do vrnitve odmeva z dna",
				correct: true,
			},
			{
				id: "c",
				text: "Globino odčita s satelita",
				correct: false,
			},
			{
				id: "d",
				text: "Spušča utež na vrvi",
				correct: false,
			},
		],
		explanation:
			"Naprava izmeri čas potovanja impulza do dna in nazaj, ga deli z dva in pomnoži s hitrostjo zvoka v vodi (približno 1500 m/s). Pokaže globino pod kobilico ali sondo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-037",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt:
			"Tok ti teče v premec s hitrostjo 2 vozlov. Merilnik hitrosti skozi vodo kaže 6 vozlov. Kolikšno hitrost čez dno kaže GPS?",
		options: [
			{
				id: "a",
				text: "4 vozle",
				correct: true,
			},
			{
				id: "b",
				text: "6 vozlov",
				correct: false,
			},
			{
				id: "c",
				text: "8 vozlov",
				correct: false,
			},
			{
				id: "d",
				text: "2 vozla",
				correct: false,
			},
		],
		explanation:
			"Hitrost toka v premec odšteješ: 6 - 2 = 4 vozle čez dno. Merilnik hitrosti skozi vodo ne upošteva toka, GPS pa ga.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-038",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"V kateri publikaciji poiščeš opis pristanišča, sidrišča, navodila za vplutje in podatke o oskrbi z gorivom?",
		options: [
			{
				id: "a",
				text: "V Peljarju",
				correct: true,
			},
			{
				id: "b",
				text: "V priročniku Tablice morskih mijena",
				correct: false,
			},
			{
				id: "c",
				text: "V Radio-službi",
				correct: false,
			},
			{
				id: "d",
				text: "V Katalogu pomorskih karata",
				correct: false,
			},
		],
		explanation:
			"Peljar (Peljar Jadranskog mora ali Peljar za male brodove) je vodnik po pristaniščih, zalivih, kanalih in sidriščih z navodili za plovbo in oskrbo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-039",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt: "Kje najdeš višino, domet, barvo in sektorje svetilnika?",
		options: [
			{
				id: "a",
				text: "V priročniku Popis svjetala i signala za maglu",
				correct: true,
			},
			{
				id: "b",
				text: "V Oglasih za pomorce",
				correct: false,
			},
			{
				id: "c",
				text: "V Radio-službi",
				correct: false,
			},
			{
				id: "d",
				text: "V priročniku Tablice morskih mijena",
				correct: false,
			},
		],
		explanation:
			"Popis svjetala i signala za maglu za vsako luč navaja številko, položaj, višino, barvo, periodo, domet, sektorje in zvočni signal za meglo, če ga ima.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-040",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt: "Čemu so namenjeni Oglasi za pomorce (OZP)?",
		options: [
			{
				id: "a",
				text: "Prodaji in najemu čolnov",
				correct: false,
			},
			{
				id: "b",
				text: "Popravkom kart in priročnikov, na primer zaradi nove ali ugasnjene luči ali nove boje",
				correct: true,
			},
			{
				id: "c",
				text: "Vremenski napovedi za Jadran",
				correct: false,
			},
			{
				id: "d",
				text: "Seznamu izpitnih rokov pri pristaniških kapitanijah",
				correct: false,
			},
		],
		explanation:
			"OZP izhajajo redno, vsak mesec, in sporočajo spremembe: nove ali ugasnjene luči, napeljave, boje in valobrane. Popravki so lahko začasni ali trajni.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-041",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Kaj na pomorski karti pomenijo številke v morju?",
		options: [
			{
				id: "a",
				text: "Globine morja",
				correct: true,
			},
			{
				id: "b",
				text: "Višine valov",
				correct: false,
			},
			{
				id: "c",
				text: "Razdalje v navtičnih miljah",
				correct: false,
			},
			{
				id: "d",
				text: "Jakost morskega toka",
				correct: false,
			},
		],
		explanation:
			"Številke v morju pomenijo globino, številke na kopnem pa višino. Ob globinah so pogosto črke, ki označujejo vrsto dna.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-042",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "V kateri enoti so globine na karti in kje to preveriš?",
		options: [
			{
				id: "a",
				text: "V metrih, kar piše v glavi karte",
				correct: true,
			},
			{
				id: "b",
				text: "V navtičnih miljah, kar piše v glavi karte",
				correct: false,
			},
			{
				id: "c",
				text: "V metrih, kar piše ob vsaki številki",
				correct: false,
			},
			{
				id: "d",
				text: "V čevljih, kar piše na skali geografske širine",
				correct: false,
			},
		],
		explanation:
			"Globine so v metrih, enota pa je zapisana v glavi karte ob naslovu. Pred odčitavanjem globin vedno preveri glavo karte.",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
