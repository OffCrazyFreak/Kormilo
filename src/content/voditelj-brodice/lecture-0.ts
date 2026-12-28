import { INTRO_LESSON } from "@/content/active-course";
import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	...INTRO_LESSON,
	order: 0,
	title: "Kako do dozvole",
	summary:
		"A ili B, gdje se prijaviti, što ponijeti, koliko otprilike košta i kako izgleda usmeni ispit.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"Da bi u Hrvatskoj smio upravljati brodicom, trebaš **uvjerenje o osposobljenosti za voditelja brodice**. Većina ljudi polaže kategoriju **A** ili **B**.\n\n**Kategorija A (od 15 godina)**. Brodica za osobne potrebe do 7 m s motorom do 15 kW. Područja IIIa do IV, najviše 6 NM od najbliže obale kopna ili otoka.\n\n**Kategorija B (od 16 godina)**. Brodice do 15 m i jahte do 18 m za osobne potrebe ili najam bez posade. Područja III do IV, najviše 12 NM od najbliže obale kopna ili otoka. Brodicom s motorom jačim od 15 kW smiješ upravljati od 18 godina. Za neke gospodarske namjene dovoljna je B, primjerice za prijevoz putnika u područjima IIIc i IV. Uvjeti ovise o namjeni, području plovidbe i posadi.\n\nViše o uvjetima plovidbe pročitaj u lekciji **Područja plovidbe i ovlasti A, B i C**.",
		},
		{
			type: "table",
			level: "common",
			caption: "A ili B: ispit, naknada, tečaj i rok valjanosti",
			columns: ["", "Kategorija A", "Kategorija B"],
			rows: [
				["Ispit", "1 predmet: osnove plovidbe", "5 predmeta"],
				["Ispit na hrvatskom", "23,23 EUR", "58,40 EUR"],
				["Ispit na stranom jeziku", "42,47 EUR", "108,83 EUR"],
				["Tečaj", "nije obavezan", "nije obavezan"],
				["Rok valjanosti", "nije propisan", "nije propisan"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Kategorija C postoji, ali traži obaveznu izobrazbu u pomorskom učilištu (više u lekciji Područja plovidbe i ovlasti A, B i C), kategorija D za voditelja brodice ne postoji, a ako si ovdje, vjerojatno ti ne treba ni jedna ni druga.\n\n**Treba li tečaj?** Za A i B ne treba: uvjet su samo dob i položen ispit. Možeš učiti sam i prijaviti se ravno na ispit.\n\nNajavljena je reforma (računalni dio ispita i obavezna praktična nastava za B, očekivano 2027.), ali dok se ne donese, vrijedi ovo što čitaš.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Dopunski ispit iz radiotelefonije (RTF) zaseban je ispit s naknadom od 19,24 EUR, a na stranom jeziku 34,51 EUR. Radiotelefonija je već predmet ispita za B.\n\n*Naknade provjerene 28.12.2026.*\n\nPrivatni tečaj nije obavezan. Škole ga naplaćuju oko 100 do 350 EUR, ovisno o školi.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Postupak u 8 koraka**\n\n1. **Odaberi kategoriju.** Usporedi dob, plovilo i područje plovidbe.\n2. **Odaberi gdje polažeš:** Ministarstvo mora, prometa i infrastrukture u Zagrebu (voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 ili 01 6169 250) ili lučka kapetanija na obali: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče ili Dubrovnik.\n3. **Pošalji upit za termin** (predložak je ispod). Termini nisu isti u svim gradovima.\n4. **Pripremi dokumente** (popis ispod).\n5. **Uplati naknadu** prema uputama ureda u kojem polažeš.\n6. **Uči gradivo:** prođi lekcije, pitanja i probni ispit u aplikaciji.\n7. **Dođi na ispit** u dogovoreno vrijeme, s osobnom iskaznicom. Ured ti javlja mjesto i vrijeme unaprijed.\n8. **Rezultat:** povjerenstvo ga kaže odmah nakon ispita, a uvjerenje (na hrvatskom i engleskom) preuzimaš u uredu.",
		},
		{
			type: "example",
			level: "common",
			title: "Predložak e-maila za prijavu",
			markdown:
				"**Predmet:** Prijava ispita za voditelja brodice kategorije B\n\nPoštovani,\n\nželim prijaviti ispit za voditelja brodice kategorije B.\n\nMolim Vas informaciju o prvim slobodnim terminima, potrebnoj dokumentaciji i podacima za uplatu naknade.\n\nLijep pozdrav,\nIme i prezime\nBroj mobitela",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Ako ne znaš hrvatski, piši na engleskom i u poruci pitaj na kojem jeziku možeš polagati.",
		},
		{
			type: "remember",
			level: "common",
			title: "Dokumenti koje obično traže",
			items: [
				"Ispunjena molba za polaganje ispita (ured ti pošalje obrazac)",
				"Preslika osobne iskaznice",
				"Ako želiš da ti priznaju već položen ispit iz prve pomoći, priloži pisani dokaz. Pitaj ured prihvaća li presliku vozačke dozvole.",
				"Dvije fotografije 3 x 3,5 cm",
				"Potvrda o uplati naknade",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				'**Kako izgleda ispit?** Ispit je **usmeni**, pred **tročlanim povjerenstvom**. Za A polažeš jedan predmet (osnove plovidbe), a za B pet: pomorsku plovidbu; motoristiku; pomorstvo, propise i meteorologiju; manevriranje, sigurnost i prvu pomoć; radiotelefoniju. Često dobiješ kratki zadatak na karti (kurs, udaljenost, pozicija) i zavežeš uzao. Vožnje brodicom nema.\n\nZa svaki predmet dobiješ ocjenu "zadovoljio" ili "nije zadovoljio", a ispit je položen samo kad su zadovoljeni svi predmeti. Službenog popisa pitanja ni propisanog broja nema: kandidati opisuju od šest-sedam do tridesetak pitanja, a ispit s čekanjem traje od petnaestak minuta do sat vremena. Ispitivači cijene kad situaciju objasniš svojim riječima. Ako ne položiš, prijavljuješ novi termin i u pravilu ponovno plaćaš naknadu. Polaganje na stranom jeziku ovisi o uredu i terminu, pa ga dogovori unaprijed.\n\n*Zadnje provjereno 23.11.2026.*',
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"Više o uvjetima plovidbe pročitaj u lekciji Područja plovidbe i ovlasti A, B i C.",
		"Tečaj za A i B nije obavezan.",
		"Prijava: Ministarstvo u Zagrebu ili lučka kapetanija.",
		"Dokumenti: molba, preslika osobne, dvije fotografije i potvrda o uplati. Za priznavanje položene prve pomoći priloži pisani dokaz.",
		"Naknade: A 23,23 EUR, B 58,40 EUR i zaseban dopunski ispit iz radiotelefonije 19,24 EUR. Na stranom jeziku: 42,47, 108,83 i 34,51 EUR.",
		"Ispit je usmeni, pred tročlanim povjerenstvom.",
	],
	source: "original",
};

export default lesson;
