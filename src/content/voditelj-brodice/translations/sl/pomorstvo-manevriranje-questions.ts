import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "pomorstvo-manevriranje-001",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Po čem najlažje prepoznaš čoln tipa pasara?",
		options: [
			{
				id: "a",
				text: "Ima ravno odrezano krmo (krmno zrcalo)",
				correct: true,
			},
			{
				id: "b",
				text: "Ima ravno dno in ravno krmo",
				correct: false,
			},
			{
				id: "c",
				text: "Ima dva trupa",
				correct: false,
			},
			{
				id: "d",
				text: "Ima koničasto krmo, podobno premcu",
				correct: false,
			},
		],
		explanation:
			"Pasara ima koničast premec in ravno odrezano krmo, imenovano krmno zrcalo. Gajeta in leut imata koničasto krmo, batana pa ravno dno.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-002",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Kateri tradicionalni čoln ima ravno dno in ravno krmo?",
		options: [
			{
				id: "a",
				text: "Gajeta",
				correct: false,
			},
			{
				id: "b",
				text: "Batana",
				correct: true,
			},
			{
				id: "c",
				text: "Leut",
				correct: false,
			},
			{
				id: "d",
				text: "Guc",
				correct: false,
			},
		],
		explanation:
			"Batana je majhen ribiški čoln z ravnim dnom in ravno krmo. Gajeta, guc in leut imajo koničast premec in krmo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-003",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Kako se guc razlikuje od gajete?",
		options: [
			{
				id: "a",
				text: "Je ožji",
				correct: true,
			},
			{
				id: "b",
				text: "Ima krmno zrcalo",
				correct: false,
			},
			{
				id: "c",
				text: "Ima ravno dno",
				correct: false,
			},
			{
				id: "d",
				text: "Vedno je iz stekloplastike",
				correct: false,
			},
		],
		explanation:
			"Guc je po obliki zelo podoben gajeti. Ima koničast premec in krmo, vendar je ožji.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-004",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Iz katerih materialov so danes najpogosteje izdelani čolni?",
		options: [
			{
				id: "a",
				text: "Iz stekloplastike in lesa",
				correct: true,
			},
			{
				id: "b",
				text: "Iz jekla in betona",
				correct: false,
			},
			{
				id: "c",
				text: "Samo iz aluminija",
				correct: false,
			},
			{
				id: "d",
				text: "Samo iz gume",
				correct: false,
			},
		],
		explanation:
			"Najpogostejša sta stekloplastika in les. Manjši čolni so lahko tudi iz gume, uporabljajo pa še aluminij, jeklo in vezano ploščo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-005",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Kaj je ugrez čolna?",
		options: [
			{
				id: "a",
				text: "Navpična razdalja od kobilice do vodne črte",
				correct: true,
			},
			{
				id: "b",
				text: "Razdalja od palube do vodne črte",
				correct: false,
			},
			{
				id: "c",
				text: "Največja širina čolna",
				correct: false,
			},
			{
				id: "d",
				text: "Teža čolna s tovorom",
				correct: false,
			},
		],
		explanation:
			"Ugrez pove, koliko je čoln potopljen. Meri se od kobilice do vodne črte in določa, v kako plitvi vodi smeš pluti.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-006",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Kako izmeriš dolžino trupa čolna?",
		options: [
			{
				id: "a",
				text: "Od skrajne točke premca do skrajne točke krme na trupu, brez krmila in kosnika",
				correct: true,
			},
			{
				id: "b",
				text: "Po vodni črti",
				correct: false,
			},
			{
				id: "c",
				text: "Od kobilice do palube",
				correct: false,
			},
		],
		explanation:
			"Dolžina trupa je razdalja med skrajno točko premca in skrajno točko krme samega trupa. Krmila, kosnika in krmnih ploščadi ne upoštevaš (Pravilnik NN 13/20).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-007",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Kako pravilno razporediš tovor na čolnu?",
		options: [
			{
				id: "a",
				text: "Težje predmete namestiš nizko, enakomerno in jih pritrdiš",
				correct: true,
			},
			{
				id: "b",
				text: "Težje predmete namestiš visoko, da so lažje dosegljivi",
				correct: false,
			},
			{
				id: "c",
				text: "Vse na premec, da čoln hitreje glisira",
				correct: false,
			},
			{
				id: "d",
				text: "Na en bok, da posadka sedi na drugem",
				correct: false,
			},
		],
		explanation:
			"Težišče naj bo nizko in na sredini. Težji tovor namesti nizko in enakomerno po dolžini in širini ter ga pritrdi, da ne drsi.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-008",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt:
			"Kaj najpogosteje ogroža stabilnost majhnega čolna za šport in razvedrilo?",
		options: [
			{
				id: "a",
				text: "Nepravilna razporeditev ljudi na čolnu",
				correct: true,
			},
			{
				id: "b",
				text: "Preveč goriva v rezervoarju",
				correct: false,
			},
			{
				id: "c",
				text: "Plovba z majhno hitrostjo",
				correct: false,
			},
			{
				id: "d",
				text: "Barva trupa",
				correct: false,
			},
		],
		explanation:
			"Na majhnem čolnu so ljudje najtežji in najbolj premičen tovor. Če se vsi premaknejo na eno stran ali vstanejo, se čoln zlahka nagne ali prevrne.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-009",
		area: "pomorstvo-manevriranje",
		lesson: "konopi",
		level: "common",
		type: "true-false",
		prompt: "Vrv z vidno pretrganimi vlakni je treba zamenjati.",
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
			"Pretrgana vlakna pomenijo, da je vrv oslabljena in lahko poči ravno takrat, ko jo najbolj potrebuješ. Tako vrv zamenjaj.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-010",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"S katerim vozlom narediš zanko na koncu vrvi, ki se pod obremenitvijo ne zategne?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "pasnjak",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Bowline (pašnjak)",
				correct: true,
			},
			{
				id: "b",
				text: "Ravni vozel",
				correct: false,
			},
			{
				id: "c",
				text: "Osmičen vozel",
				correct: false,
			},
			{
				id: "d",
				text: "Clove hitch (vrzni uzao)",
				correct: false,
			},
		],
		explanation:
			"Bowline (pašnjak) naredi trdno zanko, ki ne drsi, se ne zateguje in se zlahka razveže. Uporablja se za privez na bitvo in reševanje osebe iz morja.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-011",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "S katerim vozlom povežeš dve enako debeli vrvi?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "muski",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Z ravnim vozlom",
				correct: true,
			},
			{
				id: "b",
				text: "S clove hitch (vrzni uzao)",
				correct: false,
			},
			{
				id: "c",
				text: "S sidrnim vozlom",
				correct: false,
			},
			{
				id: "d",
				text: "Z osmičnim vozlom",
				correct: false,
			},
		],
		explanation:
			"Ravni vozel poveže dve enako debeli vrvi. Za različno debeli vrvi je primernejši tkalski vozel.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-012",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Tanko vrv moraš povezati z veliko debelejšo. Kateri vozel izbereš?",
		options: [
			{
				id: "a",
				text: "Tkalski vozel",
				correct: true,
			},
			{
				id: "b",
				text: "Ravni vozel",
				correct: false,
			},
			{
				id: "c",
				text: "Clove hitch (vrzni uzao)",
				correct: false,
			},
			{
				id: "d",
				text: "Osmični vozel",
				correct: false,
			},
		],
		explanation:
			"Tkalski vozel drži tudi različno debeli vrvi. Ravni vozel v tem primeru zlahka popusti.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-013",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "S katerim vozlom hitro obesiš bokobran na ograjo?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "vrzni",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "S clove hitch (vrzni uzao)",
				correct: true,
			},
			{
				id: "b",
				text: "S tkalskim vozlom",
				correct: false,
			},
			{
				id: "c",
				text: "Z ravnim vozlom",
				correct: false,
			},
			{
				id: "d",
				text: "S sidrnim vozlom",
				correct: false,
			},
		],
		explanation:
			"Clove hitch (vrzni uzao) hitro zavežeš okoli stebra, ograje ali bitve in ga zlahka prilagodiš, zato je uporaben za bokobrane.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-014",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Čemu služi osmični vozel?",
		options: [
			{
				id: "a",
				text: "Odebeli konec vrvi, da ne zdrsne skozi luknjo ali škripec",
				correct: true,
			},
			{
				id: "b",
				text: "Poveže dve vrvi",
				correct: false,
			},
			{
				id: "c",
				text: "Priveže vrv na sidro",
				correct: false,
			},
			{
				id: "d",
				text: "Skrajša vrv brez rezanja",
				correct: false,
			},
		],
		explanation:
			"Osmični vozel zavežeš na samem koncu vrvi. Preprečuje, da bi konec zdrsnil skozi luknjo, škripec ali uho.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-015",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Čoln z enim desnosučnim propelerjem pluje vzvratno. Kam zanese krmo?",
		options: [
			{
				id: "a",
				text: "V levo",
				correct: true,
			},
			{
				id: "b",
				text: "V desno",
				correct: false,
			},
			{
				id: "c",
				text: "Nikam, pluje naravnost nazaj",
				correct: false,
			},
		],
		explanation:
			"Desnosučni propeler pri vzvratni plovbi potisne krmo v levo. Levosučni jo potisne v desno.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-016",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"S katerim bokom je lažje pristati s čolnom z desnosučnim propelerjem?",
		options: [
			{
				id: "a",
				text: "Z levim bokom",
				correct: true,
			},
			{
				id: "b",
				text: "Z desnim bokom",
				correct: false,
			},
			{
				id: "c",
				text: "Vseeno je",
				correct: false,
			},
		],
		explanation:
			"Na koncu pristajanja za kratek čas zapluješ vzvratno. Desnosučni propeler takrat povleče krmo v levo, proti obali, zato lažje pristaneš z levim bokom.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-017",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "multi",
		prompt: "Katere sile sodijo med zunanje sile, ki delujejo na čoln?",
		options: [
			{
				id: "a",
				text: "Veter",
				correct: true,
			},
			{
				id: "b",
				text: "Morski tok",
				correct: true,
			},
			{
				id: "c",
				text: "Propeler",
				correct: false,
			},
			{
				id: "d",
				text: "Valovi",
				correct: true,
			},
		],
		explanation:
			"Zunanje sile so veter, tok, valovi in plitvo morje. Propeler, krmilo, sidro in vrvi so notranje sile, ki jih nadzoruje voditelj.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-018",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "S katerimi vrvmi navadno privežeš čoln z bokom ob obalo?",
		options: [
			{
				id: "a",
				text: "S premčno, krmno in vzdolžno privezno vrvjo (špringom)",
				correct: true,
			},
			{
				id: "b",
				text: "Samo z eno premčno vrvjo",
				correct: false,
			},
			{
				id: "c",
				text: "S sidrno in vlečno vrvjo",
				correct: false,
			},
			{
				id: "d",
				text: "Z dvema krmnima vrvema",
				correct: false,
			},
		],
		explanation:
			"Premčna in krmna vrv držita čoln ob obali, špring pa preprečuje, da bi drsel naprej ali nazaj.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-019",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Kaj je štirivez (četverovez)?",
		options: [
			{
				id: "a",
				text: "Krma je privezana na obalo, premec pa na sidro ali bojo",
				correct: true,
			},
			{
				id: "b",
				text: "Privez s štirimi vrvmi z bokom ob obalo",
				correct: false,
			},
			{
				id: "c",
				text: "Privez štirih čolnov drug ob drugem",
				correct: false,
			},
			{
				id: "d",
				text: "Sidranje s štirimi sidri",
				correct: false,
			},
		],
		explanation:
			"Pri štirivezu je krma privezana na obalo, premec pa drži sidro ali boja (mooring). Tako je ob isti obali dovolj prostora za več plovil.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-020",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Kako se najbolje približaš obali, ko piha veter?",
		options: [
			{
				id: "a",
				text: "Počasi, po možnosti s premcem v veter",
				correct: true,
			},
			{
				id: "b",
				text: "Hitro, da veter čolna ne utegne zanesti",
				correct: false,
			},
			{
				id: "c",
				text: "Z vetrom v krmo in s polnim plinom",
				correct: false,
			},
			{
				id: "d",
				text: "Z bokom proti vetru",
				correct: false,
			},
		],
		explanation:
			"S premcem v veter je čoln mirnejši in ga lažje nadzoruješ. Pri počasnem približevanju lahko popraviš napako.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-021",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Kakšno dno je najboljše za sidranje?",
		options: [
			{
				id: "a",
				text: "Mulj in pesek",
				correct: true,
			},
			{
				id: "b",
				text: "Kamnito dno",
				correct: false,
			},
			{
				id: "c",
				text: "Prod",
				correct: false,
			},
			{
				id: "d",
				text: "Čer",
				correct: false,
			},
		],
		explanation:
			"V mehko dno iz mulja ali peska se sidro dobro zarije in drži. Kamnito dno je najslabše, prod pa drži le v mirnem vremenu.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-022",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"Sidraš v mirnih razmerah na globini 5 m. Veriga teče s premca 1 m nad vodo. Koliko verige približno spustiš?",
		options: [
			{
				id: "a",
				text: "6 m",
				correct: false,
			},
			{
				id: "b",
				text: "Od 18 do 24 m",
				correct: true,
			},
			{
				id: "c",
				text: "Okoli 60 m",
				correct: false,
			},
			{
				id: "d",
				text: "Točno 10 m",
				correct: false,
			},
		],
		explanation:
			"Seštej 5 m globine in 1 m višine premca. V mirnih razmerah je 3- do 4-kratnik 6 m od 18 do 24 m. V vetru računaj na večjo dolžino.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-023",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Kako pravilno pripluješ na mesto sidranja?",
		options: [
			{
				id: "a",
				text: "Počasi, s premcem proti vetru ali toku, po spustu sidra pa zapluješ vzvratno",
				correct: true,
			},
			{
				id: "b",
				text: "S polno hitrostjo in sidro vržeš med vožnjo",
				correct: false,
			},
			{
				id: "c",
				text: "Z vetrom v krmo, da te veter prinese do mesta",
				correct: false,
			},
		],
		explanation:
			"Približaj se proti vetru ali toku, ustavi čoln in spusti sidro. Nato te veter ali počasna vzvratna plovba odmakne, da se sidro zarije.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-024",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Čemu je enak polmer kroga, po katerem se vrti zasidran čoln?",
		options: [
			{
				id: "a",
				text: "Razdalji od sidra do krme čolna",
				correct: true,
			},
			{
				id: "b",
				text: "Globini morja",
				correct: false,
			},
			{
				id: "c",
				text: "Dolžini čolna",
				correct: false,
			},
			{
				id: "d",
				text: "Polovici dolžine verige",
				correct: false,
			},
		],
		explanation:
			"Čoln lahko okoli sidra opiše poln krog. Polmer je razdalja od sidra do krme. V tem krogu ne sme biti drugih plovil ali plitvin.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-025",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Nad podmorskim kablom smeš sidrati, če je morje mirno.",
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
			"Sidranje nad podmorskimi kabli in cevovodi je vedno prepovedano, ker jih lahko sidro poškoduje.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-026",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Ko piha močan veter, spustiš več verige kot v lepem vremenu.",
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
			"Daljša veriga bolj vodoravno vleče sidro po dnu, zato sidro bolje drži. V mirnih razmerah je izhodišče 3- do 4-kratnik razdalje od dna do premca.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-027",
		area: "pomorstvo-manevriranje",
		lesson: "plovidba-po-nevremenu",
		level: "B",
		type: "single",
		prompt: "Kako usmeriš majhen čoln proti visokim valovom?",
		options: [
			{
				id: "a",
				text: "Val sprejmeš v premec pod majhnim kotom in zmanjšaš hitrost",
				correct: true,
			},
			{
				id: "b",
				text: "Val sprejmeš naravnost v bok",
				correct: false,
			},
			{
				id: "c",
				text: "Pluješ s polno hitrostjo, da čim prej prečkaš valove",
				correct: false,
			},
			{
				id: "d",
				text: "Ugasneš motor in počakaš",
				correct: false,
			},
		],
		explanation:
			"Čoln najlažje prenese val, ki pride v premec pod majhnim kotom. Val v bok je najnevarnejši, ker lahko čoln nagne ali prevrne.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-028",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt: "Oseba je z desnega boka padla v morje. Kaj storiš takoj?",
		options: [
			{
				id: "a",
				text: "Krmilo obrneš do konca v desno, na stran padca",
				correct: true,
			},
			{
				id: "b",
				text: "Krmilo obrneš v levo, stran od osebe",
				correct: false,
			},
			{
				id: "c",
				text: "Takoj zapluješ vzvratno proti osebi",
				correct: false,
			},
			{
				id: "d",
				text: "Dodaš plin in pluješ naravnost",
				correct: false,
			},
		],
		explanation:
			"Če obrneš krmilo na stran padca, se krma in propeler odmakneta od osebe. Šele nato zmanjšaš hitrost in se vrneš v krogu.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-029",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "multi",
		prompt: "Kaj storiš v prvih trenutkih, ko nekdo pade v morje?",
		options: [
			{
				id: "a",
				text: "Vržeš rešilni obroč ali kaj plavajočega",
				correct: true,
			},
			{
				id: "b",
				text: "Ena oseba ga ves čas opazuje in kaže nanj z roko",
				correct: true,
			},
			{
				id: "c",
				text: "Vsi skočijo za njim v morje",
				correct: false,
			},
			{
				id: "d",
				text: "Zmanjšaš hitrost in se vrneš v krogu",
				correct: true,
			},
		],
		explanation:
			"Obroč osebi pomaga ostati na površju, opazovalec skrbi, da je ne izgubiš izpred oči, z obratom pa se vrneš na mesto padca. Če skočiš za njo, sta v morju namesto ene že dve osebi.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-030",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Pripluješ do osebe v morju. Kaj storiš, preden jo začneš vleči iz vode?",
		options: [
			{
				id: "a",
				text: "Ugasneš motor ali prestaviš v prosti tek",
				correct: true,
			},
			{
				id: "b",
				text: "Dodaš plin, da čoln miruje",
				correct: false,
			},
			{
				id: "c",
				text: "Obrneš krmo proti osebi",
				correct: false,
			},
		],
		explanation:
			"Vrteči se propeler lahko hudo poškoduje osebo v morju. Ko jo rešuješ, mora biti motor v prostem teku ali ugasnjen.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-031",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Kako se imenuje manever, s katerim se velike ladje vrnejo po osebo v morju?",
		options: [
			{
				id: "a",
				text: "Williamsonov obrat",
				correct: true,
			},
			{
				id: "b",
				text: "Navaden obrat",
				correct: false,
			},
			{
				id: "c",
				text: "Štirivez (četverovez)",
				correct: false,
			},
			{
				id: "d",
				text: "Špring",
				correct: false,
			},
		],
		explanation:
			"Čoln se vrne z navadnim obratom v krogu. Velike ladje potrebujejo veliko prostora, zato naredijo Williamsonov obrat.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-032",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "true-false",
		prompt:
			"Pri vzvratni plovbi krmilo deluje enako dobro kot pri plovbi naprej.",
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
			"Pri plovbi naprej tok vode od propelerja teče čez krmilo in okrepi njegov učinek. Pri vzvratni plovbi tega toka ni, zato krmilo skoraj ne deluje.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-033",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt: "Čoln ima dva motorja. Kako ga obrneš na mestu v desno?",
		options: [
			{
				id: "a",
				text: "Levi motor naprej, desni vzvratno",
				correct: true,
			},
			{
				id: "b",
				text: "Desni motor naprej, levi vzvratno",
				correct: false,
			},
			{
				id: "c",
				text: "Oba motorja vzvratno",
				correct: false,
			},
			{
				id: "d",
				text: "Oba motorja naprej, krmilo v desno",
				correct: false,
			},
		],
		explanation:
			"Levi propeler potiska levi bok naprej, desni pa vleče desni bok nazaj, zato se čoln obrne v desno skoraj na mestu.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-034",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Kaj velja za bowline (pašnjak)?",
		media: {
			visual: "knot-steps",
			props: {
				knot: "pasnjak",
			},
		},
		options: [
			{
				id: "a",
				text: "Naredi zanko, ki se ne zategne in se zlahka razveže",
				correct: true,
			},
			{
				id: "b",
				text: "Poveže dve enako debeli vrvi in se pod obremenitvijo zateguje",
				correct: false,
			},
			{
				id: "c",
				text: "Služi samo za zaustavitev vrvi v škripcu",
				correct: false,
			},
			{
				id: "d",
				text: "Pod obremenitvijo se toliko zategne, da ga ni mogoče razvezati",
				correct: false,
			},
		],
		explanation:
			"Bowline (pašnjak) naredi zanko, ki drži, ne drsi in se ne zateguje. Ko jo razbremeniš, jo zlahka razvežeš. Izpraševalci najpogosteje zahtevajo ta vozel, zato ga vadi, dokler ga ne znaš zavezati brez gledanja.",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
