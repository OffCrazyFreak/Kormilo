import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "pomorska-karta",
		area: "karte-navigacija",
		term: "pomorska karta",
		definition:
			"Slika morja od zgoraj z obalo, globinami, nevarnostmi, lučmi in oznakami. Hrvaške karte izdaja HHI iz Splita, v Mercatorjevi projekciji.",
		lesson: "pomorska-karta",
	},
	{
		id: "mjerilo",
		area: "karte-navigacija",
		term: "merilo",
		definition:
			"Razmerje med velikostjo na karti in v naravi. Pri 1:200 000 je en milimeter na karti 200 m v naravi. Manjše število za dvopičjem pomeni večjo karto.",
		lesson: "pomorska-karta",
	},
	{
		id: "plan-luke",
		area: "karte-navigacija",
		term: "načrt pristanišča",
		aka: ["načrt", "V pl"],
		definition:
			"Karta največjega merila, npr. 1:10 000, na kateri vidiš vsak pomol in plitvino. Kratica V pl na karti pomeni »glej načrt«: za to mesto obstaja podrobnejši prikaz.",
		lesson: "pomorska-karta",
	},
	{
		id: "oglasi-za-pomorce",
		area: "karte-navigacija",
		term: "Oglasi za pomorce",
		definition:
			"Mesečna publikacija HHI s popravki kart in priročnikov: nova ali ugasnjena luč, nove boje, kabli, valobrani. Karta brez teh popravkov ni zanesljiva.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "peljar-knjiga",
		area: "karte-navigacija",
		term: "Peljar (knjiga)",
		aka: ["Peljar Jadranskega morja"],
		definition:
			"Priročnik HHI s pristanišči, zalivi, kanali, sidrišči, navodili za vplutje, vetrovi, tokovi in oskrbo. Vodnik po obali, ne karta.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "popis-svjetala-i-signala-za-maglu",
		area: "karte-navigacija",
		term: "Popis luči in signalov za meglo",
		aka: ["Popis luči"],
		definition:
			"Priročnik HHI, v katerem za vsako luč piše številka, položaj, višina, barva, perioda, domet, sektorji in signal za meglo.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "tablice-morskih-mijena",
		area: "karte-navigacija",
		term: "Tablice morskih mijena",
		definition: "Priročnik HHI, v katerem najdeš čas in višino plime in oseke.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "radio-sluzba",
		area: "karte-navigacija",
		term: "Radio-služba",
		definition:
			"Priročnik HHI z obalnimi radijskimi postajami, kanali in navodili za promet VHF.",
		lesson: "nauticke-publikacije",
	},
	{
		id: "vrsta-dna",
		area: "karte-navigacija",
		term: "vrsta dna",
		aka: ["sestava dna"],
		definition:
			"Iz česa je morsko dno, npr. blato, pesek ali kamen. Na karti je označeno s črkami ob globinah. Za sidranje sta najboljša blato in pesek, najslabši kamen.",
		lesson: "pomorska-karta",
	},
	{
		id: "mulj",
		area: "karte-navigacija",
		term: "blato",
		definition:
			"Mehko, blatno morsko dno. Na hrvaških kartah se označuje s črko M. Skupaj s peskom je najboljše dno za sidranje.",
		lesson: "pomorska-karta",
	},
	{
		id: "pijesak",
		area: "karte-navigacija",
		term: "pesek",
		definition:
			"Peščeno dno, na hrvaških kartah črka P. Na mednarodnih kartah P pomeni prod (obli kamenčki), pesek je S. Ob blatu je najboljše dno za sidranje.",
		lesson: "pomorska-karta",
	},
	{
		id: "sljunak",
		area: "karte-navigacija",
		term: "prod",
		definition:
			"Dno iz drobnega, zaobljenega kamenja. Na hrvaških kartah se označuje s črko Š.",
		lesson: "pomorska-karta",
	},
	{
		id: "kamen",
		area: "karte-navigacija",
		term: "kamen",
		definition:
			"Kamnito dno, na karti črka K. Od vseh vrst dna je za sidranje najslabše.",
		lesson: "pomorska-karta",
	},
	{
		id: "skoljke",
		area: "karte-navigacija",
		term: "školjke",
		definition:
			"Dno, prekrito s školjkami. Na hrvaških kartah se označuje s črkama Šk ob globini.",
		lesson: "pomorska-karta",
	},
	{
		id: "hrid",
		area: "karte-navigacija",
		term: "čer",
		definition: "Skala, ki moli iz morja. Ni vrsta dna.",
		lesson: "pomorska-karta",
	},
	{
		id: "opasna-podvodna-stijena",
		area: "karte-navigacija",
		term: "nevarna podvodna skala",
		definition:
			"Skala pod gladino, neznane globine, nevarna za plovbo. Na karti je pikčast krog s križcem.",
		lesson: "pomorska-karta",
	},
	{
		id: "geografska-sirina",
		area: "karte-navigacija",
		term: "geografska širina",
		definition:
			"Kako severno ali južno si od ekvatorja, od 0° do 90°, z oznako N ali S. Na Jadranu je vedno N. V položaju se piše prva.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "geografska-duzina",
		area: "karte-navigacija",
		term: "geografska dolžina",
		definition:
			"Kako vzhodno ali zahodno si od Greenwicha, od 0° do 180°, z oznako E ali W. Na Jadranu je vedno E. Na njeni skali nikoli ne meriš razdalje.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "nauticka-milja",
		area: "karte-navigacija",
		term: "navtična milja",
		aka: ["NM", "milja"],
		definition:
			"Mera za razdaljo na morju: 1852 m, to je ena minuta geografske širine. Ima 10 kablov. Razdaljo bereš na skali širine.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "kabel-mjera",
		area: "karte-navigacija",
		term: "kabel (mera)",
		definition:
			"Desetina navtične milje, približno 185 m. Ne mešaj ga z električnim ali podmorskim kablom. Na karti razdaljo bereš v miljah in kablih.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "cvor",
		area: "karte-navigacija",
		term: "vozel",
		aka: ["kn"],
		definition:
			"Enota hitrosti: ena navtična milja na uro. Pri 5 vozlih v 4 urah prepluješ 20 NM. Ne mešaj ga z vozlom na vrvi.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "brzina-kroz-vodu",
		area: "karte-navigacija",
		term: "hitrost skozi vodo",
		definition:
			"Hitrost čolna glede na vodo okoli njega. Meri jo merilnik hitrosti (log) po pretoku vode ob trupu. Ne vključuje toka.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "brzina-preko-dna",
		area: "karte-navigacija",
		term: "hitrost čez dno",
		aka: ["hitrost glede na dno"],
		definition:
			"Hitrost čolna glede na morsko dno, kot jo kaže GPS. Vključuje tok. Za čas prihoda računaš z njo.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "dubinomjer",
		area: "karte-navigacija",
		term: "globinomer",
		definition:
			"Naprava, ki pošlje ultrazvočni impulz do dna in meri čas odmeva. Globina je polovica tega časa krat hitrost zvoka v vodi, približno 1500 m/s.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "tipka-mob",
		area: "karte-navigacija",
		term: "tipka MOB",
		aka: ["gumb MOB"],
		definition:
			"Tipka na GPS-u (če ga naprava ima), s katero označiš položaj, kjer je oseba padla v morje. Pritisneš jo pri manevru človek v morju.",
		lesson: "covjek-u-moru",
	},
	{
		id: "sestar",
		area: "karte-navigacija",
		term: "šestilo",
		definition:
			"Orodje z dvema krakoma za merjenje razdalje na karti: kraka postaviš na izhodiščno in ciljno točko, nato razmak preneseš na skalo širine.",
		lesson: "koordinate-i-udaljenost",
	},
	{
		id: "dva-trokuta",
		area: "karte-navigacija",
		term: "dva trikotnika",
		definition:
			"Dva pripomočka za odčitavanje kurza s karte: eden pokriva črto kurza, drugi drsi brez vrtenja, dokler rob ne gre skozi središče rože. Kot odčitaš na robu rože.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-kompasa",
		area: "karte-navigacija",
		term: "kompasna roža",
		aka: ["roža", "kompasna ruža"],
		definition:
			"Krog s koti od 0° do 360°, na karti in v kompasu. Na karti na njej odčitavaš kurz, v kompasu pa roža plava in drži 0° proti kompasnemu severu.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "ruza-vjetrova",
		area: "karte-navigacija",
		term: "roža vetrov",
		definition:
			"Krog s stranmi neba, na katerem je ob vsaki smeri vpisano ime vetra, ki odtod piha, npr. bura iz NE, jugo iz SE.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "kurs",
		area: "karte-navigacija",
		term: "kurz",
		definition:
			"Kot med smerjo severa in premcem čolna, od 0° do 360° v smeri urnega kazalca. Kurz držiš na kompasu, rišeš pa ga na karti.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "pravi-kurs",
		area: "karte-navigacija",
		term: "pravi kurz",
		aka: ["Kp"],
		definition:
			"Kurz, merjen od pravega severa, tisti, ki ga rišeš na karti. Ko mu odšteješ variacijo, dobiš magnetni kurz.",
		lesson: "magnetski-kompas",
	},
	{
		id: "magnetski-kurs",
		area: "karte-navigacija",
		term: "magnetni kurz",
		aka: ["Km"],
		definition:
			"Kurz glede na magnetni sever: pravi kurz brez variacije. Ko mu odšteješ deviacijo, dobiš kompasni kurz.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kompasni-kurs",
		area: "karte-navigacija",
		term: "kompasni kurz",
		aka: ["Kk"],
		definition:
			"Kurz, ki ga držiš na kompasu: magnetni kurz brez deviacije. S kompasa na karto seštevaš: Kp = Kk + deviacija + variacija.",
		lesson: "magnetski-kompas",
	},
	{
		id: "povratni-kurs",
		area: "karte-navigacija",
		term: "povratni kurz",
		aka: ["obratni kurz"],
		definition:
			"Kurz v nasprotni smeri, za 180° drugačen od izvirnega: prištej ali odštej 180°. Do otoka s kurzom 070°, nazaj s kurzom 250°.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "azimut",
		area: "karte-navigacija",
		term: "azimut",
		definition:
			"Kot med smerjo severa in smerjo proti nekemu objektu, npr. svetilniku, od 0° do 360° v smeri urnega kazalca. Meriš ga s kompasom ali radarjem.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "istovremeno-opazanje",
		area: "karte-navigacija",
		term: "istočasno opazovanje",
		aka: ["istočasni azimuti", "dva azimuta"],
		definition:
			"Določanje položaja: istočasno izmeriš azimute na dva ali več objektov in jih vrišeš kot črte od objektov. Položaj je v presečišču črt.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "pravilo-45-i-90",
		area: "karte-navigacija",
		term: "pravilo 45° in 90°",
		definition:
			"Ko je objekt najprej pod premčnim kotom 45°, nato natančno na boku (90°), je razdalja do njega enaka poti, prepluti med obema opazovanjema.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "zbrojena-pozicija",
		area: "karte-navigacija",
		term: "izračunani položaj",
		aka: ["položaj po računu"],
		definition:
			"Položaj, ki ga izračunaš iz zadnjega zanesljivega položaja, kurza in prepluti poti (hitrost x čas). Znati ga moraš izračunati, ko GPS odpove.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "procijenjena-pozicija",
		area: "karte-navigacija",
		term: "ocenjeni položaj",
		aka: ["popravljeni položaj"],
		definition:
			"Izračunani položaj, popravljen za veter in tok, ki čoln zanašata s kurza.",
		lesson: "odredivanje-pozicije",
	},
	{
		id: "varijacija",
		area: "karte-navigacija",
		term: "variacija",
		definition:
			"Napaka kompasa, ki izhaja od Zemlje: magnetni in pravi sever nista na istem mestu. Vrednost piše ob roži na karti. Vzhodna je plus, zahodna minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "devijacija",
		area: "karte-navigacija",
		term: "deviacija",
		definition:
			"Napaka kompasa, ki izhaja od samega čolna: motor, železo, elektrika. Spreminja se s kurzom. Vzhodna je plus, zahodna minus.",
		lesson: "magnetski-kompas",
	},
	{
		id: "tablica-devijacije",
		area: "karte-navigacija",
		term: "tabela deviacije",
		definition:
			"Tabela, ki kaže deviacijo čolna na posameznem kurzu, ker se deviacija spreminja s kurzom. Mobilni telefon ali železo ob kompasu povzročata deviacijo, ki je tabela ne pozna.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kotao-kompasa",
		area: "karte-navigacija",
		term: "posoda kompasa",
		aka: ["posoda"],
		definition:
			"Posoda kompasa iz nemagnetnega materiala, napolnjena s tekočino (destilirana voda in alkohol), v kateri plava roža z magnetnimi paličicami.",
		lesson: "magnetski-kompas",
	},
	{
		id: "kardanski-ovjes",
		area: "karte-navigacija",
		term: "kardansko vpetje",
		definition:
			"Vpetje, v katerem visi posoda kompasa, zato roža ostane vodoravna, ko se čoln guga.",
		lesson: "magnetski-kompas",
	},
	{
		id: "pramcanica",
		area: "karte-navigacija",
		term: "kurzna črta kompasa",
		definition:
			"Črtica na posodi kompasa, pod katero na roži odčitavaš kurz, ki ga držiš.",
		lesson: "magnetski-kompas",
	},
	{
		id: "zanos",
		area: "karte-navigacija",
		term: "zanašanje",
		aka: ["odklon"],
		definition:
			"Premik čolna vstran s kurza zaradi vetra ali toka. Veter ali tok z boka te zanašata, v premec upočasnjujeta, v krmo pospešujeta.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "smjer-vjetra-i-struje",
		area: "karte-navigacija",
		term: "smer vetra in toka",
		definition:
			"Veter se imenuje po smeri, od koder piha, tok pa po smeri, kamor teče. Severni veter prihaja s severa, severni tok pa gre proti severu.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "strane-svijeta",
		area: "karte-navigacija",
		term: "strani neba",
		aka: ["glavne smeri", "sever", "vzhod", "jug", "zahod"],
		definition:
			"Štiri glavne smeri: sever N (0°), vzhod E (90°), jug S (180°) in zahod W (270°), štete v smeri urnega kazalca. Krog delijo na štiri kvadrante.",
		lesson: "kurs-i-azimut",
	},
	{
		id: "podmorski-kabel",
		area: "karte-navigacija",
		term: "podmorski kabel",
		definition:
			"Kabel (elektrika, telefon) na morskem dnu. Na karti je vijugasta vijoličasto rdeča (magenta) črta. Nad njim sta sidranje in ribolov z vlečno mrežo prepovedana.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "podmorski-cjevovod",
		area: "karte-navigacija",
		term: "podmorski cevovod",
		definition:
			"Cev za vodo, plin ali kanalizacijo na morskem dnu. Na karti je prekinjena magenta črta z napisom, npr. Oil ali Gas. Nad njim je sidranje prepovedano.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "znak-zabrane-sidrenja",
		area: "karte-navigacija",
		term: "znak prepovedi sidranja",
		definition:
			"Na karti prečrtano sidro v prekinjenem območju. Na obali isto pomeni bela tabla s črnim obrnjenim sidrom, tam, kjer kabel ali cevovod vstopa v morje.",
		lesson: "znakovi-na-karti",
	},
	{
		id: "brzinomjer",
		area: "karte-navigacija",
		term: "merilnik hitrosti",
		aka: ["log"],
		definition:
			"Naprava, ki meri pretok vode ob trupu in kaže hitrost skozi vodo, ne čez dno.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "gps",
		area: "karte-navigacija",
		term: "GPS",
		aka: ["GNSS"],
		definition:
			"Satelitski sistem (signali tridesetih satelitov), ki ti daje položaj, čas in hitrost čez dno. Lahko odpove, zato imej papirnato karto.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "radar",
		area: "karte-navigacija",
		term: "radar",
		definition:
			"Naprava, ki oddaja radijske valove in lovi odboj: kaže obalo in plovila, azimut in razdaljo, tudi v megli in ponoči. Največ pomeni, ko je vidljivost slaba.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "elektronicka-karta",
		area: "karte-navigacija",
		term: "elektronska karta",
		aka: ["ENC", "ECDIS"],
		definition:
			"Karta na zaslonu, ki v realnem času kaže tvoj položaj. Redno jo je treba posodabljati kot papirnato, papirnato karto pa vseeno imej pri sebi.",
		lesson: "elektronicka-pomagala",
	},
	{
		id: "merkatorova-projekcija",
		area: "karte-navigacija",
		term: "Mercatorjeva projekcija",
		definition:
			"Način risanja karte, v katerem so poldnevniki in vzporedniki ravne črte pod pravim kotom, zato stalni kurz rišeš kot ravno črto. Hrvaške pomorske karte so v njej.",
		lesson: "pomorska-karta",
	},
];

export default terms;
