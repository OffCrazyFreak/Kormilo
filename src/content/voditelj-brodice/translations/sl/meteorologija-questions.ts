import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "meteorologija-001",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Iz katere smeri piha burja?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "bura",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "S severovzhoda (NE)",
				correct: true,
			},
			{
				id: "b",
				text: "Z jugovzhoda (SE)",
				correct: false,
			},
			{
				id: "c",
				text: "S severozahoda (NW)",
				correct: false,
			},
			{
				id: "d",
				text: "Z jugozahoda (SW)",
				correct: false,
			},
		],
		explanation: "Burja piha s severovzhoda, s kopnega in gora proti morju.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-002",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Iz katere smeri piha jugo?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "jugo",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Z jugovzhoda (SE)",
				correct: true,
			},
			{
				id: "b",
				text: "Z juga (S)",
				correct: false,
			},
			{
				id: "c",
				text: "Z jugozahoda (SW)",
				correct: false,
			},
			{
				id: "d",
				text: "Z vzhoda (E)",
				correct: false,
			},
		],
		explanation:
			"Jugo (imenuje se tudi šilok ali široko) piha z jugovzhoda, vzdolž Jadrana z odprtega morja.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-003",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Iz katere smeri piha maestral?",
		options: [
			{
				id: "a",
				text: "S severozahoda (NW)",
				correct: true,
			},
			{
				id: "b",
				text: "S severovzhoda (NE)",
				correct: false,
			},
			{
				id: "c",
				text: "Z zahoda (W)",
				correct: false,
			},
			{
				id: "d",
				text: "Z juga (S)",
				correct: false,
			},
		],
		explanation:
			"Maestral piha s severozahoda, z morja proti kopnemu, predvsem poleti podnevi.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-004",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Kateri veter piha z jugozahoda (SW)?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "lebic",
				direction: "SW",
			},
		},
		options: [
			{
				id: "a",
				text: "Lebić",
				correct: true,
			},
			{
				id: "b",
				text: "Levanat",
				correct: false,
			},
			{
				id: "c",
				text: "Tramontana",
				correct: false,
			},
			{
				id: "d",
				text: "Maestral",
				correct: false,
			},
		],
		explanation:
			"Lebič (imenuje se tudi garbin) piha z jugozahoda. Levanat je z vzhoda, tramontana s severa, maestral s severozahoda.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-005",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Kateri veter piha s severa (N)?",
		options: [
			{
				id: "a",
				text: "Tramontana",
				correct: true,
			},
			{
				id: "b",
				text: "Burja",
				correct: false,
			},
			{
				id: "c",
				text: "Oštro",
				correct: false,
			},
			{
				id: "d",
				text: "Ponente",
				correct: false,
			},
		],
		explanation:
			"Tramontana piha s severa. Burja je s severovzhoda, oštro z juga, ponente z zahoda.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-006",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Kateri veter piha z juga (S)?",
		options: [
			{
				id: "a",
				text: "Oštro",
				correct: true,
			},
			{
				id: "b",
				text: "Jugo",
				correct: false,
			},
			{
				id: "c",
				text: "Lebić",
				correct: false,
			},
			{
				id: "d",
				text: "Levanat",
				correct: false,
			},
		],
		explanation:
			"Oštro piha naravnost z juga. Jugo je z jugovzhoda, lebič pa z jugozahoda, zato jih zlahka zamenjaš.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-007",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "true-false",
		prompt: "Veter dobi ime po smeri, v katero piha (kamor gre).",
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
			"Veter dobi ime po smeri, iz katere prihaja. Severovzhodnik (burja) prihaja s severovzhoda in piha proti jugozahodu.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-008",
		area: "meteorologija",
		lesson: "vjetrovi-jadrana",
		level: "common",
		type: "single",
		prompt: "Iz katere smeri piha ponente (pulenat)?",
		options: [
			{
				id: "a",
				text: "Z zahoda (W)",
				correct: true,
			},
			{
				id: "b",
				text: "Z vzhoda (E)",
				correct: false,
			},
			{
				id: "c",
				text: "S severozahoda (NW)",
				correct: false,
			},
			{
				id: "d",
				text: "Z jugozahoda (SW)",
				correct: false,
			},
		],
		explanation:
			"Ponente ali pulenat piha z zahoda. Nasprotno piha levanat z vzhoda.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-009",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Kateri veter velja za najnevarnejšega na Jadranu?",
		options: [
			{
				id: "a",
				text: "Burja",
				correct: true,
			},
			{
				id: "b",
				text: "Maestral",
				correct: false,
			},
			{
				id: "c",
				text: "Ponente",
				correct: false,
			},
			{
				id: "d",
				text: "Oštro",
				correct: false,
			},
		],
		explanation:
			"Burja nastopi nenadoma, piha v močnih sunkih in lahko hitro doseže orkansko moč. Zato je najnevarnejša za manjše čolne.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-010",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Kateri je najbolj znan znak, da prihaja burja?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "bura",
				show: "signs",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Kapa belih oblakov na vrhovih obalnih gora",
				correct: true,
			},
			{
				id: "b",
				text: "Meglica na jugovzhodnem obzorju",
				correct: false,
			},
			{
				id: "c",
				text: "Zračni tlak nenadoma pade",
				correct: false,
			},
			{
				id: "d",
				text: "Toplo in vlažno jutro",
				correct: false,
			},
		],
		explanation:
			"Nad Velebitom, Biokovom in drugimi obalnimi gorami se naredi bela kapa iz oblakov. Ko kapa raste, se burja krepi. Meglica in padanje tlaka napovedujeta jugo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-011",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Kakšna je burja?",
		options: [
			{
				id: "a",
				text: "Hladna, suha in piha v močnih sunkih (refulih)",
				correct: true,
			},
			{
				id: "b",
				text: "Topla, vlažna in piha enakomerno",
				correct: false,
			},
			{
				id: "c",
				text: "Šibka in piha samo ponoči",
				correct: false,
			},
			{
				id: "d",
				text: "Prinaša dolgotrajen dež in visoke valove z odprtega morja",
				correct: false,
			},
		],
		explanation:
			"Burja je hladen in suh veter s kopnega. Piha v močnih sunkih, med katerimi lahko skoraj poneha, in dviga morski pršec.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-012",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Kakšen je jugo?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "jugo",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Topel in vlažen, krepi se postopoma, prinaša dež in velike valove",
				correct: true,
			},
			{
				id: "b",
				text: "Hladen in suh, nenadoma zapiha v sunkih",
				correct: false,
			},
			{
				id: "c",
				text: "Šibek poletni veter, ki piha samo popoldne",
				correct: false,
			},
			{
				id: "d",
				text: "Kratka poletna nevihta z grmenjem",
				correct: false,
			},
		],
		explanation:
			"Jugo piha z morja, zato je topel in vlažen. Krepi se počasi, sčasoma pa dvigne velike in dolge valove ter prinese oblake in dež.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-013",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Kateri znaki napovedujejo jugo?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "jugo",
				show: "signs",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Tlak pada, na jugovzhodu je meglica, zrak postaja vlažnejši in oblakov je vse več",
				correct: true,
			},
			{
				id: "b",
				text: "Tlak raste, zrak je suh in prozoren, na gorah je bela kapa",
				correct: false,
			},
			{
				id: "c",
				text: "Jasno jutro in veter z morja okoli poldneva",
				correct: false,
			},
			{
				id: "d",
				text: "Nenaden padec temperature in sneg na obali",
				correct: false,
			},
		],
		explanation:
			"Pred jugom tlak počasi pada, jugovzhodno obzorje postaja motno, vlaga narašča in oblaki se kopičijo. Gladina morja je pogosto višja kot običajno.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-014",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "multi",
		prompt: "Kateri znaki napovedujejo burjo? (Označi vse pravilne odgovore.)",
		options: [
			{
				id: "a",
				text: "Kapa belih oblakov nad obalnimi gorami",
				correct: true,
			},
			{
				id: "b",
				text: "Suh in zelo prozoren zrak",
				correct: true,
			},
			{
				id: "c",
				text: "Zračni tlak raste",
				correct: true,
			},
			{
				id: "d",
				text: "Tlak pada in na jugovzhodu je meglica",
				correct: false,
			},
		],
		explanation:
			"Pred burjo postane zrak suh in prozoren, tlak raste in nad gorami se naredi kapa iz oblakov. Padanje tlaka in meglica na jugovzhodu napovedujeta jugo.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-015",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Zakaj je burja za majhen čoln nevarnejša od juga?",
		options: [
			{
				id: "a",
				text: "Nastopi nenadoma in piha v močnih sunkih, zato ni časa, da se umakneš",
				correct: true,
			},
			{
				id: "b",
				text: "Vedno traja dlje od juga",
				correct: false,
			},
			{
				id: "c",
				text: "Prinaša gosto meglo",
				correct: false,
			},
			{
				id: "d",
				text: "Piha samo ponoči, ko se nič ne vidi",
				correct: false,
			},
		],
		explanation:
			"Jugo se krepi postopoma, zato imaš čas za vrnitev v pristanišče. Ob burji se lahko v nekaj minutah na mirnem morju pojavijo nevarni sunki vetra.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-016",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "true-false",
		prompt: "Jugo se navadno krepi postopoma, zato imaš čas, da se umakneš.",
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
			"Jugo se razvija počasi in piha enakomerno. Zato imaš nekaj časa, vendar ne čakaj predolgo, saj valovi rastejo več ur.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-017",
		area: "meteorologija",
		lesson: "bura-i-jugo",
		level: "common",
		type: "single",
		prompt: "Na morju opaziš znake burje. Kaj narediš?",
		options: [
			{
				id: "a",
				text: "Takoj odpluješ v najbližje zavetno pristanišče ali zaliv",
				correct: true,
			},
			{
				id: "b",
				text: "Počakaš, da vidiš, kako močno bo pihalo",
				correct: false,
			},
			{
				id: "c",
				text: "Odpluješ na odprto morje, da imaš več prostora",
				correct: false,
			},
			{
				id: "d",
				text: "Vržeš sidro tam, kjer si, in počakaš",
				correct: false,
			},
		],
		explanation:
			"Burja hitro doseže veliko moč. Takoj ko opaziš znake, se umakni v najbližje varno pristanišče ali zaliv.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-018",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Kdaj navadno piha maestral?",
		media: {
			visual: "adriatic-winds",
			props: {
				highlight: "maestral",
				show: "day-cycle",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Poleti podnevi. Začne se pred poldnevom, najmočnejši je zgodaj popoldne in slabi proti sončnemu zahodu",
				correct: true,
			},
			{
				id: "b",
				text: "Pozimi ponoči",
				correct: false,
			},
			{
				id: "c",
				text: "Ves dan in vso noč, več dni zapored",
				correct: false,
			},
			{
				id: "d",
				text: "Samo pred nevihto",
				correct: false,
			},
		],
		explanation:
			"Maestral nastane, ker se kopno podnevi segreje hitreje kot morje. Zato piha poleti podnevi, zvečer pa poneha.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-019",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Kaj poleti pomeni reden dnevni maestral?",
		options: [
			{
				id: "a",
				text: "Vreme je ustaljeno in lepo",
				correct: true,
			},
			{
				id: "b",
				text: "Prihaja burja",
				correct: false,
			},
			{
				id: "c",
				text: "Prihaja jugo z dežjem",
				correct: false,
			},
			{
				id: "d",
				text: "Čez nekaj ur bo nevihta",
				correct: false,
			},
		],
		explanation:
			"Maestral spremlja lepo in ustaljeno poletno vreme. Če ga ni ali piha neobičajno, se vreme lahko spremeni.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-020",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Kaj je nevera?",
		options: [
			{
				id: "a",
				text: "Kratka in močna poletna nevihta z grmenjem, močnim vetrom in nalivom",
				correct: true,
			},
			{
				id: "b",
				text: "Zimski veter, ki piha več tednov",
				correct: false,
			},
			{
				id: "c",
				text: "Rahel nočni veter s kopnega",
				correct: false,
			},
			{
				id: "d",
				text: "Megla, ki se poleti dviga iz morja",
				correct: false,
			},
		],
		explanation:
			"Nevera nastopi nenadoma, navadno z zahodne strani (od NW do SW), traja kratek čas in prinese močan veter ter naliv. Težko jo je natančno napovedati.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-021",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Kaj napoveduje nevero?",
		options: [
			{
				id: "a",
				text: "Visoki temni oblaki na zahodu, grmenje in nenadni sunki vetra",
				correct: true,
			},
			{
				id: "b",
				text: "Bela kapa oblakov nad Velebitom",
				correct: false,
			},
			{
				id: "c",
				text: "Počasno naraščanje tlaka več dni",
				correct: false,
			},
			{
				id: "d",
				text: "Redni maestral okoli poldneva",
				correct: false,
			},
		],
		explanation:
			"Nevero prinese nevihtni oblak (kumulonimbus), ki raste visoko in je pri dnu temen. Ko ga vidiš ali zaslišiš grmenje, se odpravi v zavetje.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-022",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Zakaj je lebič neprijeten za čolne v pristaniščih in zalivih?",
		options: [
			{
				id: "a",
				text: "Piha z odprtega morja in dviga valove v pristaniščih in zalivih, odprtih proti jugozahodu",
				correct: true,
			},
			{
				id: "b",
				text: "Hladen je in nosi sneg",
				correct: false,
			},
			{
				id: "c",
				text: "Piha samo ponoči in ga nihče ne pričakuje",
				correct: false,
			},
			{
				id: "d",
				text: "Nikoli ni močnejši od rahlega vetriča",
				correct: false,
			},
		],
		explanation:
			"Lebič piha z jugozahoda, z odprtega morja. V pristaniščih in zalivih, obrnjenih proti jugozahodu, ki so sicer zaščiteni pred burjo in jugom, se tedaj morje razburka.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-023",
		area: "meteorologija",
		lesson: "maestral-nevera-i-ostali",
		level: "common",
		type: "single",
		prompt: "Kaj je burin?",
		options: [
			{
				id: "a",
				text: "Šibek nočni veter s kopnega proti morju v lepem poletnem vremenu",
				correct: true,
			},
			{
				id: "b",
				text: "Najmočnejši sunek burje",
				correct: false,
			},
			{
				id: "c",
				text: "Poletna nevihta s točo",
				correct: false,
			},
			{
				id: "d",
				text: "Južni veter, ki prinaša pesek",
				correct: false,
			},
		],
		explanation:
			"Burin je nočni par maestrala. Ponoči se kopno ohladi hitreje od morja, zato šibek veter piha s kopnega proti morju.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-024",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "S čim in v kateri enoti meriš zračni tlak?",
		options: [
			{
				id: "a",
				text: "Z barometrom, v hektopaskalih (hPa)",
				correct: true,
			},
			{
				id: "b",
				text: "S higrometrom, v odstotkih",
				correct: false,
			},
			{
				id: "c",
				text: "Z anemometrom, v vozlih",
				correct: false,
			},
			{
				id: "d",
				text: "S termometrom, v stopinjah Celzija",
				correct: false,
			},
		],
		explanation:
			"Tlak meriš z barometrom (na plovilu navadno z aneroidom) in ga izražaš v hektopaskalih. Higrometer meri vlažnost, anemometer veter in termometer temperaturo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-025",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "single",
		prompt: "Kako imenujemo pojav, pri katerem je vidljivost manjša od 1 km?",
		options: [
			{
				id: "a",
				text: "Megla",
				correct: true,
			},
			{
				id: "b",
				text: "Meglica",
				correct: false,
			},
			{
				id: "c",
				text: "Pršenje",
				correct: false,
			},
			{
				id: "d",
				text: "Meglica nad obalo",
				correct: false,
			},
		],
		explanation:
			"Pri vidljivosti pod 1 km govorimo o megli, pri vidljivosti od 1 do 10 km pa o meglici.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-026",
		area: "meteorologija",
		lesson: "elementi-vremena",
		level: "B",
		type: "true-false",
		prompt:
			"Ko se zrak hladi in količina vodne pare v njem ostaja enaka, relativna vlažnost raste.",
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
			"Hladnejši zrak lahko sprejme manj pare, zato ista količina pare pomeni višjo relativno vlažnost. Tako ponoči in zgodaj zjutraj nastajata rosa in megla.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-027",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Kakšno vreme navadno prinaša anticiklon?",
		options: [
			{
				id: "a",
				text: "Lepo in ustaljeno, tlak je visok ali narašča",
				correct: true,
			},
			{
				id: "b",
				text: "Slabo, z dežjem in močnim vetrom",
				correct: false,
			},
			{
				id: "c",
				text: "Vedno gosto meglo",
				correct: false,
			},
			{
				id: "d",
				text: "Nevihte vsako popoldne",
				correct: false,
			},
		],
		explanation:
			"Anticiklon je območje visokega tlaka in navadno prinaša lepo vreme. Ciklon je območje nizkega tlaka in prinaša oblake, dež in veter.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-028",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Kako kroži zrak okoli ciklona na severni polobli?",
		options: [
			{
				id: "a",
				text: "V nasprotni smeri urnega kazalca",
				correct: true,
			},
			{
				id: "b",
				text: "V smeri urnega kazalca",
				correct: false,
			},
			{
				id: "c",
				text: "Naravnost proti središču, brez kroženja",
				correct: false,
			},
			{
				id: "d",
				text: "Odvisno od letnega časa",
				correct: false,
			},
		],
		explanation:
			"Zaradi vrtenja Zemlje zrak na severni polobli kroži okoli ciklona v nasprotni smeri urnega kazalca, okoli anticiklona pa v smeri urnega kazalca.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-029",
		area: "meteorologija",
		lesson: "tlak-ciklone-anticiklone",
		level: "B",
		type: "single",
		prompt: "Tlak na barometru v kratkem času močno pade. Kaj pričakuješ?",
		options: [
			{
				id: "a",
				text: "Poslabšanje vremena in močnejši veter",
				correct: true,
			},
			{
				id: "b",
				text: "Mirno in jasno vreme",
				correct: false,
			},
			{
				id: "c",
				text: "Ničesar, tlak ni povezan z vremenom",
				correct: false,
			},
			{
				id: "d",
				text: "Samo padec temperature, brez vetra",
				correct: false,
			},
		],
		explanation:
			"Nenaden padec tlaka pomeni, da se približuje ciklon ali neurje. Hitreje ko tlak pada, močnejši veter lahko pričakuješ.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-030",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Kateri oblak prinaša grmenje in nevero?",
		options: [
			{
				id: "a",
				text: "Kumulonimbus",
				correct: true,
			},
			{
				id: "b",
				text: "Cirus",
				correct: false,
			},
			{
				id: "c",
				text: "Stratus",
				correct: false,
			},
			{
				id: "d",
				text: "Majhen kumulus lepega vremena",
				correct: false,
			},
		],
		explanation:
			"Kumulonimbus je visok nevihtni oblak, pri dnu je temen in ima pogosto vrh v obliki nakovala. Prinaša grmenje, naliv, včasih točo in močne sunke vetra.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-031",
		area: "meteorologija",
		lesson: "oblaci-magla-oborine",
		level: "B",
		type: "single",
		prompt: "Do katere višine segajo nizki oblaki?",
		options: [
			{
				id: "a",
				text: "Do približno 2 km",
				correct: true,
			},
			{
				id: "b",
				text: "Do približno 6 km",
				correct: false,
			},
			{
				id: "c",
				text: "Do približno 500 m",
				correct: false,
			},
			{
				id: "d",
				text: "Do približno 10 km",
				correct: false,
			},
		],
		explanation:
			"Nizki oblaki segajo do približno 2 km, srednji od približno 2 do 7 km in visoki od približno 5 do 13 km.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-032",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Koliko stopenj ima Beaufortova lestvica?",
		media: {
			visual: "beaufort-scale",
			props: {
				mode: "explore",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Od 0 do 12",
				correct: true,
			},
			{
				id: "b",
				text: "Od 1 do 10",
				correct: false,
			},
			{
				id: "c",
				text: "Od 0 do 100",
				correct: false,
			},
			{
				id: "d",
				text: "Od 1 do 5",
				correct: false,
			},
		],
		explanation:
			"Beaufortova lestvica opisuje jakost vetra v 13 stopnjah, od 0 (brezvetrje) do 12 (orkan).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-033",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt:
			"V napovedi piše, da bo veter dosegel stopnjo 6 po Beaufortu. Kolikšna je približna hitrost?",
		media: {
			visual: "beaufort-scale",
			props: {
				value: 6,
			},
		},
		options: [
			{
				id: "a",
				text: "22 do 27 vozlov",
				correct: true,
			},
			{
				id: "b",
				text: "7 do 10 vozlov",
				correct: false,
			},
			{
				id: "c",
				text: "34 do 40 vozlov",
				correct: false,
			},
			{
				id: "d",
				text: "6 vozlov",
				correct: false,
			},
		],
		explanation:
			"Stopnja 6 pomeni močan veter s hitrostjo 22 do 27 vozlov. Vsaka stopnja Beaufortove lestvice zajema razpon hitrosti v vozlih.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-034",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Kaj je mrtvo morje?",
		options: [
			{
				id: "a",
				text: "Valovi, ki ostanejo, ko veter poneha, ali pred neurjem pridejo od daleč",
				correct: true,
			},
			{
				id: "b",
				text: "Valovi, ki jih pravkar ustvarja veter, ki piha na tem mestu",
				correct: false,
			},
			{
				id: "c",
				text: "Povsem mirno morje brez valov",
				correct: false,
			},
			{
				id: "d",
				text: "Morje brez toka",
				correct: false,
			},
		],
		explanation:
			"Živo morje (vetrni valovi) ustvarja veter, ki piha na tem mestu. Mrtvo morje so dolgi, zaobljeni valovi brez vetra, ki ostanejo po neurju ali ga napovedujejo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-035",
		area: "meteorologija",
		lesson: "beaufort-i-valovi",
		level: "B",
		type: "single",
		prompt: "Kaj je višina vala?",
		options: [
			{
				id: "a",
				text: "Navpična razdalja od najnižje točke doline do vrha grebena",
				correct: true,
			},
			{
				id: "b",
				text: "Vodoravna razdalja med dvema grebenoma",
				correct: false,
			},
			{
				id: "c",
				text: "Čas med prehodoma dveh grebenov na istem mestu",
				correct: false,
			},
			{
				id: "d",
				text: "Globina morja pod valom",
				correct: false,
			},
		],
		explanation:
			"Višina je navpična razdalja med dolino in grebenom, dolžina je vodoravna razdalja med grebenoma, perioda pa čas med prehodoma dveh grebenov čez isto točko.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-036",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Kakšni sta plima in oseka na Jadranu?",
		options: [
			{
				id: "a",
				text: "Majhni, razlika v gladini je do približno enega metra",
				correct: true,
			},
			{
				id: "b",
				text: "Zelo veliki, tudi do 12 metrov",
				correct: false,
			},
			{
				id: "c",
				text: "Na Jadranu ni plime in oseke",
				correct: false,
			},
			{
				id: "d",
				text: "Ena plima na teden",
				correct: false,
			},
		],
		explanation:
			"Na Jadranu je razlika med visoko in nizko vodo majhna, na severu večja kot na jugu. Na gladino morja vplivata tudi zračni tlak in veter, zlasti jugo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-037",
		area: "meteorologija",
		lesson: "struje-plima-oseka",
		level: "B",
		type: "single",
		prompt: "Kako teče glavni morski tok na Jadranu?",
		options: [
			{
				id: "a",
				text: "Vstopa ob vzhodni (albanski in hrvaški) obali proti severozahodu, izstopa pa ob italijanski",
				correct: true,
			},
			{
				id: "b",
				text: "Vstopa ob italijanski obali, izstopa pa ob hrvaški",
				correct: false,
			},
			{
				id: "c",
				text: "Teče samo od severa proti jugu po sredini morja",
				correct: false,
			},
			{
				id: "d",
				text: "Na Jadranu ni stalnega toka",
				correct: false,
			},
		],
		explanation:
			"Tok vstopa skozi Otrantska vrata, teče ob vzhodni obali proti severozahodu in se vrača ob italijanski obali. Kroži v nasprotni smeri urnega kazalca.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "meteorologija-038",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Kdo pripravlja pomorsko vremensko napoved za Jadran?",
		options: [
			{
				id: "a",
				text: "Državni hidrometeorološki zavod, Pomorski meteorološki centar v Splitu",
				correct: true,
			},
			{
				id: "b",
				text: "Vsaka pristaniška kapitanija zase",
				correct: false,
			},
			{
				id: "c",
				text: "Hrvatski registar brodova",
				correct: false,
			},
			{
				id: "d",
				text: "Ministarstvo turizma",
				correct: false,
			},
		],
		explanation:
			"Pomorsko napoved pripravlja DHMZ, Pomorski meteorološki centar Split. Pristaniške kapitanije jo objavijo, obalne radijske postaje pa oddajajo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "meteorologija-039",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "single",
		prompt: "Kako med plovbo izveš za vremensko napoved?",
		options: [
			{
				id: "a",
				text: "Prek obalnih radijskih postaj VHF ob objavljenih urah v hrvaščini in angleščini",
				correct: true,
			},
			{
				id: "b",
				text: "Samo osebno na pristaniški kapitaniji",
				correct: false,
			},
			{
				id: "c",
				text: "Napoved oddajajo samo enkrat na teden",
				correct: false,
			},
			{
				id: "d",
				text: "Neprekinjeno na kanalu VHF 16",
				correct: false,
			},
		],
		explanation:
			"Obalne radijske postaje (Rijeka, Split, Dubrovnik) oddajajo napoved na svojih kanalih VHF ob objavljenih urah. Za srednji Jadran se posneta napoved neprekinjeno ponavlja tudi na kanalu 67 (starejši priročniki navajajo približno vsakih deset minut). Kanal 16 je namenjen klicem in stiski, daljša sporočila pa sodijo na druge kanale.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "meteorologija-040",
		area: "meteorologija",
		lesson: "prognoza-i-upozorenja",
		level: "B",
		type: "true-false",
		prompt:
			"Pred izplutjem lahko vremensko napoved preveriš tudi na oglasni deski pristaniške kapitanije.",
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
			"Pristaniške kapitanije in njihove izpostave objavijo pomorsko napoved na oglasni deski. Danes je ista napoved na voljo tudi na spletu (meteo.hr).",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
