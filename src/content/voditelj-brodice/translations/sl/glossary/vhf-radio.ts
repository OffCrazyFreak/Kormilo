import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "radiotelefonija",
		area: "vhf-radio",
		term: "radiotelefonija",
		aka: ["radijska zveza", "govorna radijska zveza"],
		definition:
			"Govorna zveza po radiu. Na Hrvaškem je pri izpitu za kategorijo B samostojen predmet. S kategorijama B in C smeš upravljati postajo VHF, za kategorijo A pa tega dovoljenja nimaš.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-postaja",
		area: "vhf-radio",
		term: "postaja VHF",
		aka: ["naprava VHF", "ladijska radijska postaja", "postaja UKV", "VHF"],
		definition:
			"Ladijski radio za govorno zvezo. Sestavljajo ga oddajnik in sprejemnik, mikrotelefon, antena in vir napajanja, navadno 12 V akumulator.",
		lesson: "vhf-uredaj",
	},
	{
		id: "obalna-radijska-postaja",
		area: "vhf-radio",
		term: "obalna radijska postaja",
		aka: ["ORP", "Split radio", "Rijeka radio", "Dubrovnik radio"],
		definition:
			"Radijska postaja na kopnem, ki neprekinjeno posluša kanal 16. Hrvaška ima tri postaje, ki jih upravlja Plovput: Split radio, Rijeka radio in Dubrovnik radio.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-antena",
		area: "vhf-radio",
		term: "antena VHF",
		aka: ["antena"],
		definition:
			"Paličasta antena oddaja in sprejema v vseh smereh. Namesti jo čim višje in ozemlji postajo, zlasti na plovilu iz plastike.",
		lesson: "vhf-uredaj",
	},
	{
		id: "domet-vhf-postaje",
		area: "vhf-radio",
		term: "doseg postaje VHF",
		aka: ["doseg radia"],
		definition:
			"Razdalja, do katere seže signal postaje VHF. Najbolj je odvisna od višine antene. Za čoln se običajno navaja od 20 do 30 NM.",
		lesson: "vhf-uredaj",
	},
	{
		id: "tipka-za-govor",
		area: "vhf-radio",
		term: "tipka za govor",
		aka: ["PTT", "tipka na mikrofonu"],
		definition:
			"Tipka na mikrofonu. Med govorjenjem jo držiš pritisnjeno in sveti Tx. Ko jo spustiš, poslušaš.",
		lesson: "vhf-uredaj",
	},
	{
		id: "squelch",
		area: "vhf-radio",
		term: "squelch",
		definition:
			"Gumb za dušenje šuma. Obrni ga le toliko, da šum izgine. Pri najvišji nastavitvi ne prepušča šibkih in oddaljenih klicev, med katerimi so lahko tudi klici v sili.",
		lesson: "vhf-uredaj",
	},
	{
		id: "dual-watch",
		area: "vhf-radio",
		term: "dual watch",
		definition:
			"Funkcija za hkratno poslušanje kanala 16 in še enega kanala. Med plovbo lahko spremljaš delovni kanal in hkrati slišiš klice na kanalu 16.",
		lesson: "vhf-uredaj",
	},
	{
		id: "snaga-odasiljanja",
		area: "vhf-radio",
		term: "oddajna moč",
		aka: ["1/25 W", "moč postaje", "L/H"],
		definition:
			"Največja dovoljena moč ladijske postaje je 25 W, omogočati pa mora preklop na 1 W. Za pogovor z bližnjo postajo izberi manjšo moč, za večje razdalje ter za sporočila v sili, o nujnosti in varnosti pa večjo.",
		lesson: "vhf-uredaj",
	},
	{
		id: "simpleks",
		area: "vhf-radio",
		term: "simpleks",
		aka: ["simplex"],
		definition:
			"Oddajanje in sprejemanje na isti frekvenci, zato sogovornika govorita izmenično. Zveza med plovili je vedno simpleksna.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "dupleks",
		area: "vhf-radio",
		term: "dupleks",
		aka: ["duplex"],
		definition:
			"Oddajanje in sprejemanje na dveh frekvencah, tako da se lahko pogovarjaš kot po telefonu. Uporablja se za zvezo z obalno postajo, na primer s Split radio na kanalu 23.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-16",
		area: "vhf-radio",
		term: "kanal 16",
		aka: ["156,8 MHz", "kanal za klice v sili"],
		definition:
			"Mednarodni kanal (156,8 MHz) za klice v sili, varnostna sporočila in klicanje. Obalne postaje ga poslušajo neprekinjeno, klic na njem pa sme trajati največ eno minuto.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-70",
		area: "vhf-radio",
		term: "kanal 70",
		aka: ["kanal DSC"],
		definition:
			"Kanal samo za digitalno selektivno klicanje (DSC). Po njem pošlješ digitalni klic v sili, nato na kanalu 16 z glasom oddaš MAYDAY.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "radni-kanal",
		area: "vhf-radio",
		term: "delovni kanal",
		aka: ["kanal za pogovor"],
		definition:
			"Kanal, na katerem se po klicu na kanalu 16 pogovarjaš v redni zvezi. Promet v sili ostane na kanalu 16, razen če postaja, ki ga vodi, določi drugače.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pravilo-jedne-minute",
		area: "vhf-radio",
		term: "pravilo ene minute",
		aka: ["ena minuta na kanalu 16"],
		definition:
			"Redni klic na kanalu 16 sme trajati največ eno minuto. Ko vzpostaviš zvezo, preklopi na delovni kanal. Pri klicu v sili ta omejitev ne velja.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-09",
		area: "vhf-radio",
		term: "kanal 09",
		aka: ["kanal 9"],
		definition:
			"Kanal VHF, ki ga neprekinjeno poslušajo pristaniške uprave oziroma pristaniški operativni center.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-10",
		area: "vhf-radio",
		term: "kanal 10",
		aka: ["kanal pristaniške kapitanije"],
		definition:
			"Kanal VHF, ki ga pristaniška kapitanija posluša neprekinjeno (24 h). Njena izpostava ga posluša med delovnim časom.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-12",
		area: "vhf-radio",
		term: "kanal 12",
		aka: ["kanal pomorskih pilotov"],
		definition:
			"Kanal VHF, ki ga pomorski piloti spremljajo med dežurstvom. Pristaniška kapitanija uporablja kanal 10, marine pa kanal 17.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-17",
		area: "vhf-radio",
		term: "kanal 17",
		aka: ["kanal marin"],
		definition:
			"Kanal VHF za marine in manjša pristanišča, ki ga neprekinjeno poslušajo. Za klic marine uporabi majhno moč, do 1 W.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "red-prvenstva-poruka",
		area: "vhf-radio",
		term: "prednostni vrstni red sporočil",
		aka: ["prednost sporočil", "vrstni red sporočil"],
		definition:
			"Vrstni red na radiu je MAYDAY (stiska), PAN PAN (nujnost), SECURITE (varnost), nato vsa preostala sporočila in redni pogovori.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pozivni-znak",
		area: "vhf-radio",
		term: "klicni znak",
		aka: ["call sign"],
		definition:
			"Oznaka, s katero se predstavi radijska postaja. Hrvaški čoln ima oznako 9A in štiri številke, na primer 9A2817. Oznaka 9A pomeni Hrvaško. Obalne postaje imajo oznako 9A in začetnico mesta.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "mmsi",
		area: "vhf-radio",
		term: "MMSI",
		aka: ["identifikacijska številka postaje"],
		definition:
			"Devetmestna številka postaje, ki jo potrebuješ za DSC. Pri ladijski postaji prve tri številke označujejo državo. Za Hrvaško so to 238.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dsc",
		area: "vhf-radio",
		term: "DSC",
		aka: ["digitalno selektivno klicanje", "digitalni klic"],
		definition:
			"Kratko digitalno sporočilo na kanalu 70. Naprava pošlje tvojo številko MMSI in, če je priključen GPS, položaj.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "tipka-distress",
		area: "vhf-radio",
		term: "tipka DISTRESS",
		aka: ["rdeča tipka"],
		definition:
			"Rdeča tipka pod pokrovom postaje DSC. Drži jo nekaj sekund in nato takoj z glasom oddaj MAYDAY na kanalu 16.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "kategorije-dsc-poziva",
		area: "vhf-radio",
		term: "kategorije klicev DSC",
		aka: ["Distress", "Urgency", "Safety", "Routine", "Ship's business"],
		definition:
			"Vrste klicev DSC: Distress (stiska), Urgency (nujnost), Safety (varnost), Routine (redni klic) in Ship's business (ladijske zadeve).",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "lazna-uzbuna",
		area: "vhf-radio",
		term: "lažni alarm",
		aka: ["napačni alarm", "pomotoma oddan klic v sili"],
		definition:
			"Klic v sili, pomotoma oddan prek DSC. Prekini alarm na napravi in na kanalu 16 takoj sporoči vsem postajam svoje ime, klicni znak, MMSI in da alarm preklicuješ.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss",
		area: "vhf-radio",
		term: "GMDSS",
		aka: ["svetovni pomorski sistem za stisko in varnost"],
		definition:
			"Svetovni pomorski sistem za stisko in varnost je v polni uporabi od 1. 2. 1999. Povezuje satelitske in zemeljske zveze, da je klic v sili vedno mogoče sprejeti.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucje-a1",
		area: "vhf-radio",
		term: "območje GMDSS A1",
		aka: ["območje A1", "A1"],
		definition:
			"Območje v dosegu obalne postaje VHF, ki neprekinjeno posluša klice DSC na kanalu 70. Hrvaško morje je v območju A1, zato ti zadostuje VHF.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucja-a2-a3-a4",
		area: "vhf-radio",
		term: "območja GMDSS A2, A3 in A4",
		aka: ["A2", "A3", "A4"],
		definition:
			"A2 je območje v dosegu obalne postaje MF zunaj A1. A3 je zunaj A1 in A2, v dosegu priznane satelitske storitve, ki jo uporablja plovilo. A4 je zunaj vseh treh območij, praviloma v polarnih predelih.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "mayday",
		area: "vhf-radio",
		term: "MAYDAY",
		aka: ["mejdej"],
		definition:
			"Klic v sili. Oddaš ga le, ko so ljudje ali plovilo v neposredni življenjski nevarnosti. Trikrat izgovori MAYDAY na kanalu 16, s polno močjo (25 W), vsem postajam.",
		lesson: "mayday",
	},
	{
		id: "mayday-relay",
		area: "vhf-radio",
		term: "MAYDAY RELAY",
		aka: ["mejdej rilej"],
		definition:
			"Posredovani klic v sili. Oddaš ga, kadar plovilo v stiski samo ne more poklicati ali kadar približno 5 minut nihče ne potrdi prejetega klica MAYDAY.",
		lesson: "mayday",
	},
	{
		id: "pan-pan",
		area: "vhf-radio",
		term: "PAN PAN",
		aka: ["pan pan", "klic o nujnosti"],
		definition:
			"Resna težava brez neposredne življenjske nevarnosti, na primer okvara motorja, izguba propelerja ali krmila. Klic oddaš na kanalu 16.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "pan-pan-medico",
		area: "vhf-radio",
		term: "PAN PAN MEDICO",
		aka: ["zdravniški nasvet po radiu"],
		definition:
			"Klic PAN PAN z besedo MEDICO uporabiš, ko potrebuješ zdravniški nasvet po radiu. Opiši osebo, njeno stanje in svoj položaj.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "securite",
		area: "vhf-radio",
		term: "SECURITE",
		aka: ["sekurite", "varnostni klic"],
		definition:
			"Varnostni klic je opozorilo drugim, na primer o plavajočem deblu. Na kanalu 16 ga napovej in povej, na katerem delovnem kanalu boš oddal obvestilo.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "seelonce-mayday",
		area: "vhf-radio",
		term: "SEELONCE MAYDAY",
		aka: ["silonse mejdej"],
		definition:
			"Besede, s katerimi postaja, ki vodi reševanje, odredi radijski molk na kanalu 16 med stisko. Vsi drugi klici so takrat prepovedani.",
		lesson: "mayday",
	},
	{
		id: "seelonce-feenee",
		area: "vhf-radio",
		term: "SEELONCE FEENEE",
		aka: ["silonse fini"],
		definition:
			"Besede za preklic radijskega molka na kanalu 16 po koncu reševanja. Šele nato je kanal 16 spet na voljo za redne klice.",
		lesson: "mayday",
	},
	{
		id: "prijem",
		area: "vhf-radio",
		term: "sprejem",
		aka: ["OVER"],
		definition:
			"Beseda, s katero predaš besedo sogovorniku in počakaš na odgovor. Svoj govor si končal, pogovor pa še traja.",
		lesson: "rutinski-poziv",
	},
	{
		id: "gotovo",
		area: "vhf-radio",
		term: "konec",
		aka: ["OUT"],
		definition:
			"Beseda, s katero končaš pogovor. Dokler pogovor traja, sporočilo zaključi z besedo sprejem (OVER), ne z besedo konec.",
		lesson: "rutinski-poziv",
	},
	{
		id: "ovdje",
		area: "vhf-radio",
		term: "tukaj",
		aka: ["THIS IS"],
		definition:
			"Beseda v klicu, ki ji sledijo trikrat ime čolna, nato klicni znak in, če ga imaš, MMSI. Sogovornik tako ve, kdo kliče.",
		lesson: "mayday",
	},
	{
		id: "potvrda-prijema",
		area: "vhf-radio",
		term: "potrditev sprejema",
		aka: ["RECEIVED MAYDAY"],
		definition:
			"Odgovor, s katerim potrdiš sprejem klica v sili (RECEIVED MAYDAY) in poveš, da prihajaš na pomoč ter čez koliko časa prispeš.",
		lesson: "mayday",
	},
	{
		id: "radio-dnevnik",
		area: "vhf-radio",
		term: "radijski dnevnik",
		aka: ["dnevnik postaje"],
		definition:
			"Knjiga, kamor vpisuješ vklop in izklop postaje, preverjanja delovanja ter vsa sporočila v sili, o nujnosti in varnosti. Overi jo pristaniška kapitanija.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dozvola-za-radijsku-postaju",
		area: "vhf-radio",
		term: "dovoljenje za radijsko postajo",
		aka: ["dovoljenje za radijsko postajo na plovilu"],
		definition:
			"Listina, ki jo izda HAKOM, hrvaška agencija za omrežne dejavnosti. Vsebuje ime in oznako plovila, klicni znak, lastnika in dovoljene kanale. Velja do izbrisa plovila iz registra. Novi lastnik zaprosi za novo dovoljenje.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "epirb",
		area: "vhf-radio",
		term: "EPIRB",
		aka: ["radijska boja", "boja za klic v sili"],
		definition:
			"Plavajoča radijska boja, ki prek satelita (406 MHz) sporoča stisko in položaj. Obvezna je samo v območju plovbe I.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "sart",
		area: "vhf-radio",
		term: "SART",
		aka: ["radarski odzivnik"],
		definition:
			"Na radarju reševalca prikaže niz točk, ki vodi do tebe. Tako te reševalci lažje najdejo.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "medunarodna-abeceda-za-sricanje",
		area: "vhf-radio",
		term: "mednarodna abeceda za črkovanje",
		aka: [
			"preglednica za črkovanje",
			"fonetična abeceda",
			"preglednica ITU",
			"abeceda NATO",
		],
		definition:
			"Preglednica besed za črke in številke (Alfa, Bravo, Charlie, ... Nadazero, Unaone, ...). Uporabi jo, kadar je zveza slaba ali je beseda težko razumljiva. Pri črkovanju uporabljaj samo to preglednico.",
		lesson: "sricanje",
	},
	{
		id: "kvacica",
		area: "vhf-radio",
		term: "strešica",
		aka: ["diakritično znamenje"],
		definition:
			"Znamenje nad črko ali čez črko (Č, Ć, Đ, Š, Ž). V preglednici za črkovanje jih ni. Črkuj osnovno črko in po potrebi povej, da ima diakritično znamenje.",
		lesson: "sricanje",
	},
];

export default translation;
