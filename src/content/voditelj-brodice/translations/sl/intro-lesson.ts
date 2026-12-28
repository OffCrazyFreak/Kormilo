import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "Kako do dovoljenja",
	summary:
		"A ali B, kje se prijaviti, kaj prinesti, približno koliko stane in kako poteka ustni izpit.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"Da lahko na Hrvaškem upravljaš čoln (brodica), potrebuješ **potrdilo o usposobljenosti za voditelja čolna (uvjerenje o osposobljenosti za voditelja brodice)**. Večina ljudi opravlja kategorijo **A** ali **B**.\n\n**Kategorija A (od 15 let)**. Čoln za osebne potrebe do 7 m z motorjem do 15 kW. Območja plovbe od IIIa do IV, največ 6 NM od najbližje obale celine ali otoka.\n\n**Kategorija B (od 16 let)**. Čolni do 15 m in jahte do 18 m za osebne potrebe ali najem brez posadke. Območja plovbe od III do IV, največ 12 NM od najbližje obale celine ali otoka. Čoln z motorjem nad 15 kW smeš upravljati od 18. leta. Kategorija B zadostuje tudi za nekatere gospodarske dejavnosti, denimo za prevoz potnikov na območjih IIIc in IV. Pogoji so odvisni od dejavnosti, območja plovbe in posadke.\n\nVeč o pogojih plovbe preberi v lekciji **Območja plovbe in pooblastila A, B in C**.",
		},
		{
			type: "table",
			level: "common",
			caption: "A ali B: izpit, pristojbina, tečaj in veljavnost",
			columns: ["", "Kategorija A", "Kategorija B"],
			rows: [
				["Izpit", "1 predmet: osnove plovbe", "5 predmetov"],
				["Izpit v hrvaščini", "23,23 EUR", "58,40 EUR"],
				["Izpit v tujem jeziku", "42,47 EUR", "108,83 EUR"],
				["Tečaj", "ni obvezen", "ni obvezen"],
				["Veljavnost", "ni določena", "ni določena"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Kategorija C obstaja, vendar zahteva obvezno usposabljanje v pomorski šoli (več v lekciji Območja plovbe in pooblastila A, B in C), kategorija D za voditelja čolna ne obstaja, če pa si tukaj, verjetno ne potrebuješ nobene od obeh.\n\n**Ali potrebuješ tečaj?** Za A in B ne: pogoja sta samo starost in opravljen izpit. Učiš se lahko sam in se prijaviš neposredno na izpit.\n\nNapovedana je reforma (računalniški del izpita in obvezna praktična vadba za B, pričakovano 2027), vendar do sprejetja velja to, kar bereš tukaj.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Dopolnilni izpit iz radiotelefonije (RTF) je ločen izpit in stane 19,24 EUR, v tujem jeziku pa 34,51 EUR. Radiotelefonija je že predmet izpita za B.\n\n*Pristojbine preverjene 28. 12. 2026.*\n\nZasebni tečaj ni obvezen. Šole zanj zaračunajo približno 100 do 350 EUR, odvisno od šole.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Postopek v 8 korakih**\n\n1. **Izberi kategorijo.** Primerjaj zahtevano starost, plovilo in območje plovbe.\n2. **Izberi, kje opravljaš izpit:** Ministrstvo za morje, promet in infrastrukturo (Ministarstvo mora, prometa i infrastrukture) v Zagrebu (voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 ali 01 6169 250) ali pristaniška kapitanija (lučka kapetanija) na obali: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče ali Dubrovnik.\n3. **Pošlji povpraševanje za termin** (predloga je spodaj). Termini niso enaki v vseh mestih.\n4. **Pripravi dokumente** (seznam je spodaj).\n5. **Pristojbino plačaj** po navodilih urada, pri katerem opravljaš izpit.\n6. **Uči se gradivo:** preglej lekcije, vprašanja in poskusni izpit v aplikaciji.\n7. **Pridi na izpit** ob dogovorjenem času, z osebno izkaznico. Urad ti kraj in čas sporoči vnaprej.\n8. **Rezultat:** komisija ga sporoči takoj po izpitu, potrdilo (v hrvaščini in angleščini) pa prevzameš v uradu.",
		},
		{
			type: "example",
			level: "common",
			title: "Predloga e-sporočila za prijavo",
			markdown:
				"**Zadeva:** Prijava na izpit za voditelja čolna, kategorija B\n\nSpoštovani,\n\nželim se prijaviti na izpit za voditelja čolna, kategorija B.\n\nProsim za informacijo o prvih prostih terminih, potrebni dokumentaciji in podatkih za plačilo pristojbine.\n\nLep pozdrav,\nIme in priimek\nŠtevilka mobilnega telefona",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Če ne znaš hrvaško, piši v angleščini in v sporočilu vprašaj, v katerem jeziku lahko opravljaš izpit.",
		},
		{
			type: "remember",
			level: "common",
			title: "Dokumenti, ki jih običajno zahtevajo",
			items: [
				"Izpolnjena vloga za opravljanje izpita (obrazec ti pošlje urad)",
				"Kopija osebne izkaznice",
				"Če želiš uveljavljati že opravljen izpit iz prve pomoči, predloži pisno dokazilo. Vprašaj urad, ali sprejme kopijo vozniškega dovoljenja.",
				"Dve fotografiji 3 x 3,5 cm",
				"Potrdilo o plačilu pristojbine",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Kako poteka izpit?** Izpit je **ustni**, pred **tričlansko komisijo**. Za A opravljaš en predmet (osnove plovbe), za B pet: pomorsko plovbo; motorje; pomorstvo, predpise in vreme; manevriranje, varnost in prvo pomoč; radiotelefonijo. Pogosto dobiš kratko nalogo na karti (kurz, razdalja, položaj) in zavežeš vozel. Vožnje s čolnom ni.\n\nZa vsak predmet dobiš oceno »izpolnjeno« ali »ni izpolnjeno«, izpit pa je opravljen samo, ko so izpolnjeni vsi predmeti. Uradnega seznama vprašanj ali predpisanega števila ni: kandidati opisujejo od šest ali sedem do okoli trideset vprašanj, izpit s čakanjem pa traja od petnajstih minut do ure. Izpraševalci cenijo, kadar situacijo razložiš s svojimi besedami. Če ne opraviš, se prijaviš na nov termin in praviloma znova plačaš pristojbino. Opravljanje v tujem jeziku je odvisno od urada in termina, zato se dogovori vnaprej.\n\n*Nazadnje preverjeno 23. 11. 2026.*",
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"Več o pogojih plovbe preberi v lekciji Območja plovbe in pooblastila A, B in C.",
		"Tečaj za A in B ni obvezen.",
		"Prijava: ministrstvo v Zagrebu ali pristaniška kapitanija.",
		"Dokumenti: vloga, kopija osebne izkaznice, dve fotografiji in potrdilo o plačilu. Za priznanje opravljenega izpita iz prve pomoči predloži pisno dokazilo.",
		"Pristojbine: A 23,23 EUR, B 58,40 EUR in ločen dopolnilni izpit iz radiotelefonije 19,24 EUR. V tujem jeziku: 42,47, 108,83 in 34,51 EUR.",
		"Izpit je ustni, pred tričlansko komisijo.",
	],
	source: "original",
};

export default lesson;
