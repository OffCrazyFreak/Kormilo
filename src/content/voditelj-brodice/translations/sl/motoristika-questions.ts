import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "motoristika-001",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "V katerem vrstnem redu potekajo takti štiritaktnega motorja?",
		options: [
			{
				id: "a",
				text: "Sesanje, kompresija, ekspanzija, izpuh",
				correct: true,
			},
			{
				id: "b",
				text: "Kompresija, sesanje, izpuh, ekspanzija",
				correct: false,
			},
			{
				id: "c",
				text: "Sesanje, ekspanzija, kompresija, izpuh",
				correct: false,
			},
			{
				id: "d",
				text: "Izpuh, sesanje, ekspanzija, kompresija",
				correct: false,
			},
		],
		explanation:
			"Motor najprej vsesa zmes (ali zrak) in jo stisne. Po zgorevanju plini potisnejo bat (delovni takt), nato pa izstopijo skozi izpuh.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-002",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Kako se v dizelskem motorju vžge gorivo?",
		options: [
			{
				id: "a",
				text: "Z iskro vžigalne svečke",
				correct: false,
			},
			{
				id: "b",
				text: "Samodejno v močno segretem stisnjenem zraku",
				correct: true,
			},
			{
				id: "c",
				text: "S plamenom iz grelnika, ki ves čas gori",
				correct: false,
			},
			{
				id: "d",
				text: "Uplinjač ga vžge pred vstopom v valj",
				correct: false,
			},
		],
		explanation:
			"Dizelski motor stisne čist zrak, ki se pri tem močno segreje. Vbrizgalna šoba v vroč zrak vbrizga gorivo, ki se vžge samo. Zato dizelski motor nima vžigalne svečke.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-003",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "true-false",
		prompt:
			"Dizelski motor ima enako kot bencinski motor vžigalno svečko in uplinjač.",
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
			"Dizelski motor nima uplinjača ali vžigalne svečke. Ima visokotlačno črpalko in vbrizgalno šobo.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-004",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Kako se dvotaktni motor razlikuje od štiritaktnega?",
		options: [
			{
				id: "a",
				text: "Ima dva valja namesto štirih",
				correct: false,
			},
			{
				id: "b",
				text: "Cikel opravi v enem vrtljaju. Ima kanale namesto ventilov",
				correct: true,
			},
			{
				id: "c",
				text: "Deluje samo na dizelsko gorivo",
				correct: false,
			},
			{
				id: "d",
				text: "Ima dvakrat toliko ventilov",
				correct: false,
			},
		],
		explanation:
			"Število taktov ni povezano s številom valjev. Dvotaktni motor opravi cikel v dveh taktih. Zmes vstopa in izstopa skozi kanale v valju, ki jih odpira bat.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-005",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"Na animaciji se bat pomika navzgor, pred zgorevanjem pa sta oba ventila zaprta. Kateri takt je to?",
		media: {
			visual: "four-stroke-engine",
			props: {
				mode: "four-stroke",
				stroke: "compression",
				paused: true,
			},
		},
		options: [
			{
				id: "a",
				text: "Sesanje",
				correct: false,
			},
			{
				id: "b",
				text: "Kompresija",
				correct: true,
			},
			{
				id: "c",
				text: "Ekspanzija",
				correct: false,
			},
			{
				id: "d",
				text: "Izpuh",
				correct: false,
			},
		],
		explanation:
			"Pri kompresiji sta oba ventila zaprta, bat pa se pomika navzgor in stiska zmes ali zrak. Pri izpuhu se bat prav tako pomika navzgor, izpušni ventil pa je odprt.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-006",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "Kateri takt štiritaktnega motorja edini daje moč?",
		options: [
			{
				id: "a",
				text: "Sesanje",
				correct: false,
			},
			{
				id: "b",
				text: "Kompresija",
				correct: false,
			},
			{
				id: "c",
				text: "Ekspanzija",
				correct: true,
			},
			{
				id: "d",
				text: "Izpuh",
				correct: false,
			},
		],
		explanation:
			"Pri ekspanziji zgorevalni plini potiskajo bat navzdol in s tem vrtijo gred. Drugi trije takti porabijo del te energije.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-007",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "multi",
		prompt: "Kateri deli spadajo k dizelskemu motorju?",
		options: [
			{
				id: "a",
				text: "Visokotlačna črpalka za gorivo",
				correct: true,
			},
			{
				id: "b",
				text: "Vbrizgalna šoba",
				correct: true,
			},
			{
				id: "c",
				text: "Vžigalna svečka",
				correct: false,
			},
			{
				id: "d",
				text: "Uplinjač",
				correct: false,
			},
		],
		explanation:
			"Visokotlačna črpalka vbrizga dizelsko gorivo skozi vbrizgalno šobo. Vžigalno svečko in uplinjač ima bencinski motor.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-008",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Kako se maže klasični dvotaktni izvenkrmni bencinski motor?",
		options: [
			{
				id: "a",
				text: "Z oljem iz oljnega korita, ki ga pošilja oljna črpalka",
				correct: false,
			},
			{
				id: "b",
				text: "Z oljem, pomešanim z gorivom v razmerju, ki ga določi proizvajalec",
				correct: true,
			},
			{
				id: "c",
				text: "Z morsko vodo, ki teče skozi motor",
				correct: false,
			},
			{
				id: "d",
				text: "Z mastjo, ki se nanese enkrat letno",
				correct: false,
			},
		],
		explanation:
			"Dvotaktni bencinski motor porablja mešanico bencina in olja. Olje ga maže, ko gorivo teče skozi motor. Oljno korito s črpalko ima štiritaktni motor.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-009",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "S čim preveriš raven olja v štiritaktnem motorju?",
		options: [
			{
				id: "a",
				text: "Z merilno palico",
				correct: true,
			},
			{
				id: "b",
				text: "Z ampermetrom",
				correct: false,
			},
			{
				id: "c",
				text: "Z merilnikom ravni goriva",
				correct: false,
			},
		],
		explanation:
			"Olje je v oljnem koritu. Raven olja pokaže merilna palica z oznakama za najnižjo in najvišjo raven.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-010",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "Kaj je posredno vodno hlajenje?",
		options: [
			{
				id: "a",
				text: "Morska voda teče skozi motor in odteče ven",
				correct: false,
			},
			{
				id: "b",
				text: "Skozi motor kroži sladka voda, ki jo v hladilniku hladi morska voda",
				correct: true,
			},
			{
				id: "c",
				text: "Motor hladijo ventilator in hladilna rebra",
				correct: false,
			},
			{
				id: "d",
				text: "Motor hladi olje iz oljnega korita",
				correct: false,
			},
		],
		explanation:
			"Pri posrednem hlajenju ima motor zaprt krog sladke vode. Morska voda hladi ta krog le v hladilniku, zato sol ne pride v motor.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-011",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"Kako ravnaš z ventilom morske vode za hlajenje vgrajenega motorja?",
		options: [
			{
				id: "a",
				text: "Odpreš ga pred zagonom, po izklopu pa ga je priporočljivo zapreti",
				correct: true,
			},
			{
				id: "b",
				text: "Pustiš ga zaprtega, ker motor sam odpre pot vodi",
				correct: false,
			},
			{
				id: "c",
				text: "Odpreš ga šele, ko se motor ogreje",
				correct: false,
			},
			{
				id: "d",
				text: "Odpreš ga samo na servisu",
				correct: false,
			},
		],
		explanation:
			"Če je ventil zaprt, se motor ne hladi in se bo pregrel. Če ga po izklopu zapreš, zmanjšaš nevarnost, da bi ob okvari cevi ali tesnila v čoln vdrlo morje.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-012",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "true-false",
		prompt:
			"Če iz izvenkrmnega motorja ne teče kontrolni curek vode, hlajenje najbrž ne deluje.",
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
			"Kontrolni curek pomeni, da črpalka potiska vodo skozi motor. Če curka ni, zmanjšaj plin in preveri dovod vode, preden se motor pregreje.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-013",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "multi",
		prompt: "Kaj preveriš pred zagonom motorja?",
		options: [
			{
				id: "a",
				text: "Količino goriva in dovod goriva do motorja",
				correct: true,
			},
			{
				id: "b",
				text: "Raven olja in hladilni sistem",
				correct: true,
			},
			{
				id: "c",
				text: "Ali je propeler prost",
				correct: true,
			},
			{
				id: "d",
				text: "Ali je menjalnik v položaju za vožnjo naprej",
				correct: false,
			},
		],
		explanation:
			"Pred zagonom preveri gorivo, olje, hlajenje, akumulator in ali je propeler prost. Menjalnik mora biti v prostem teku, ne v prestavi.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-014",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Bencinski motor je v zaprtem prostoru. Kaj moraš storiti pred zagonom?",
		options: [
			{
				id: "a",
				text: "Prezračiti motorni prostor z ventilatorjem",
				correct: true,
			},
			{
				id: "b",
				text: "Zapreti ventil morske vode",
				correct: false,
			},
			{
				id: "c",
				text: "Vliti malo goriva v sesalni kanal",
				correct: false,
			},
			{
				id: "d",
				text: "Nič posebnega, samo obrneš ključ",
				correct: false,
			},
		],
		explanation:
			"Bencinski hlapi so težji od zraka in se nabirajo na dnu. Iskra pri zagonu jih lahko vžge, zato prostor najprej prezrači z ventilatorjem.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-015",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Kaj kaže manometer na plošči motorja?",
		options: [
			{
				id: "a",
				text: "Temperaturo hladilne vode",
				correct: false,
			},
			{
				id: "b",
				text: "Tlak olja",
				correct: true,
			},
			{
				id: "c",
				text: "Napetost akumulatorja",
				correct: false,
			},
			{
				id: "d",
				text: "Število vrtljajev",
				correct: false,
			},
		],
		explanation:
			"Manometer meri tlak mazalnega olja. Temperaturo kaže termometer, napetost voltmeter, vrtljaje pa merilnik vrtljajev.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-016",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "Pravkar si zagnal hladen motor. Kako pluješ, dokler se ne ogreje?",
		options: [
			{
				id: "a",
				text: "S polnim plinom, da se prej ogreje",
				correct: false,
			},
			{
				id: "b",
				text: "Počasi, brez visokih vrtljajev in polne obremenitve",
				correct: true,
			},
			{
				id: "c",
				text: "Sploh ne smeš odpluti, dokler ne mine pol ure",
				correct: false,
			},
		],
		explanation:
			"Hladen motor še ni dobro namazan in deli niso na delovni temperaturi. S počasno plovbo ga ogreješ brez nepotrebne obrabe.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-017",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Čemu služi varnostna vrvica z izklopnim stikalom na izvenkrmnem motorju?",
		options: [
			{
				id: "a",
				text: "Ustavi motor, če voditelj pade ali se oddalji od krmila",
				correct: true,
			},
			{
				id: "b",
				text: "Drži motor dvignjen med plovbo po plitvini",
				correct: false,
			},
			{
				id: "c",
				text: "Ozemlji motor med točenjem goriva",
				correct: false,
			},
			{
				id: "d",
				text: "Služi kot rezervna zagonska vrvica",
				correct: false,
			},
		],
		explanation:
			"Vrvico pripneš na voditelja. Če pade v morje ali z mesta krmarjenja, vrvica izvleče stikalo in ustavi motor, da čoln ne odpelje brez njega.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-018",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "multi",
		prompt: "Kateri znaki kažejo na okvaro motorja?",
		options: [
			{
				id: "a",
				text: "Nenaden padec tlaka olja",
				correct: true,
			},
			{
				id: "b",
				text: "Stalno naraščanje temperature",
				correct: true,
			},
			{
				id: "c",
				text: "Padec napetosti na voltmetru",
				correct: true,
			},
			{
				id: "d",
				text: "Enakomeren zvok in stalen kontrolni curek",
				correct: false,
			},
		],
		explanation:
			"Padec tlaka olja, napetosti ali vrtljajev ter dvig temperature kažejo, da nekaj ne deluje pravilno. Enakomeren zvok in stalen kontrolni curek sta znaka normalnega delovanja.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-019",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Temperatura motorja narašča. Kateri prvi korak je pravilen?",
		options: [
			{
				id: "a",
				text: "Dodaj plin, da veter motor bolje ohladi",
				correct: false,
			},
			{
				id: "b",
				text: "Zmanjšaj plin in spremljaj temperaturo, nato preveri dovod morske vode",
				correct: true,
			},
			{
				id: "c",
				text: "Po motorju polij mrzlo morsko vodo",
				correct: false,
			},
			{
				id: "d",
				text: "Počakaj na alarm in do takrat ne stori ničesar",
				correct: false,
			},
		],
		explanation:
			"Pri manjši obremenitvi nastaja manj toplote. Pogosti vzroki pregrevanja so obrabljen rotor črpalke, zamašen dovod morske vode (vrečka, alge) ali zaprt ventil.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-020",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Tlak olja nenadoma pade skoraj na ničlo. Kaj storiš?",
		options: [
			{
				id: "a",
				text: "Takoj ugasneš motor",
				correct: true,
			},
			{
				id: "b",
				text: "Nadaljuješ do pristanišča in tam preveriš motor",
				correct: false,
			},
			{
				id: "c",
				text: "Dodaš plin, da črpalka močneje potiska olje",
				correct: false,
			},
		],
		explanation:
			"Brez tlaka olja deli motorja delujejo brez mazanja in se hitro poškodujejo. Ugasni motor, preveri raven olja in poišči puščanje.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-021",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Starejši dvotaktni bencinski motor težko vžge in deluje neenakomerno. Kaj najprej preveriš?",
		options: [
			{
				id: "a",
				text: "Vžigalno svečko, ker se pri dvotaktnem motorju hitro zamasti in prekrije z oblogami",
				correct: true,
			},
			{
				id: "b",
				text: "Vbrizgalna šoba",
				correct: false,
			},
			{
				id: "c",
				text: "Raven elektrolita v akumulatorju",
				correct: false,
			},
			{
				id: "d",
				text: "Filter balastnega rezervoarja",
				correct: false,
			},
		],
		explanation:
			"Olje iz mešanice pri dvotaktnem motorju lahko zamasti svečko, zato ne iskri dobro. Vbrizgalno šobo ima dizelski motor, ne bencinski.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-022",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Motor ti ugasne blizu obale in ga ne moreš zagnati. Veter te nese proti skalam. Globina je 6 m. Kaj storiš najprej?",
		options: [
			{
				id: "a",
				text: "Vržeš sidro, da te ne odnese na obalo, nato poiščeš okvaro ali pomoč",
				correct: true,
			},
			{
				id: "b",
				text: "Razstaviš motor, dokler ne najdeš okvare",
				correct: false,
			},
			{
				id: "c",
				text: "Skočiš v morje in potiskaš čoln",
				correct: false,
			},
			{
				id: "d",
				text: "Počakaš, da se veter sam umiri",
				correct: false,
			},
		],
		explanation:
			"Največja nevarnost je nasedanje, zato čoln najprej ustavi s sidrom. Nato v miru poišči okvaro in po potrebi pokliči pomoč po radiu VHF (PAN PAN).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-023",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "V motornem prostoru gori gorivo. Česa ne smeš storiti?",
		options: [
			{
				id: "a",
				text: "Zapreti dovoda goriva",
				correct: false,
			},
			{
				id: "b",
				text: "Gasiti ognja z vodo",
				correct: true,
			},
			{
				id: "c",
				text: "Uporabiti gasilnika na CO₂ ali prah",
				correct: false,
			},
			{
				id: "d",
				text: "Ugasniti motorja",
				correct: false,
			},
		],
		explanation:
			"Gorivo plava na vodi. Voda ga raznese in s tem razširi požar. Ugasni motor, zapri dovod goriva in odprtine ter gasi z gasilnikom na CO₂ ali prah.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-024",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt: "Kakšen tok daje akumulator?",
		options: [
			{
				id: "a",
				text: "Samo enosmernega",
				correct: true,
			},
			{
				id: "b",
				text: "Samo izmeničnega",
				correct: false,
			},
			{
				id: "c",
				text: "Enosmernega ali izmeničnega, odvisno od stikala",
				correct: false,
			},
		],
		explanation:
			"Akumulator daje samo enosmerni tok. Zato se radio VHF in druge naprave na čolnu napajajo z enosmernim tokom.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-025",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"Zaporedno povežeš dva akumulatorja po 12 V (plus prvega na minus drugega). Kolikšna je napetost?",
		options: [
			{
				id: "a",
				text: "12 V",
				correct: false,
			},
			{
				id: "b",
				text: "24 V",
				correct: true,
			},
			{
				id: "c",
				text: "6 V",
				correct: false,
			},
			{
				id: "d",
				text: "48 V",
				correct: false,
			},
		],
		explanation:
			"Pri zaporedni vezavi se napetosti seštejeta: 12 V + 12 V = 24 V. Pri vzporedni vezavi ostane napetost 12 V, sešteje pa se kapaciteta.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-026",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt: "Raven elektrolita v svinčenem akumulatorju je padla. Kaj doliješ?",
		options: [
			{
				id: "a",
				text: "Destilirano vodo",
				correct: true,
			},
			{
				id: "b",
				text: "Morsko vodo",
				correct: false,
			},
			{
				id: "c",
				text: "Vodo iz pipe",
				correct: false,
			},
			{
				id: "d",
				text: "Novo žveplovo kislino",
				correct: false,
			},
		],
		explanation:
			"Voda iz elektrolita izhlapi, kislina pa ostane. Dolij destilirano vodo do ravni približno 1 cm nad ploščami.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-027",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "true-false",
		prompt:
			"Svinčeni akumulator lahko med polnjenjem oddaja eksploziven plin, zato mora biti v prezračenem prostoru.",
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
			"Med polnjenjem nastaja vodik, ki z zrakom tvori eksplozivno zmes. Prezračevanje in preprečevanje iskrenja preprečita eksplozijo.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-028",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Kaj storijo potniki med točenjem goriva?",
		options: [
			{
				id: "a",
				text: "Izkrcajo se, na čolnu ostane samo posadka",
				correct: true,
			},
			{
				id: "b",
				text: "Ostanejo na čolnu, vendar ne smejo kaditi",
				correct: false,
			},
			{
				id: "c",
				text: "Ostanejo v kabini za zaprtimi vrati",
				correct: false,
			},
		],
		explanation:
			"Če pride do požara ali eksplozije, mora biti na čolnu čim manj ljudi. Potniki se vrnejo šele po točenju, ko je motorni prostor prezračen.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-029",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "multi",
		prompt: "Kaj moraš storiti pred točenjem goriva?",
		options: [
			{
				id: "a",
				text: "Ugasniti motorja",
				correct: true,
			},
			{
				id: "b",
				text: "Pripraviti gasilnik",
				correct: true,
			},
			{
				id: "c",
				text: "Zapreti odprtine na palubi",
				correct: true,
			},
			{
				id: "d",
				text: "Vklopiti ventilator v motornem prostoru in pustiti motor v prostem teku",
				correct: false,
			},
		],
		explanation:
			"Ugasni motor, pripravi gasilnik in zapri odprtine, da hlapi ne pridejo v notranjost. Motor zaženi šele po točenju in prezračevanju.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-030",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Po palubi se je razlilo malo goriva. Kaj storiš?",
		options: [
			{
				id: "a",
				text: "Z vodo ga sperem v morje",
				correct: false,
			},
			{
				id: "b",
				text: "Pobrišem ga s suho krpo ali vpojnim sredstvom in odložim na označeno mesto",
				correct: true,
			},
			{
				id: "c",
				text: "Pustim, da izhlapi",
				correct: false,
			},
			{
				id: "d",
				text: "Posujem ga z detergentom in sperem",
				correct: false,
			},
		],
		explanation:
			"S spiranjem bi gorivo le odneslo v morje. Vpij ga in oddaj kot odpadek. Hlape odstrani s prezračevanjem.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-031",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Gorivo je natočeno. Kako nadaljuješ po vrsti?",
		options: [
			{
				id: "a",
				text: "Prezračiš motorni prostor, zaženeš motor, vkrcaš potnike",
				correct: true,
			},
			{
				id: "b",
				text: "Vkrcaš potnike, zaženeš motor in prezračiš med plovbo",
				correct: false,
			},
			{
				id: "c",
				text: "Zaženeš motor in vkrcaš potnike, prezračevanje ni potrebno",
				correct: false,
			},
		],
		explanation:
			"Hlape je treba odstraniti pred prvo iskro pri zagonu. Potniki se vkrcajo zadnji, ko se prepričaš, da motor deluje brez težav.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-032",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Kaj na čolnu narediš z odpadnim motornim oljem?",
		options: [
			{
				id: "a",
				text: "Zbereš ga v posodo in oddaš na kopnem",
				correct: true,
			},
			{
				id: "b",
				text: "Zliješ ga v morje daleč od obale",
				correct: false,
			},
			{
				id: "c",
				text: "Zmešaš ga z gorivom in porabiš",
				correct: false,
			},
			{
				id: "d",
				text: "Zliješ ga v kalužo",
				correct: false,
			},
		],
		explanation:
			"Na čolnu mora biti posoda za odpadno olje. Olje in drugi naftni derivati ne smejo v morje, ne glede na oddaljenost od obale.",
		ruleRef:
			"MARPOL, priloga I; Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-033",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Iz tvojega čolna je v morje izteklo olje. Kako pravilno ukrepaš?",
		options: [
			{
				id: "a",
				text: "Odpluješ, preden kdo opazi",
				correct: false,
			},
			{
				id: "b",
				text: "Ustaviš iztekanje, omejiš in vpiješ madež ter obvestiš pristaniško kapitanijo",
				correct: true,
			},
			{
				id: "c",
				text: "Madež posuješ z detergentom, da potone",
				correct: false,
			},
			{
				id: "d",
				text: "Zapluješ čez madež, da ga z motorjem razbiješ",
				correct: false,
			},
		],
		explanation:
			"Voditelj mora takoj preprečiti širjenje in razlitje prijaviti kapitaniji, ki organizira čiščenje. Detergent olja ne odstrani, ampak ga razprši po morju.",
		ruleRef: "Pravilnik o brodicama i jahtama, dodatek 7, področje 2",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-034",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "true-false",
		prompt:
			"Zaoljeno kalužno vodo smeš izčrpati v morje, če si dovolj daleč od obale.",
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
			"Olje ne sme v morje, ne glede na oddaljenost od obale. Olje iz kaluže poberi z vpojnim sredstvom in ga oddaj v pristanišču.",
		ruleRef: "MARPOL, priloga I",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-035",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Kam odteka črna odpadna voda na čolnu z zbiralnikom?",
		options: [
			{
				id: "a",
				text: "Zbira se v zbiralniku, ki se izprazni na črpalni postaji v pristanišču ali marini",
				correct: true,
			},
			{
				id: "b",
				text: "Izpusti se v morje, takoj ko je zbiralnik do polovice poln",
				correct: false,
			},
			{
				id: "c",
				text: "Pomeša se z gorivom in zgori v motorju",
				correct: false,
			},
		],
		explanation:
			"Zbiralnik zadrži odpadno vodo, dokler je ne oddaš na kopnem. Izpust sanitarne odpadne vode v morje ni dovoljen.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4.1.16",
		difficulty: 3,
		source: "original",
	},
];

export default translation;
