import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "plovilo",
		area: "propisi",
		term: "plovilo",
		aka: ["plovni objekt"],
		definition:
			"Splošno ime za vse, kar plava in služi za plovbo, od čolna na vesla do ladje. Čoln, jahta in ladja so vrste plovil.",
		lesson: "pojmovi",
	},
	{
		id: "brodica",
		area: "propisi",
		term: "čoln (brodica)",
		definition:
			"Plovilo za morje z največ 12 potniki. Njegov trup je daljši od 2,5 m in dolg največ 15 m ali pa imajo njegovi motorji skupaj več kot 5 kW.",
		lesson: "pojmovi",
	},
	{
		id: "jahta",
		area: "propisi",
		term: "jahta",
		definition:
			"Plovilo za šport in razvedrilo, daljše od 15 m, za daljše bivanje na morju, tudi kadar se oddaja. Poleg posadke sme prevažati največ 12 potnikov.",
		lesson: "pojmovi",
	},
	{
		id: "brod",
		area: "propisi",
		term: "ladja (brod)",
		definition:
			"Plovilo, daljše od 15 m ali pooblaščeno za več kot 12 potnikov, npr. potniška, tovorna ali ribiška ladja. Čoln in jahta v predpisu nista ladji.",
		lesson: "pojmovi",
	},
	{
		id: "camac",
		area: "propisi",
		term: "čamac (čoln za celinske vode)",
		definition:
			"Plovilo samo za celinske vode, npr. reke in jezera, ne za morje. Pravilnik o brodicama, čamcima i jahtama ureja tudi čamce.",
	},
	{
		id: "brodica-za-osobne-potrebe",
		area: "propisi",
		term: "čoln za osebne potrebe",
		aka: ["osebni čoln"],
		definition:
			"Čoln za šport in razvedrilo, brez zaslužka. Pooblastila kategorij A in B se nanašajo na to vrsto čolna.",
		lesson: "pojmovi",
	},
	{
		id: "brodica-za-gospodarske-namjene",
		area: "propisi",
		term: "čoln za gospodarske namene",
		aka: ["gospodarski čoln"],
		definition:
			"Čoln, ki služi zaslužku: prevoz potnikov ali tovora, ribiški, delovni ali za najem. Oznaka mu je številka in nato črke pristanišča, npr. 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "javna-brodica",
		area: "propisi",
		term: "javni čoln",
		definition:
			"Čoln, ki ga uporablja država, npr. policija ali kapitanija. Njegova oznaka se začne z RH, npr. RH 123456 ST.",
		lesson: "pojmovi",
	},
	{
		id: "motorno-plovilo",
		area: "propisi",
		term: "motorno plovilo",
		definition:
			"Plovilo, ki ga poganja motor. Jadrnica, ki jo poganja motor, je prav tako motorno plovilo, tudi ko so jadra dvignjena.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "jedrilica",
		area: "propisi",
		term: "jadrnica",
		aka: ["jadrnica pod jadri", "plovilo pod jadri"],
		definition:
			"Plovilo, ki pluje samo na jadra. Ponoči nosi bočni in krmno luč, bele jamborne luči pa nima.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "jedrilica-na-motor",
		area: "propisi",
		term: "jadrnica z motorjem",
		aka: ["motorna jadrnica"],
		definition:
			"Jadrnica, ki jo žene motor, tudi ko so jadra dvignjena. Šteje se za motorno plovilo in prižge jamborno luč. Podnevi poleg dvignjenih jader pokaže črn stožec s konico navzdol.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "camac-na-vesla",
		area: "propisi",
		term: "čoln na vesla",
		aka: ["plovilo na vesla", "veslaški čoln"],
		definition:
			"Plovilo, ki ga poganjajo vesla. Sme nositi luči kot jadrnica, če pa jih nima, mora imeti pripravljeno belo svetilko, da jo pokaže pravočasno.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "gliser",
		area: "propisi",
		term: "gliser",
		definition:
			"Čoln, ki ga motor dvigne tako, da drsi po površini morja. Njegov trup je drsni, za razliko od izpodrivnega, ki pluje skozi vodo.",
		lesson: "pojmovi",
	},
	{
		id: "glisiranje",
		area: "propisi",
		term: "drsenje",
		definition:
			"Vožnja, pri kateri se čoln dvigne in drsi po morju. Motorni čolni in skuterji smejo samo dlje od 300 m od obale in tam, kjer ni prepovedano.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "skuter",
		area: "propisi",
		term: "vodni skuter",
		aka: ["jet ski", "osebno plovilo na vodnomlazni pogon", "skuter"],
		definition:
			"Čoln, krajši od 4 m, z mlazno črpalko, na katerem se sedi, stoji ali kleči. Sme samo v območje plovbe IIIc.",
		lesson: "pojmovi",
	},
	{
		id: "pasara",
		area: "propisi",
		term: "pasara",
		definition:
			"Tradicionalen čoln z naravnost odrezano krmo (zrcalom) in koničastim premcem. Pogost čoln za izlete.",
		lesson: "tipovi-brodica",
	},
	{
		id: "gajeta",
		area: "propisi",
		term: "gajeta",
		definition:
			"Širok in stabilen tradicionalen ribiški čoln, koničast na premcu in na krmi.",
		lesson: "tipovi-brodica",
	},
	{
		id: "guc",
		area: "propisi",
		term: "guc",
		definition:
			"Tradicionalen čoln, podoben gajeti, vendar ožji od nje. Gajeto prepoznaš po koničastem premcu in krmi.",
		lesson: "tipovi-brodica",
	},
	{
		id: "leut",
		area: "propisi",
		term: "leut",
		definition:
			"Tradicionalen čoln, koničast na premcu in na krmi, na premcu pa ima izstopajoč kljun (rilec).",
		lesson: "tipovi-brodica",
	},
	{
		id: "batana",
		area: "propisi",
		term: "batana",
		definition:
			"Majhen tradicionalen ribiški čoln. Prepoznaš ga po ravnem dnu in ravni krmi.",
		lesson: "tipovi-brodica",
	},
	{
		id: "tegljac",
		area: "propisi",
		term: "vlečnik",
		aka: ["vlečna ladja"],
		definition:
			"Plovilo, ki vleče drugo plovilo ali objekt. Ponoči ima dve jamborni luči navpično, tri, če je vlek daljši od 200 m, in rumeno vlečno luč.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "tegalj",
		area: "propisi",
		term: "vlek",
		definition:
			"Tisto, kar vlečnik vleče. Nosi bočni in krmno luč, podnevi pa tudi dvojni stožec, če je od krme vlečnika do konca vleka več kot 200 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ministarstvo-mora-prometa-i-infrastrukture",
		area: "propisi",
		term: "Ministrstvo za morje, promet in infrastrukturo (Ministarstvo mora, prometa i infrastrukture)",
		aka: ["MMPI", "ministrstvo"],
		definition:
			"Državni organ, ki sprejema predpise in organizira izpite. Izpit za voditelja čolna lahko opravljaš pri njem v Zagrebu.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "lucka-kapetanija",
		area: "propisi",
		term: "pristaniška kapitanija (lučka kapetanija)",
		definition:
			"Urad v osmih pristaniščih (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik). Vpisuje in pregleduje čolne, nadzira plovbo in sprejema prijave nezgod.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "ispostava",
		area: "propisi",
		term: "izpostava",
		aka: ["izpostava pristaniške kapitanije"],
		definition:
			"Podružnični urad pristaniške kapitanije. Skupaj s kapitanijo vpisuje in pregleduje čolne, nadzira plovbo in sprejema prijave nezgod.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "inspektor-sigurnosti-plovidbe",
		area: "propisi",
		term: "inšpektor za varnost plovbe",
		aka: ["inšpektor kapitanije"],
		definition:
			"Uradna oseba pristaniške kapitanije, ki na morju nadzira čolne. Sme pregledati čoln, opremo, listine in posadko, določiti rok za odpravo pomanjkljivosti in prepovedati plovbo.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "upravitelj-luke",
		area: "propisi",
		term: "upravitelj pristanišča",
		aka: ["organ, ki upravlja pristanišče", "pristaniška uprava"],
		definition:
			"Organ, ki vodi pristanišče, npr. pristaniška uprava ali koncesionar. On uveljavlja red v pristanišču, nadzor nad redom pa ima pristaniška kapitanija.",
		lesson: "red-u-lukama",
	},
	{
		id: "plovput",
		area: "propisi",
		term: "Plovput",
		definition:
			"Hrvaška služba iz Splita, ki postavlja in vzdržuje plovne oznake na morju. Vodi tudi obalne radijske postaje Split radio, Rijeka radio in Dubrovnik radio.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "hrvatski-hidrografski-institut",
		area: "propisi",
		term: "Hrvaški hidrografski inštitut",
		aka: ["HHI"],
		definition:
			"Inštitut v Splitu, ki izdaja hrvaške pomorske karte in priročnike za plovbo.",
		lesson: "pomorska-karta",
	},
	{
		id: "hakom",
		area: "propisi",
		term: "HAKOM",
		aka: ["Hrvaška regulatorna agencija za mrežne dejavnosti"],
		definition:
			"Agencija, ki izdaja dovoljenje za radijsko postajo na plovilu. Dovoljenje velja trajno, dokler se plovilo ali postaja ne odpiše.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "hrvatski-registar-brodova",
		area: "propisi",
		term: "Hrvaški register ladij",
		aka: ["HRB"],
		definition:
			"Ustanova v Splitu, ki pregleduje jahte in jim izdaja spričevalo o sposobnosti za plovbo.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "narodne-novine",
		area: "propisi",
		term: "Narodne novine",
		aka: ["NN", "uradni list"],
		definition:
			"Uradno glasilo Republike Hrvaške, v katerem se objavljajo zakoni in pravilniki. Oznaka NN 13/20 pomeni številko 13 iz leta 2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pomorski-zakonik",
		area: "propisi",
		term: "Pomorski zakonik",
		definition:
			"Glavni hrvaški zakon za morje in plovbo. Nanj se opirajo pravilniki, ki podrobneje urejajo pravila plovbe.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-i-jahtama",
		area: "propisi",
		term: "Pravilnik o brodicama i jahtama (pravilnik o čolnih in jahtah)",
		definition:
			"Stari pravilnik (NN 27/05 in spremembe). Iz njega še naprej velja del o posadki: kategorije A, B in C ter pogoji in programi izpitov.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-brodicama-camcima-i-jahtama",
		area: "propisi",
		term: "Pravilnik o brodicama, čamcima i jahtama (pravilnik o čolnih, majhnih plovilih in jahtah)",
		definition:
			"Veljavni pravilnik (NN 13/20, sprememba NN 52/20) za tehnična pravila, območja plovbe, vpis, preglede in opremo. Velja od 1. 2. 2020.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sustavu-obiljezavanja-plovnih-putova",
		area: "propisi",
		term: "Pravilnik o sustavu obilježavanja plovnih putova (pravilnik o sistemu označevanja plovnih poti)",
		aka: [
			"Pravilnik o sustavu obilježavanja plovnih putova i objektima sigurnosti plovidbe",
		],
		definition:
			"Pravilnik (NN 39/20), ki predpisuje, kako se plovne poti označujejo. Iz njega je npr. označevanje mostov.",
		lesson: "lateralne-oznake",
	},
	{
		id: "uvjerenje-o-osposobljenosti-za-voditelja-brodice",
		area: "propisi",
		term: "potrdilo o usposobljenosti za voditelja čolna (uvjerenje o osposobljenosti za voditelja brodice)",
		aka: ["dovoljenje", "potrdilo voditelja"],
		definition:
			"Tvoje dovoljenje za upravljanje čolna. Mora biti na čolnu skupaj z vpisnim listom, plovba brez njega pa je prekršek.",
		lesson: "isprave-i-upis",
	},
	{
		id: "voditelj-brodice",
		area: "propisi",
		term: "voditelj čolna",
		aka: ["voditelj čolna (voditelj brodice)"],
		definition:
			"Oseba, ki upravlja čoln in ima za to potrdilo kategorije A, B ali C. Kategorija določa, kateri čoln sme voziti in do kod.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "ispit-za-voditelja-brodice",
		area: "propisi",
		term: "izpit za voditelja čolna",
		aka: ["izpit za voditelja čolna (ispit za voditelja brodice)"],
		definition:
			"Ustni izpit pred tričlansko komisijo: za A en predmet, za B pet predmetov. Vožnje s čolnom na izpitu ni.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "povjerenstvo",
		area: "propisi",
		term: "komisija",
		aka: ["izpitna komisija"],
		definition:
			"Tričlanska skupina, ki te sprašuje na ustnem izpitu. Rezultat ti sporoči takoj po izpitu.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "zadovoljio",
		area: "propisi",
		term: "izpolnjeno",
		aka: ["ni izpolnjeno"],
		definition:
			"Ocena za predmet na izpitu: »izpolnjeno« ali »ni izpolnjeno«. Izpit je opravljen samo, ko so izpolnjeni vsi predmeti.",
		lesson: "kako-do-dozvole",
	},
	{
		id: "upisni-list-brodice",
		area: "propisi",
		term: "vpisni list čolna (upisni list)",
		aka: ["upisni list"],
		definition:
			"Osebna izkaznica čolna: v njej so namen, dolžina, motor, največje število oseb in območje plovbe. Mora biti na čolnu na poti.",
		lesson: "isprave-i-upis",
	},
	{
		id: "upis-brodice",
		area: "propisi",
		term: "vpis čolna",
		aka: ["vpisnik čolnov", "vpis"],
		definition:
			"Vpis čolna v vpisnik pri kapitaniji. Obvezen je za čoln, daljši od 2,5 m ali z motorjem, močnejšim od 5 kW, kadar ima lastnik prebivališče ali sedež na Hrvaškem.",
		lesson: "isprave-i-upis",
	},
	{
		id: "luka-upisa",
		area: "propisi",
		term: "pristanišče vpisa",
		definition:
			"Pristanišče, v katerem je čoln vpisan. Njegove črke so del oznake čolna, npr. ST v oznaki ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "nib",
		area: "propisi",
		term: "NIB",
		aka: ["nacionalna identifikacijska številka čolna"],
		definition:
			"Nacionalna identifikacijska številka čolna. Je del oznake čolna, npr. 123456 v oznaki ST 123456.",
		lesson: "isprave-i-upis",
	},
	{
		id: "oznaka-brodice",
		area: "propisi",
		term: "oznaka čolna",
		definition:
			"Črke pristanišča vpisa in NIB. Osebni čoln ima ST 123456, gospodarski 123456 ST, javni pa RH 123456 ST.",
		lesson: "isprave-i-upis",
	},
	{
		id: "polica-obveznog-osiguranja-od-odgovornosti",
		area: "propisi",
		term: "polica obveznega zavarovanja odgovornosti",
		aka: ["zavarovanje odgovornosti"],
		definition:
			"Zavarovanje, ki ga mora imeti čoln z motorjem, močnejšim od 15 kW. Krije škodo, ki jo s čolnom povzročiš drugim.",
		lesson: "isprave-i-upis",
	},
	{
		id: "podrucje-plovidbe",
		area: "propisi",
		term: "območje plovbe",
		definition:
			"Del morja, v katerem smeš ploviti, merjeno od najbližje obale: I vsa morja, II do 20 NM, III do 12 NM, IIIa do 6 NM, IIIb do 3 NM, IIIc do 1 NM, IV pristanišča in zalivi.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "unutarnje-morske-vode",
		area: "propisi",
		term: "notranje morske vode",
		definition:
			"Pristanišča, zalivi in morje med črto nizke vode in ravno izhodiščno črto. Tam ima Hrvaška suverenost.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "teritorijalno-more",
		area: "propisi",
		term: "teritorialno morje",
		definition:
			"Morski pas, širok 12 NM od izhodiščne črte. Hrvaška ima suverenost, tuja plovila pa smejo skozenj z neškodljivim prehodom.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "bruto-tonaza",
		area: "propisi",
		term: "bruto tonaža",
		aka: ["BT"],
		definition:
			"Prostornina plovila, izmerjena z baždarjenjem. Nima merske enote, zato se piše samo kot število.",
		lesson: "pojmovi",
	},
	{
		id: "osnovni-pregled",
		area: "propisi",
		term: "osnovni pregled",
		definition:
			"Pregled na suhem pred vpisom čolna v vpisnik. S pregledom kapitanija ugotovi, ali je čoln sposoben za plovbo.",
		lesson: "pregledi",
	},
	{
		id: "redovni-pregled",
		area: "propisi",
		term: "redni pregled",
		definition:
			"Pregled v predpisanih razmikih. Do 20 let starosti: gospodarski in javni čolni vsaki 2 leti, osebni, daljši od 7 m ali močnejši od 15 kW, z npr. straniščem ali plinsko kuhinjo, vsakih 5.",
		lesson: "pregledi",
	},
	{
		id: "izvanredni-pregled",
		area: "propisi",
		term: "izredni pregled",
		definition:
			"Pregled izven roka: po nesreči, večjem popravilu, predelavi ali prehodu na gospodarski namen in ko obstaja dvom o varnosti. Po nesreči poteka pred nadaljevanjem plovbe.",
		lesson: "pregledi",
	},
	{
		id: "kategorija-voditelja-brodice",
		area: "propisi",
		term: "kategorija voditelja čolna",
		aka: ["kategorija A", "kategorija B", "kategorija C"],
		definition:
			"Raven pooblastil. A: od 15 let, čoln do 7 m in 15 kW, IIIa do IV. B: od 16 let, območja III in IV, jahte do 18 m. C: od 18 let, tudi dlje od 12 NM.",
		lesson: "podrucja-i-ovlasti",
	},
	{
		id: "putnik",
		area: "propisi",
		term: "potnik",
		definition:
			"Vsaka oseba na plovilu razen otrok, mlajših od enega leta, in ljudi, ki na njem delajo. Čoln sme prevažati največ 12 potnikov.",
		lesson: "pojmovi",
	},
	{
		id: "gospodarski-pojas",
		area: "propisi",
		term: "gospodarski pas",
		aka: ["ZERP"],
		definition:
			"Morje od zunanje meje teritorialnega morja proti odprtemu morju. Hrvaška ima tam suverene pravice in jurisdikcijo, vendar ne suverenosti.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "epikontinentalni-pojas",
		area: "propisi",
		term: "epikontinentalni pas",
		definition:
			"Morsko dno in podzemlje zunaj teritorialnega morja. Hrvaška ima tam suverene pravice in jurisdikcijo.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "neskodljivi-prolazak",
		area: "propisi",
		term: "neškodljiv prehod",
		definition:
			"Pravica tujega plovila, da po najkrajši poti, brez prekinitve in odlašanja, prepluje hrvaško teritorialno morje. Ustaviti se sme samo zaradi redne plovbe, stiske, višje sile ali pomoči drugim.",
		lesson: "propisi-i-nadleznost",
	},
	{
		id: "pravilnik-o-sigurnosti-pomorske-plovidbe",
		area: "propisi",
		term: "Pravilnik o sigurnosti pomorske plovidbe (pravilnik o varnosti pomorske plovbe)",
		definition:
			"Pravilnik (NN 52/25, spremenjen v NN 40/26) o plovbi v hrvaškem morju. Iz njega so razdalje od obale, hitrost do 8 vozlov in pravila za potapljače.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "pravilnik-o-redu-u-lukama",
		area: "propisi",
		term: "Pravilnik o redu u lukama (pravilnik o redu v pristaniščih)",
		definition:
			"Pravilnik (NN 72/21), ki predpisuje, kaj je v pristanišču prepovedano, npr. kopanje, potapljanje, ogenj in privezovanje na plovne oznake.",
		lesson: "red-u-lukama",
	},
	{
		id: "projektna-kategorija",
		area: "propisi",
		term: "projektna kategorija",
		definition:
			"Oznaka gradnje plovila (A, B, C, D), ne tvoje dovoljenje. D sme samo v območje IV, C najdlje v območje III. Omejitve piše vpisni list.",
		lesson: "podrucja-i-ovlasti",
	},
];

export default terms;
