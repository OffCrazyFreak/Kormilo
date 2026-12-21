import type { IQuestion } from "@/content/types";

const translation: IQuestion[] = [
	{
		id: "propisi-001",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Katera dolžina trupa ustreza hrvaškemu pojmu brodica (čoln)?",
		options: [
			{
				id: "a",
				text: "Več kot 2,5 m in največ 15 m",
				correct: true,
			},
			{
				id: "b",
				text: "Več kot 5 m in največ 24 m",
				correct: false,
			},
			{
				id: "c",
				text: "Katera koli dolžina, če ima plovilo motor",
				correct: false,
			},
			{
				id: "d",
				text: "Največ 12 m",
				correct: false,
			},
		],
		explanation:
			"Brodica je morsko plovilo, daljše od 2,5 m in dolgo največ 15 m, ali plovilo z motorji z več kot 5 kW moči, ki sme prevažati največ 12 potnikov.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-002",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Kaj je jahta?",
		options: [
			{
				id: "a",
				text: "Vsako plovilo s kabino",
				correct: false,
			},
			{
				id: "b",
				text: "Plovilo za šport in razvedrilo, daljše od 15 m, ki sme poleg posadke prevažati največ 12 potnikov",
				correct: true,
			},
			{
				id: "c",
				text: "Jadrnica, daljša od 10 m",
				correct: false,
			},
			{
				id: "d",
				text: "Plovilo z dovoljenjem za prevoz več kot 12 potnikov",
				correct: false,
			},
		],
		explanation:
			"Jahta je namenjena športu in razvedrilu, je daljša od 15 m in sme poleg posadke prevažati največ 12 potnikov, ne glede na to, ali se oddaja v najem.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-003",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Plovilo, dolgo 12 m, ima dovoljenje za prevoz 40 potnikov. Kako ga razvršča predpis?",
		options: [
			{
				id: "a",
				text: "Kot čoln, ker je krajše od 15 m",
				correct: false,
			},
			{
				id: "b",
				text: "Kot jahto",
				correct: false,
			},
			{
				id: "c",
				text: "Kot ladjo, ker sme prevažati več kot 12 potnikov",
				correct: true,
			},
		],
		explanation:
			"Ladja je plovilo, daljše od 15 m, ali plovilo z dovoljenjem za prevoz več kot 12 potnikov. Zadostuje eden od teh dveh pogojev, zato je lahko ladja tudi krajše plovilo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-004",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt:
			"Koliko oseb se lahko hkrati prevaža na plovilu, dolgem največ 2,5 m?",
		options: [
			{
				id: "a",
				text: "Ena",
				correct: false,
			},
			{
				id: "b",
				text: "Dve",
				correct: true,
			},
			{
				id: "c",
				text: "Tri",
				correct: false,
			},
			{
				id: "d",
				text: "Kolikor jih gre na plovilo",
				correct: false,
			},
		],
		explanation:
			"Na plovilu, dolgem največ 2,5 m, se smeta hkrati prevažati največ dve osebi.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 6. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-005",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt:
			"Gumenjak, dolg 2,3 m, z motorjem z močjo 6 kW je po predpisu brodica (čoln).",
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
			"Gumenjak je krajši od 2,5 m, vendar skupna moč motorja presega 5 kW, zato se šteje za čoln.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. člen",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-006",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Kdo se ne šteje med potnike?",
		options: [
			{
				id: "a",
				text: "Otrok, mlajši od enega leta",
				correct: true,
			},
			{
				id: "b",
				text: "Otrok, mlajši od 12 let",
				correct: false,
			},
			{
				id: "c",
				text: "Lastnik čolna, kadar ga ne upravlja",
				correct: false,
			},
			{
				id: "d",
				text: "Prijatelj, ki prevoza ne plača",
				correct: false,
			},
		],
		explanation:
			"Potnik je vsaka oseba na plovilu razen otroka, mlajšega od enega leta, in oseb, zaposlenih na plovilu.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-007",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "true-false",
		prompt: "Kajak, dolg 4 m, je po predpisu brodica (čoln).",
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
			"Kanuji, kajaki, gondole, vodna kolesa in deske so izrecno izvzeti iz te kategorije, ne glede na dolžino.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 4. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-008",
		area: "propisi",
		lesson: "pojmovi",
		level: "B",
		type: "single",
		prompt: "Osebno plovilo z vodnim curkom (vodni skuter) je čoln, krajši od:",
		options: [
			{
				id: "a",
				text: "2,5 m",
				correct: false,
			},
			{
				id: "b",
				text: "4 m",
				correct: true,
			},
			{
				id: "c",
				text: "6 m",
				correct: false,
			},
			{
				id: "d",
				text: "7 m",
				correct: false,
			},
		],
		explanation:
			"Vodni skuter je čoln, krajši od 4 m, z motorjem in vodno črpalko, na katerem oseba sedi, stoji ali kleči.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-009",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Kako daleč od najbližje obale sega območje plovbe III?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "III",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "6 NM",
				correct: false,
			},
			{
				id: "b",
				text: "12 NM",
				correct: true,
			},
			{
				id: "c",
				text: "20 NM",
				correct: false,
			},
			{
				id: "d",
				text: "Do meje teritorialnega morja",
				correct: false,
			},
		],
		explanation:
			"Območje III sega do 12 NM od najbližje obale celine ali otoka. Znotraj njega so ožja območja IIIa (6 NM), IIIb (3 NM) in IIIc (1 NM).",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-010",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Kje je meja območja plovbe II?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "II",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Celotno Jadransko morje",
				correct: false,
			},
			{
				id: "b",
				text: "20 NM od najbližje obale celine ali otoka",
				correct: true,
			},
			{
				id: "c",
				text: "12 NM od celinske obale",
				correct: false,
			},
			{
				id: "d",
				text: "Notranje morske vode Hrvaške",
				correct: false,
			},
		],
		explanation:
			"Območje II trenutno zajema plovbo do 20 NM od najbližje obale.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-011",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Do katere oddaljenosti od obale sega območje IIIb?",
		media: {
			visual: "navigation-areas-map",
			props: {
				highlight: "IIIb",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "1 NM",
				correct: false,
			},
			{
				id: "b",
				text: "3 NM",
				correct: true,
			},
			{
				id: "c",
				text: "6 NM",
				correct: false,
			},
			{
				id: "d",
				text: "12 NM",
				correct: false,
			},
		],
		explanation:
			"IIIa sega do 6 NM, IIIb do 3 NM in IIIc do 1 NM od obale celine ali otoka.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. člen",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-012",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "common",
		type: "single",
		prompt: "Kaj zajema območje plovbe IV?",
		options: [
			{
				id: "a",
				text: "Morje do 1 NM od obale",
				correct: false,
			},
			{
				id: "b",
				text: "Pristanišča, zalive, rečna ustja in reke, dokler so plovne z morja",
				correct: true,
			},
			{
				id: "c",
				text: "Samo marine",
				correct: false,
			},
			{
				id: "d",
				text: "Vsa jezera in reke na Hrvaškem",
				correct: false,
			},
		],
		explanation:
			"Območje IV zajema pristanišča, zalive, rečna ustja in reke do meje, do katere so plovne z morske strani.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-013",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "single",
		prompt: "Kakšen čoln sme upravljati voditelj čolna kategorije A?",
		options: [
			{
				id: "a",
				text: "Čoln za osebno uporabo do 7 m z motorjem do 15 kW",
				correct: true,
			},
			{
				id: "b",
				text: "Čoln do 12 m z motorjem do 30 kW",
				correct: false,
			},
			{
				id: "c",
				text: "Kateri koli čoln, vendar samo v pristanišču",
				correct: false,
			},
			{
				id: "d",
				text: "Jahto do 18 m",
				correct: false,
			},
		],
		explanation:
			"Kategorija A zajema čolne za osebno uporabo, dolge do 7 m, s pogonskim motorjem do 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 in spremembe), 70. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-014",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "A",
		type: "multi",
		prompt: "V katerih območjih sme pluti voditelj čolna kategorije A?",
		media: {
			visual: "navigation-areas-map",
			props: {
				certificate: "A",
			},
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "IIIa",
				correct: true,
			},
			{
				id: "b",
				text: "IIIc",
				correct: true,
			},
			{
				id: "c",
				text: "IV",
				correct: true,
			},
			{
				id: "d",
				text: "III (do 12 NM)",
				correct: false,
			},
		],
		explanation:
			"Kategorija A dovoljuje plovbo v območjih IIIa, IIIb, IIIc in IV, torej največ 6 NM od obale. Za območje III do 12 NM potrebuješ B.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 in spremembe), 70. člen",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-015",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "true-false",
		prompt:
			"Oseba, stara 16 let, sme s potrdilom B upravljati čoln z motorjem z močjo 20 kW.",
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
			"Čoln z motorjem, močnejšim od 15 kW, sme voditelj B upravljati šele, ko dopolni 18 let. Do takrat je meja 15 kW.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 in spremembe), 70. člen",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-016",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt: "Koliko let moraš imeti za potrdilo voditelja čolna kategorije B?",
		options: [
			{
				id: "a",
				text: "Najmanj 15",
				correct: false,
			},
			{
				id: "b",
				text: "Najmanj 16",
				correct: true,
			},
			{
				id: "c",
				text: "Najmanj 18",
				correct: false,
			},
			{
				id: "d",
				text: "Najmanj 21",
				correct: false,
			},
		],
		explanation:
			"Za kategorijo B moraš imeti najmanj 16 let, za A 15 in za C 18 let.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 in spremembe), 52. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-017",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"Do katere dolžine sme voditelj čolna kategorije B upravljati jahto za osebne namene?",
		options: [
			{
				id: "a",
				text: "Do 15 m",
				correct: false,
			},
			{
				id: "b",
				text: "Do 18 m",
				correct: true,
			},
			{
				id: "c",
				text: "Do 24 m",
				correct: false,
			},
			{
				id: "d",
				text: "Jahte ne sme upravljati",
				correct: false,
			},
		],
		explanation:
			"Potrdilo B dovoljuje upravljanje jahte do 18 m za osebno uporabo ali jahte, najete brez posadke. Pri jahtah je meja dolžine 18 m.",
		ruleRef:
			"Pravilnik o brodicama i jahtama (NN 27/05 in spremembe), 81. člen v povezavi z NN 13/20, 48. člen",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-018",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt:
			"V katerem območju sme pluti vodni skuter (osebno plovilo z vodnim curkom)?",
		options: [
			{
				id: "a",
				text: "Samo v IIIc",
				correct: true,
			},
			{
				id: "b",
				text: "Do IIIa",
				correct: false,
			},
			{
				id: "c",
				text: "V celotnem območju III",
				correct: false,
			},
			{
				id: "d",
				text: "Samo v pristaniščih",
				correct: false,
			},
		],
		explanation:
			"Vodni skuter sme pluti samo v območju IIIc, do 1 NM od obale, in sicer v notranjih morskih vodah in teritorialnem morju Hrvaške.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. člen",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-019",
		area: "propisi",
		lesson: "podrucja-i-ovlasti",
		level: "B",
		type: "single",
		prompt: "Čoln je izdelan v kategoriji zasnove D. Kje sme pluti?",
		options: [
			{
				id: "a",
				text: "Samo v območju IV",
				correct: true,
			},
			{
				id: "b",
				text: "Do območja III",
				correct: false,
			},
			{
				id: "c",
				text: "Povsod, če ima voditelj kategorijo B",
				correct: false,
			},
		],
		explanation:
			"Kategorija zasnove pove, za kakšne razmere na morju je plovilo izdelano. Kategorija D ustreza samo območju IV, ne glede na potrdilo voditelja.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 37. člen",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-020",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "multi",
		prompt: "Katere listine morajo biti na čolnu za osebne namene med plovbo?",
		options: [
			{
				id: "a",
				text: "Vpisni list čolna",
				correct: true,
			},
			{
				id: "b",
				text: "Potrdilo o usposobljenosti voditelja čolna",
				correct: true,
			},
			{
				id: "c",
				text: "Račun za nakup čolna",
				correct: false,
			},
			{
				id: "d",
				text: "Potrdilo o gradnji",
				correct: false,
			},
		],
		explanation:
			"Vpisni list in potrdilo voditelja morata biti ves čas na plovilu. Račun in potrdilo o gradnji potrebuješ pri vpisu, ne med plovbo.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-021",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt: 'Na čolnu je oznaka "ST 123456". Za kakšen čoln gre?',
		options: [
			{
				id: "a",
				text: "Za čoln za osebno uporabo, vpisan v Splitu",
				correct: true,
			},
			{
				id: "b",
				text: "Za čoln za gospodarske namene, vpisan v Splitu",
				correct: false,
			},
			{
				id: "c",
				text: "Za čoln za javne namene",
				correct: false,
			},
			{
				id: "d",
				text: "Za tuj čoln na začasnem obisku",
				correct: false,
			},
		],
		explanation:
			'Pri čolnu za osebne namene črke pristanišča vpisa stojijo pred NIB. Čoln za gospodarske namene bi imel oznako "123456 ST", za javne namene pa "RH 123456 ST".',
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-022",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt: "Za kateri čoln je obvezna polica zavarovanja odgovornosti?",
		options: [
			{
				id: "a",
				text: "Za vsak čoln, daljši od 5 m",
				correct: false,
			},
			{
				id: "b",
				text: "Za čoln z motorjem s skupno močjo nad 15 kW",
				correct: true,
			},
			{
				id: "c",
				text: "Samo za čoln za gospodarske namene",
				correct: false,
			},
			{
				id: "d",
				text: "Samo za čoln, ki pluje v območju III",
				correct: false,
			},
		],
		explanation:
			"Vsi domači in tuji čolni s pogonskim motorjem, močnejšim od 15 kW, morajo v hrvaških vodah imeti veljavno polico zavarovanja odgovornosti.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 8. člen",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-023",
		area: "propisi",
		lesson: "isprave-i-upis",
		level: "B",
		type: "single",
		prompt:
			"Kateri čoln mora lastnik s prebivališčem na Hrvaškem vpisati v evidenco čolnov?",
		options: [
			{
				id: "a",
				text: "Samo čoln, daljši od 7 m",
				correct: false,
			},
			{
				id: "b",
				text: "Čoln, daljši od 2,5 m, ali čoln z motorjem, močnejšim od 5 kW",
				correct: true,
			},
			{
				id: "c",
				text: "Samo čoln z vgrajenim motorjem",
				correct: false,
			},
			{
				id: "d",
				text: "Samo čoln, ki ga oddaja v najem",
				correct: false,
			},
		],
		explanation:
			"Za lastnika s Hrvaške je obvezen vpis čolna, daljšega od 2,5 m, ali čolna s skupno močjo motorja nad 5 kW.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-024",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"V kakšnem roku moraš pristaniški kapitaniji prijaviti pomorsko nezgodo?",
		options: [
			{
				id: "a",
				text: "Najpozneje v 12 urah od nezgode",
				correct: true,
			},
			{
				id: "b",
				text: "Najpozneje v 3 dneh",
				correct: false,
			},
			{
				id: "c",
				text: "Do konca sezone",
				correct: false,
			},
			{
				id: "d",
				text: "Samo, če je kdo poškodovan",
				correct: false,
			},
		],
		explanation:
			"Nezgodo prijavi v največ 12 urah od dogodka ali od trenutka, ko zanjo izveš. Hujšo nesrečo prijavi takoj.",
		ruleRef: "Pravilnik o brodicama, čamcima i jahtama (NN 13/20), 7. člen",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-025",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Čoln je bil udeležen v pomorski nesreči. Kaj mora lastnik storiti pred nadaljnjo plovbo?",
		options: [
			{
				id: "a",
				text: "Zaprositi za izredni pregled",
				correct: true,
			},
			{
				id: "b",
				text: "Počakati na naslednji redni pregled",
				correct: false,
			},
			{
				id: "c",
				text: "Samo obvestiti zavarovalnico",
				correct: false,
			},
			{
				id: "d",
				text: "Nič, če čoln še pluje",
				correct: false,
			},
		],
		explanation:
			"Po nesreči je treba ponovno ugotoviti sposobnost čolna za plovbo. Lastnik zato pred nadaljnjo plovbo zaprosi za izredni pregled.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-026",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt:
			"Kako pogosto ima redni pregled čoln za gospodarske namene, mlajši od 20 let?",
		options: [
			{
				id: "a",
				text: "Vsako leto",
				correct: false,
			},
			{
				id: "b",
				text: "Vsaki 2 leti",
				correct: true,
			},
			{
				id: "c",
				text: "Vsakih 5 let",
				correct: false,
			},
			{
				id: "d",
				text: "Samo ob menjavi lastnika",
				correct: false,
			},
		],
		explanation:
			"Čolni za gospodarske in javne namene, stari do 20 let, imajo redni pregled vsaki 2 leti, na suhem pa vsaka 4 leta.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-027",
		area: "propisi",
		lesson: "pregledi",
		level: "B",
		type: "single",
		prompt: "Kdo pregleduje jahte in ugotavlja njihovo sposobnost za plovbo?",
		options: [
			{
				id: "a",
				text: "Hrvaški register ladij (HRB)",
				correct: true,
			},
			{
				id: "b",
				text: "Pristaniška uprava",
				correct: false,
			},
			{
				id: "c",
				text: "Hrvaški hidrografski inštitut",
				correct: false,
			},
			{
				id: "d",
				text: "Plovput",
				correct: false,
			},
		],
		explanation:
			"Čolne pregleduje pristaniška kapitanija ali njena izpostava. Jahte pregleduje Hrvaški register ladij, ki izda potrdilo o sposobnosti jahte za plovbo.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-028",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Na koliko se sme 8 m dolg motorni čoln pri običajni plovbi najbolj približati obali?",
		options: [
			{
				id: "a",
				text: "20 m",
				correct: false,
			},
			{
				id: "b",
				text: "50 m",
				correct: true,
			},
			{
				id: "c",
				text: "150 m",
				correct: false,
			},
			{
				id: "d",
				text: "200 m",
				correct: false,
			},
		],
		explanation:
			"Pri običajni plovbi ohranjaj od obale vsaj 50 m s plovilom, krajšim od 15 m, 150 m s plovilom od 15 do manj kot 30 m in 300 m s plovilom dolžine 30 m ali več. Obali se smeš približati pri vplutju v pristanišče ali izplutju iz njega, pri sidranju ali pristajanju ob obali ali če to zahteva potek plovne poti. Upočasni toliko, da lahko hitro in brez težav zaviješ in se ustaviš.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 49. člen, prvi in drugi odstavek (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-029",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Kje sme glisirati gliser ali vodni skuter?",
		options: [
			{
				id: "a",
				text: "Več kot 50 m od obale",
				correct: false,
			},
			{
				id: "b",
				text: "Več kot 150 m od obale",
				correct: false,
			},
			{
				id: "c",
				text: "Več kot 300 m od obale, kjer glisiranje ni prepovedano",
				correct: true,
			},
			{
				id: "d",
				text: "Povsod zunaj pristanišča",
				correct: false,
			},
		],
		explanation:
			"Glisirati smeš samo več kot 300 m od obale in le tam, kjer kapitanija tega ni prepovedala.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 50. člen, 2. odstavek (NN 52/25)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-030",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"S kakšno največjo hitrostjo smeš pluti v pasu do 300 m od obale, če ni določeno drugače?",
		options: [
			{
				id: "a",
				text: "3 vozle",
				correct: false,
			},
			{
				id: "b",
				text: "5 vozlov",
				correct: false,
			},
			{
				id: "c",
				text: "8 vozlov",
				correct: true,
			},
			{
				id: "d",
				text: "10 vozlov",
				correct: false,
			},
		],
		explanation:
			"V pasu do 300 m od obale smeš pluti z največ 8 vozli in s posebno previdnostjo (NN 52/25, 50. člen, 1. odstavek).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 50. člen, 1. odstavek (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-031",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "single",
		prompt: "Kdo nadzoruje čoln, njegovo opremo, listine in posadko?",
		options: [
			{
				id: "a",
				text: "Pristaniška kapitanija in njene izpostave",
				correct: true,
			},
			{
				id: "b",
				text: "Turistična organizacija",
				correct: false,
			},
			{
				id: "c",
				text: "Marina, v kateri je čoln privezan",
				correct: false,
			},
			{
				id: "d",
				text: "Hrvaški hidrografski inštitut",
				correct: false,
			},
		],
		explanation:
			"Nadzor čolnov izvajajo pooblaščene osebe in inšpektorji pristaniških kapitanij in njihovih izpostav.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-032",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Kakšno bojo vleče potapljač za seboj na površini morja?",
		options: [
			{
				id: "a",
				text: "Modro, s premerom najmanj 20 cm",
				correct: false,
			},
			{
				id: "b",
				text: "Rumeno ali oranžno, s premerom najmanj 30 cm",
				correct: true,
			},
			{
				id: "c",
				text: "Belo z rdečo črto, poljubne velikosti",
				correct: false,
			},
			{
				id: "d",
				text: "Zeleno, s premerom najmanj 50 cm",
				correct: false,
			},
		],
		explanation:
			"Oseba, ki se ukvarja s podvodnim ribolovom ali drugo dejavnostjo pod vodo, mora za seboj po površju vleči rumeno ali oranžno bojo s premerom najmanj 30 cm (NN 72/21, 51. člen). Ko jo opaziš, upočasni in jo obpluj v širokem loku.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-033",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "true-false",
		prompt:
			"Dobra praksa je, da potnike izkrcaš pred točenjem in jih znova vkrcaš šele po točenju.",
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
			"Bencinski hlapi se zlahka vžgejo, zato je med točenjem varneje, če je na čolnu samo posadka. Veljavni predpis tega izrecno ne zahteva. Pravilnik o redu u lukama (NN 72/21, 38. člen) pri oskrbi z gorivom napotuje na predpise o nevarnih snoveh.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-034",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "single",
		prompt:
			"Čoln, dolg 9 m, pluje 0,5 NM od vhoda v pristanišče in sreča velik trajekt. Kaj velja?",
		options: [
			{
				id: "a",
				text: "Čoln se mora umakniti trajektu",
				correct: true,
			},
			{
				id: "b",
				text: "Prednost ima plovilo z desne strani",
				correct: false,
			},
			{
				id: "c",
				text: "Trajekt se mora umakniti, ker je hitrejši",
				correct: false,
			},
			{
				id: "d",
				text: "Prednost ima plovilo, ki prvo odda zvočni signal",
				correct: false,
			},
		],
		explanation:
			"Plovila do dolžine 20 m se morajo v pristaniščih in v polkrogu 1 NM od vhoda v pristanišče umakniti večjim plovilom (NN 52/25, 46. člen, 1. odstavek).",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 46. člen, 1. odstavek (NN 52/25)",
		difficulty: 3,
		source: "original",
	},
	{
		id: "propisi-035",
		area: "propisi",
		lesson: "red-u-lukama",
		level: "B",
		type: "multi",
		prompt: "Kaj je v pristanišču prepovedano?",
		options: [
			{
				id: "a",
				text: "Privezati čoln na plovno oznako",
				correct: true,
			},
			{
				id: "b",
				text: "Kopanje ali potapljanje",
				correct: true,
			},
			{
				id: "c",
				text: "Pluti z zmanjšano hitrostjo do priveza",
				correct: false,
			},
			{
				id: "d",
				text: "Pustiti propeler v pogonu, ko ne manevriraš",
				correct: true,
			},
		],
		explanation:
			"V pristanišču se ne smeš privezati na objekte za varnost plovbe (45. člen, 1. odstavek, 3. točka) in ne smeš pustiti propelerja v pogonu, razen za potreben manever (11. točka). Kopanje, plavanje in potapljanje so v pristanišču prepovedani brez izjem (49. člen). Proti privezu pluj počasi.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 45. in 49. člen (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-036",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Najmanj kako daleč od obale naravnega kopališča smeš sidrati?",
		options: [
			{
				id: "a",
				text: "50 m",
				correct: false,
			},
			{
				id: "b",
				text: "100 m",
				correct: false,
			},
			{
				id: "c",
				text: "150 m",
				correct: true,
			},
			{
				id: "d",
				text: "300 m",
				correct: false,
			},
		],
		explanation:
			"Sidranje manj kot 150 m od obale naravnega kopališča prepoveduje 53. člen, 9. odstavek, NN 52/25.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe, 53. člen, 9. odstavek (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-037",
		area: "propisi",
		lesson: "propisi-i-nadleznost",
		level: "B",
		type: "true-false",
		prompt:
			"Za kategorijo B je že obvezno praktično usposabljanje pred izpitom.",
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
			"Praktično usposabljanje za B je šele napovedano v reformi. Predpis še ni sprejet, zato za A in B še vedno veljata le zahtevana starost in opravljen izpit.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-038",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "true-false",
		prompt:
			"Pred izpitom za voditelja čolna kategorije A ali B moraš opraviti tečaj.",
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
			"Za A in B zadoščata zahtevana starost in opravljen izpit. Tečaj ti lahko pomaga, vendar ni obvezen.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-039",
		area: "propisi",
		lesson: "kako-do-dozvole",
		level: "common",
		type: "single",
		prompt: "Kako poteka izpit za voditelja čolna?",
		options: [
			{
				id: "a",
				text: "Ustni izpit pred tričlansko komisijo",
				correct: true,
			},
			{
				id: "b",
				text: "Računalniški test z 20 vprašanji",
				correct: false,
			},
			{
				id: "c",
				text: "Vožnja s čolnom z izpraševalcem",
				correct: false,
			},
			{
				id: "d",
				text: "Pisni test, ki ga pošlješ po pošti",
				correct: false,
			},
		],
		explanation:
			"Izpit je ustni in poteka pred tričlansko komisijo po predmetih. Računalniški izpit in praktična vožnja sta za zdaj samo napovedana.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-040",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt:
			"Kakšna je splošna omejitev oddaljenosti od obale pri plavanju na naravnem kopališču?",
		options: [
			{
				id: "a",
				text: "Največ 50 m",
				correct: false,
			},
			{
				id: "b",
				text: "Največ 100 m",
				correct: true,
			},
			{
				id: "c",
				text: "Največ 150 m",
				correct: false,
			},
			{
				id: "d",
				text: "Največ 300 m",
				correct: false,
			},
		],
		explanation:
			"Na urejenem kopališču plavaj znotraj ograde iz boj in vrvi. Na naravnem kopališču je splošna meja 100 m od obale. Dlje lahko plavaš, če značilnosti kopališča, na primer plitvine ali grebeni, onemogočajo plovbo. Luška kapitanija lahko zunaj te meje odobri tudi organizirano športno dejavnost. Če greš v vodo s plovila, se lahko kopaš tik ob njem, če je varno zasidrano, je propeler izključen in kopanje ne ogroža plovbe ali kopalcev (NN 72/21, 53. člen).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 53. člen (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-041",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "single",
		prompt: "Kje smejo kopalci plavati na urejenem kopališču?",
		options: [
			{
				id: "a",
				text: "Samo znotraj ograjenega vodnega prostora kopališča",
				correct: true,
			},
			{
				id: "b",
				text: "Do 100 m od obale, tudi zunaj ograje",
				correct: false,
			},
			{
				id: "c",
				text: "Do 50 m od ograje",
				correct: false,
			},
			{
				id: "d",
				text: "Povsod, kjer ni čolnov",
				correct: false,
			},
		],
		explanation:
			"Na urejenem kopališču smejo kopalci plavati samo znotraj ograjenega vodnega prostora (NN 72/21, 53. člen, 1. odstavek). Ograjo sestavljajo boje in vrv.",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 53. člen (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-042",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Kopalec sme plavati zunaj ograje urejenega kopališča, če je dober plavalec.",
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
			"Prepoved plavanja zunaj ograjenega vodnega prostora urejenega kopališča velja za vse, ne glede na plavalno znanje (NN 72/21, 53. člen, 1. odstavek).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 53. člen (NN 72/21)",
		difficulty: 1,
		source: "original",
	},
	{
		id: "propisi-043",
		area: "propisi",
		lesson: "plovidba-uz-obalu",
		level: "B",
		type: "true-false",
		prompt:
			"Motorni čoln sme počasi prečkati urejeno kopališče, če pazi na kopalce.",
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
			"V območju urejenega kopališča je plovba plovil prepovedana (NN 72/21, 50. člen, 2. odstavek). Dovoljeni sta le vodno kolo in deska za veslanje (NN 52/25, 49. člen, 5. odstavek).",
		ruleRef:
			"Pravilnik o uvjetima i načinu održavanja reda u lukama, 50. člen, 2. odstavek (NN 72/21)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "propisi-044",
		area: "propisi",
		lesson: "nezgode-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"Koliko alkohola v krvi sme imeti največ voditelj čolna med plovbo?",
		options: [
			{
				id: "a",
				text: "Nič, 0,0 g/kg",
				correct: false,
			},
			{
				id: "b",
				text: "Največ 0,5 g/kg",
				correct: true,
			},
			{
				id: "c",
				text: "Največ 0,8 g/kg",
				correct: false,
			},
			{
				id: "d",
				text: "Največ 1,0 g/kg",
				correct: false,
			},
		],
		explanation:
			"Poveljnik, član posadke in voditelj čolna imajo lahko v krvi največ 0,5 g/kg alkohola (Pomorski zakonik, 134. člen, 2. odstavek). Droge in druge snovi, ki vplivajo na zavest, so v celoti prepovedane.",
		ruleRef: "Pomorski zakonik, 134. člen, 2. odstavek",
		difficulty: 1,
		source: "original",
	},
];

export default translation;
