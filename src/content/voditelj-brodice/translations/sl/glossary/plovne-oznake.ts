import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "balisaza",
		area: "plovne-oznake",
		term: "balisaža",
		definition:
			"Sistem oznak na morju: boje, stebri, luči in svetilniki. Kažejo ti plovno pot, nevarnosti in mesta za orientacijo.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala",
		area: "plovne-oznake",
		term: "IALA",
		definition:
			"Mednarodno združenje svetilniških služb, ki usklajuje pravila za oznake na morju. Svet je razdeljen na dve regiji, A in B.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-a",
		area: "plovne-oznake",
		term: "IALA regija A",
		definition:
			"Del sveta (Evropa, Jadran), v katerem je leva stran plovne poti rdeča, desna pa zelena. Jadran je v regiji A.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "iala-regija-b",
		area: "plovne-oznake",
		term: "IALA regija B",
		definition:
			"Del sveta (Amerika, Japonska, Koreja, Filipini), v katerem so barve obrnjene: levo zeleno, desno rdeče. Na Jadranu ne velja.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plovna-oznaka",
		area: "plovne-oznake",
		term: "plovna oznaka",
		aka: ["oznaka"],
		definition:
			"Oznaka na morju (boja, steber, luč), ki kaže plovno pot, nevarnost ali orientir. Vrst je šest: lateralna, kardinalna, osamljena nevarnost, varne vode, posebna in nova nevarnost.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "plutaca",
		area: "plovne-oznake",
		term: "boja",
		definition:
			"Plavajoča oznaka, zasidrana na dnu. Poleg boj obstajajo tudi oznake na stebru ali drogu ter svetilniki.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "lateralna-oznaka",
		area: "plovne-oznake",
		term: "lateralna oznaka",
		definition:
			"Oznaka, ki označuje levo ali desno stran kanala, prehoda ali vhoda v pristanišče. Strani veljajo za smer označevanja, z morja proti pristanišču.",
		lesson: "lateralne-oznake",
	},
	{
		id: "lijeva-oznaka",
		area: "plovne-oznake",
		term: "leva oznaka",
		aka: ["rdeča oznaka"],
		definition:
			"Lateralna oznaka leve strani plovne poti: rdeča, z rdečim valjem na vrhu in rdečo lučjo. Pri vplutju jo pustiš na levi.",
		lesson: "lateralne-oznake",
	},
	{
		id: "desna-oznaka",
		area: "plovne-oznake",
		term: "desna oznaka",
		aka: ["zelena oznaka"],
		definition:
			"Lateralna oznaka desne strani plovne poti: zelena, z zelenim stožcem s konico navzgor in zeleno lučjo. Pri vplutju jo pustiš na desni.",
		lesson: "lateralne-oznake",
	},
	{
		id: "smjer-oznacavanja",
		area: "plovne-oznake",
		term: "smer označevanja",
		definition:
			"Smer z morja proti pristanišču. Po njej se določi, katera je leva in katera desna stran: pri vplutju rdeča levo, pri izplutju obratno.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-valjak",
		area: "plovne-oznake",
		term: "valj (vršni znak)",
		aka: ["cilinder"],
		definition:
			"Vršni znak v obliki valja. Rdeči valj stoji na vrhu leve lateralne oznake.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak-stozac",
		area: "plovne-oznake",
		term: "stožec (vršni znak)",
		definition:
			"Vršni znak v obliki stožca. Zeleni stožec s konico navzgor stoji na desni lateralni oznaki, dva črna stožca pa imajo kardinalne oznake.",
		lesson: "lateralne-oznake",
	},
	{
		id: "vrsni-znak",
		area: "plovne-oznake",
		term: "vršni znak",
		definition:
			"Oblika na vrhu oznake (valj, stožec, krogla, X, križ), ki ti podnevi pokaže, za katero vrsto oznake gre.",
		lesson: "balisaza-i-iala",
	},
	{
		id: "racvanje-kanala",
		area: "plovne-oznake",
		term: "razcep kanala",
		aka: ["glavni kanal"],
		definition:
			"Mesto, kjer se kanal deli. Rdeča oznaka z zelenim pasom: glavni kanal je desno. Zelena z rdečim pasom: glavni je levo. Ritem luči je Fl(2+1).",
		lesson: "lateralne-oznake",
	},
	{
		id: "kardinalna-oznaka",
		area: "plovne-oznake",
		term: "kardinalna oznaka",
		definition:
			"Črno-rumena oznaka ob nevarnosti, ki pove, na kateri strani je varna voda. Ime ji je stran prehoda, na vrhu pa ima dva črna stožca.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "sjeverna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "severna kardinalna oznaka",
		aka: ["severna oznaka"],
		definition:
			"Črno nad rumenim, oba stožca s konico navzgor. Pelješ severno od nje. Luč je bela in hitro bliska brez prekinitve (Q ali VQ).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "istocna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "vzhodna kardinalna oznaka",
		aka: ["vzhodna oznaka"],
		definition:
			"Črno, rumeni pas, črno; stožca osnova ob osnovi. Pelješ vzhodno od nje. Luč je bela s tremi bliski, kot 3 na uri (VQ(3) 5s ali Q(3) 10s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "juzna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "južna kardinalna oznaka",
		aka: ["južna oznaka"],
		definition:
			"Rumeno nad črnim, oba stožca s konico navzdol. Pelješ južno od nje. Luč je bela, šest bliskov in nato en dolg, kot 6 na uri.",
		lesson: "kardinalne-oznake",
	},
	{
		id: "zapadna-kardinalna-oznaka",
		area: "plovne-oznake",
		term: "zahodna kardinalna oznaka",
		aka: ["zahodna oznaka"],
		definition:
			"Rumeno, črn pas, rumeno; stožca konica ob konici. Pelješ zahodno od nje. Luč je bela z devetimi bliski, kot 9 na uri (VQ(9) 10s ali Q(9) 15s).",
		lesson: "kardinalne-oznake",
	},
	{
		id: "usamljena-opasnost",
		area: "plovne-oznake",
		term: "osamljena nevarnost",
		aka: ["dve črni krogli"],
		definition:
			"Oznaka na majhni nevarnosti, obdani s plovno vodo: črna z rdečimi pasovi in z dvema črnima kroglama na vrhu. Luč je bela Fl(2). Ne pelji blizu.",
		lesson: "ostale-oznake",
	},
	{
		id: "sigurne-vode",
		area: "plovne-oznake",
		term: "varne vode",
		aka: ["varna voda"],
		definition:
			"Oznaka z navpičnimi rdečimi in belimi progami in rdečo kroglo na vrhu: voda okoli nje je varna. Luč je bela: Iso, Oc, dolg blisk vsakih 10 s ali Mo(A).",
		lesson: "ostale-oznake",
	},
	{
		id: "posebna-oznaka",
		area: "plovne-oznake",
		term: "posebna oznaka",
		aka: ["rumeni X"],
		definition:
			"Rumena oznaka poljubne oblike z rumenim X na vrhu, za območje posebnega namena. Luč je rumena, z ritmom, ki ga ni mogoče zamenjati z belimi lučmi drugih oznak.",
		lesson: "ostale-oznake",
	},
	{
		id: "nova-opasnost",
		area: "plovne-oznake",
		term: "nova nevarnost",
		aka: ["rumeni pokončni križ"],
		definition:
			"Oznaka za nevarnost, ki je še ni na kartah, pogosto sveža razbitina: modro-rumene navpične proge in rumen pokončen križ na vrhu. Obpluj jo v širokem loku.",
		lesson: "ostale-oznake",
	},
	{
		id: "svjetionik",
		area: "plovne-oznake",
		term: "svetilnik",
		definition:
			"Stolp z lučjo, ki jo ponoči prepoznaš po barvi in ritmu. Če zamenjaš dva svetilnika, misliš, da si nekje, kjer nisi.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "karakteristika-svjetla",
		area: "plovne-oznake",
		term: "značilnost luči",
		aka: ["ritem luči", "ritem"],
		definition:
			"Barva in ritem luči, po katerih jo ponoči prepoznaš. Na karti piše po vrsti: barva, ritem, perioda, višina, domet.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zapis-svjetla",
		area: "plovne-oznake",
		term: "zapis luči",
		definition:
			"Niz črk in številk ob luči na karti. B C Bl(2) 8s 14m 12-9M pomeni: belo in rdeče, bliski v skupinah po dva, vsakih 8 s, 14 m visoko, domet 12 in 9 milj.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "boje-svjetla",
		area: "plovne-oznake",
		term: "barve luči na karti",
		definition:
			"Črke ob luči na hrvaških kartah: B belo, C rdeče, Z zeleno, Ž rumeno. Npr. B C pomeni belo in rdečo luč, v različnih sektorjih.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "stalno-svjetlo",
		area: "plovne-oznake",
		term: "stalna luč",
		aka: ["F"],
		definition: "Luč, ki sveti brez prekinitve. Na karti jo označuje črka F.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bljesak",
		area: "plovne-oznake",
		term: "blisk",
		aka: ["Bl", "Fl"],
		definition:
			"Ritem, v katerem je svetloba krajša od teme, z manj kot 50 bliski na minuto. Na hrvaških kartah Bl, mednarodno Fl, npr. Fl(4) je skupina štirih bliskov.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "dugi-bljesak",
		area: "plovne-oznake",
		term: "dolg blisk",
		aka: ["DBl", "LFl"],
		definition:
			"Blisk, ki traja vsaj 2 s. Na hrvaških kartah DBl, mednarodno LFl. Dolg blisk imata južna kardinalna oznaka in oznaka varnih voda.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "prekidno-svjetlo",
		area: "plovne-oznake",
		term: "zatemnitvena luč",
		aka: ["Pk", "Oc"],
		definition:
			"Ritem, v katerem je svetloba daljša od teme. Na hrvaških kartah Pk, mednarodno Oc. Ne mešaj ga z bliskom, kjer je več teme.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "izofazno-svjetlo",
		area: "plovne-oznake",
		term: "izofazna luč",
		aka: ["Izo", "Iso"],
		definition:
			"Ritem, v katerem sta svetloba in tema enako dolgi. Na hrvaških kartah Izo, mednarodno Iso.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "brzi-bljesak",
		area: "plovne-oznake",
		term: "hitri blisk",
		aka: ["K", "Q"],
		definition:
			"Bliski, ki se ponavljajo 50- do 79-krat na minuto. Na hrvaških kartah K, mednarodno Q. Luči kardinalnih oznak bliskajo hitro.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "vrlo-brzi-bljesak",
		area: "plovne-oznake",
		term: "zelo hitri blisk",
		aka: ["VK", "VQ"],
		definition:
			"Bliski, ki se ponavljajo 80- do 159-krat na minuto, torej hitreje od hitrih. Na hrvaških kartah VK, mednarodno VQ.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "morseovo-slovo-a",
		area: "plovne-oznake",
		term: "Morsejeva črka A",
		aka: ["Mo(A)"],
		definition:
			"Luč, ki bliska Morsejevo črko A (kratko, dolgo). To je eden od ritmov oznake varnih voda, poleg Iso, Oc ali dolgega bliska vsakih 10 s.",
		lesson: "ostale-oznake",
	},
	{
		id: "grupa-bljeskova",
		area: "plovne-oznake",
		term: "skupina bliskov",
		aka: ["skupina bliskov", "Fl(2)", "Fl(2+1)"],
		definition:
			"Bliski v skupini: število v oklepaju pove, koliko jih je zapovrstjo, npr. Fl(2) sta dva bliska. Fl(2+1) sta dva bliska in nato en, ritem razcepa kanala.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "period-svjetla",
		area: "plovne-oznake",
		term: "perioda luči",
		aka: ["perioda"],
		definition:
			"Čas v sekundah, po katerem se ritem ponovi. Zapis 8s pomeni, da se skupina bliskov ponavlja vsakih 8 sekund.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "visina-svjetla",
		area: "plovne-oznake",
		term: "višina luči",
		aka: ["višina"],
		definition:
			"Višina luči nad morjem v metrih. Zapis 14m pomeni, da je luč 14 m nad morjem.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "domet-svjetla",
		area: "plovne-oznake",
		term: "domet luči",
		aka: ["domet"],
		definition:
			"Razdalja v navtičnih miljah (M), na kateri se luč vidi. Zapis 12-9M pomeni, da se bela vidi 12 milj, rdeča pa 9.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "obojeni-sektor",
		area: "plovne-oznake",
		term: "obarvani sektor",
		definition:
			"Del kroga okoli luči, v katerem ima ta drugo barvo, najpogosteje rdečo. Rdeči sektor običajno pokriva plitvine in čeri. Na karti preveri, kaj je v njem in kje je varna pot.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "bijeli-sektor",
		area: "plovne-oznake",
		term: "beli sektor",
		definition:
			"Beli sektor pogosto označuje varen dostop, vendar ne zagotavlja varne plovbe po vsej dolžini. Pred spremembo kurza na karti preveri svoj položaj, meje sektorjev in nevarnosti.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "zatamnjenje",
		area: "plovne-oznake",
		term: "zatemnitev",
		definition:
			"Sektor, v katerem se luč sploh ne vidi. Na hrvaških kartah je označen s kratico Pot.",
		lesson: "karakteristike-svjetla",
	},
	{
		id: "racon",
		area: "plovne-oznake",
		term: "racon",
		aka: ["radarski svetilnik"],
		definition:
			"Radarski odzivnik na oznaki: ko ga zadene signal radarja, se na zaslonu radarja pojavi Morsejev znak. Na novi nevarnosti je to lahko črka D.",
		lesson: "ostale-oznake",
	},
	{
		id: "lucka-svjetla",
		area: "plovne-oznake",
		term: "pristaniške luči",
		definition:
			"Luči na valobranih ob vhodu v pristanišče. Gledano z morja je na levem valobranu rdeča, na desnem pa zelena luč, vplutje pa je med njima.",
		lesson: "lateralne-oznake",
	},
];

export default terms;
