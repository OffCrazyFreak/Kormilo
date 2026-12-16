import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "tramontana",
		area: "meteorologija",
		term: "tramontana",
		definition:
			"Északról (N) fújó hideg szél, a burához hasonló. Az Adria többi szeléhez hasonlóan arról az irányról kapta nevét, ahonnan fúj.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "bura",
		area: "meteorologija",
		term: "bura",
		definition:
			"Hideg, száraz északkeleti (NE) szél, amely erős lökésekkel zúdul le a hegyekből a tengerre. Az Adria legveszélyesebb szele, szinte előjel nélkül érkezik.",
		lesson: "bura-i-jugo",
	},
	{
		id: "jugo",
		area: "meteorologija",
		term: "jugo",
		aka: ["šilok", "široko"],
		definition:
			"Meleg, nedves délkeleti (SE) szél. Egyenletesen fúj, fokozatosan erősödik, felhőket és esőt hoz. Magas, hosszú hullámokat kelt.",
		lesson: "bura-i-jugo",
	},
	{
		id: "levanat",
		area: "meteorologija",
		term: "levanat",
		aka: ["levant"],
		definition:
			"Keleti (E) szél. Gyakran a burához hasonlít, ciklonnal esőt is hozhat, néha pedig a jó időt kísérő meleg szél.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ostro",
		area: "meteorologija",
		term: "oštro",
		definition:
			"Meleg, nedves déli (S) szél, a jugóhoz hasonló. Arról az irányról kapta a nevét, ahonnan fúj.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "lebic",
		area: "meteorologija",
		term: "lebić",
		aka: ["garbin"],
		definition:
			"Délnyugatról (SW), a nyílt tenger felől fúj. Felkavarja a délnyugatra nyitott kikötők és öblök vizét.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ponente",
		area: "meteorologija",
		term: "ponente",
		aka: ["pulenat"],
		definition:
			"Az Adrián ritka nyugati (W) szél. Gyorsan érkezik, rövid ideig tart, és veszélyes lehet.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "maestral",
		area: "meteorologija",
		term: "maestral",
		definition:
			"Kellemes nyári északnyugati (NW) szél, amely nappal a tenger felől a part felé fúj. Kora délután a legerősebb. A rendszeres maestral tartós jó időt jelez.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "burin",
		area: "meteorologija",
		term: "burin",
		definition:
			"Gyenge éjszakai szél a szárazföld felől. A maestralt váltja fel, mert éjjel a szárazföld gyorsabban lehűl, mint a tenger.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "nevera",
		area: "meteorologija",
		term: "nevera",
		definition:
			"Rövid, erős nyári zivatar. Hirtelen, általában nyugat felől (NW és SW közül) érkezik mennydörgéssel, záporral és erős széllökésekkel. Pontosan előre jelezni nehéz.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "kapa-oblaka",
		area: "meteorologija",
		term: "felhősapka",
		aka: ["fehér felhősapka"],
		definition:
			"Fehér felhő a part menti hegyeken, a közelgő bura jele. Amint meglátod, indulj a legközelebbi biztonságos kikötőbe vagy öbölbe.",
		lesson: "bura-i-jugo",
	},
	{
		id: "beaufortova-ljestvica",
		area: "meteorologija",
		term: "Beaufort-skála",
		aka: ["Beaufort-fokok", "Beaufort"],
		definition:
			"A szélerősség skálája 0-tól 12-ig, Beaufort-fokokban. Minden fok egy csomóban megadott sebességtartomány. Az adriai előrejelzések gyakran használják.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "tisina",
		area: "meteorologija",
		term: "szélcsend",
		definition:
			"A Beaufort-skála 0. foka. A szél 1 csomónál gyengébb, vagyis szinte nincs légmozgás. A következő fok a gyenge légmozgás.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "lahor",
		area: "meteorologija",
		term: "gyenge légmozgás",
		definition:
			"A Beaufort-skála 1. foka, 1-3 csomós széllel. A szélcsend és a könnyű szellő közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "povjetarac",
		area: "meteorologija",
		term: "könnyű szellő",
		definition:
			"A Beaufort-skála 2. foka, 4-6 csomós széllel. A gyenge légmozgás és a gyenge szél közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "slabi-vjetar",
		area: "meteorologija",
		term: "gyenge szél",
		definition:
			"A Beaufort-skála 3. foka, 7-10 csomós széllel. A könnyű szellő és a mérsékelt szél közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereni-vjetar",
		area: "meteorologija",
		term: "mérsékelt szél",
		definition:
			"A Beaufort-skála 4. foka, 11-16 csomós széllel. Már 4-es fok körül fehér hullámtarajok jelennek meg, a kis, nyitott hajóba becsap a víz, és a hajó instabillá válik.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereno-jaki-vjetar",
		area: "meteorologija",
		term: "élénk szél",
		definition:
			"A Beaufort-skála 5. foka, 17-21 csomós széllel. A mérsékelt és az erős szél közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-vjetar",
		area: "meteorologija",
		term: "erős szél",
		definition:
			"A Beaufort-skála 6. foka, 22-27 csomós széllel. Az élénk és a heves szél közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "zestoki-vjetar",
		area: "meteorologija",
		term: "heves szél",
		definition:
			"A Beaufort-skála 7. foka, 28-33 csomós széllel. Az erős és a viharos szél közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "olujni-vjetar",
		area: "meteorologija",
		term: "viharos szél",
		definition:
			"A Beaufort-skála 8. foka, 34-40 csomós széllel. A heves és az erősen viharos szél közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-olujni-vjetar",
		area: "meteorologija",
		term: "erősen viharos szél",
		definition:
			"A Beaufort-skála 9. foka, 41-47 csomós széllel. A viharos szél és a dühöngő vihar közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkanski-vjetar",
		area: "meteorologija",
		term: "dühöngő vihar",
		definition:
			"A Beaufort-skála 10. foka, 48-55 csomós széllel. Az erősen viharos szél és az orkánszerű vihar közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-orkanski-vjetar",
		area: "meteorologija",
		term: "orkánszerű vihar",
		definition:
			"A Beaufort-skála 11. foka, 56-63 csomós széllel. A dühöngő vihar és az orkán közötti fok.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkan",
		area: "meteorologija",
		term: "orkán",
		definition:
			"A Beaufort-skála legmagasabb foka, legalább 64 csomós széllel. Az előző fok az orkánszerű vihar.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "anticiklona",
		area: "meteorologija",
		term: "anticiklon",
		aka: ["magas légnyomás", "magas légnyomású terület"],
		definition:
			"Magas légnyomású terület, általában szép idővel. Az északi féltekén a levegő az óramutató járásával megegyezően áramlik körülötte. Ahogy közeledik, a barométer emelkedést jelez.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "ciklona",
		area: "meteorologija",
		term: "ciklon",
		aka: ["alacsony légnyomás", "alacsony légnyomású terület", "depresszió"],
		definition:
			"Alacsony légnyomású terület felhőkkel, esővel és széllel. Az északi féltekén a levegő az óramutató járásával ellentétesen áramlik körülötte. Ahogy közeledik, a barométer csökkenést jelez.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "magla",
		area: "meteorologija",
		term: "köd",
		definition:
			"A tenger felszínén lévő felhő, amely 1 km alá csökkenti a látótávolságot, és megnehezíti a navigációt. Ilyenkor kapcsold fel a fényeket, lassíts és adj ködjelzést.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "sumaglica",
		area: "meteorologija",
		term: "párásság",
		definition:
			"A levegő enyhébb homályossága 1 és 10 km közötti látótávolsággal. Ha a látótávolság 1 km alá csökken, ködről beszélünk.",
		lesson: "elementi-vremena",
	},
	{
		id: "cirus",
		area: "meteorologija",
		term: "cirrus",
		definition:
			"Magasan lévő, vékony, szálakból álló felhő. A négy alapforma egyike a stratus, a cumulus és a cumulonimbus mellett.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "stratus",
		area: "meteorologija",
		term: "stratus",
		definition:
			"Az eget beborító szürke felhőréteg. A négy alapforma egyike a cirrus, a cumulus és a cumulonimbus mellett.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulus",
		area: "meteorologija",
		term: "cumulus",
		definition:
			"Fehér, vattaszerű gomolyfelhő. A négy alapforma egyike a cirrus, a stratus és a cumulonimbus mellett.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulonimbus",
		area: "meteorologija",
		term: "cumulonimbus",
		definition:
			"Magas zivatarfelhő sötét alappal, gyakran üllő alakú tetővel. Mennydörgést, záport, olykor jégesőt és erős széllökéseket hoz. Ez a nevera felhője.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "zivo-more",
		area: "meteorologija",
		term: "szélhullámzás",
		definition:
			"Az éppen fújó szél keltette hullámok. A maradék hullámzás szél nélkül is fennmarad.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "mrtvo-more",
		area: "meteorologija",
		term: "maradék hullámzás",
		definition:
			"Hosszú, lekerekített hullámok szél nélkül. Egy vihar után maradhatnak vissza, vagy távoli vihart jelezhetnek.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "visina-vala",
		area: "meteorologija",
		term: "hullámmagasság",
		definition:
			"A hullámvölgy és a hullámhegy függőleges távolsága. A hullám három jellemzője közül az egyik, a hullámhossz és a periódus mellett.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "duzina-vala",
		area: "meteorologija",
		term: "hullámhossz",
		definition:
			"Két hullámhegy vízszintes távolsága. A hullám három jellemzője közül az egyik, a magasság és a periódus mellett.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "period-vala",
		area: "meteorologija",
		term: "hullámperiódus",
		definition:
			"Az az idő, amely két hullámhegy ugyanazon a ponton való áthaladása között telik el. A hullám három jellemzője közül az egyik, a magasság és a hossz mellett.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "plima",
		area: "meteorologija",
		term: "dagály",
		definition:
			"A tengerszint időszakos emelkedése a Hold és a Nap vonzása miatt. A Hold hatása erősebb. Az Adrián a dagály kicsi.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "oseka",
		area: "meteorologija",
		term: "apály",
		definition:
			"A tengerszint időszakos csökkenése a Hold és a Nap vonzása miatt. Az Adrián a szintkülönbség kicsi, nagyjából 20-50 cm.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "morske-mijene",
		area: "meteorologija",
		term: "árapály",
		aka: ["dagály és apály"],
		definition:
			"A dagály és az apály együtt. Az Adrián kis mértékű és vegyes: általában naponta két dagály és két apály van, néha csak egy.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "jadranska-struja",
		area: "meteorologija",
		term: "adriai áramlás",
		definition:
			"A földközi-tengeri áramlásnak az Otrantói-szoroson át belépő része. A keleti part mentén északnyugatra tart, majd az olasz part mentén tér vissza. Az óramutató járásával ellentétesen kering.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "pomorska-prognoza",
		area: "meteorologija",
		term: "tengeri előrejelzés",
		aka: ["tengeri időjárás-előrejelzés"],
		definition:
			"Tengeri időjárás-jelentés, amelyet a DHMZ Splitben naponta többször készít. Erős szélre és viharra is figyelmeztet. Parti rádióállomásokon is meghallgathatod.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "dhmz",
		area: "meteorologija",
		term: "DHMZ",
		aka: ["Državni hidrometeorološki zavod"],
		definition:
			"A horvát állami hidrometeorológiai szolgálat, amely az Adriára készít tengeri előrejelzést. A jelentést a meteo.hr oldalon is megtalálod.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "pmc-split",
		area: "meteorologija",
		term: "PMC Split",
		aka: ["Pomorski meteorološki centar"],
		definition:
			"A DHMZ spliti tengeri meteorológiai központja. Naponta többször készít tengeri előrejelzést az Adriára.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "vjetar",
		area: "meteorologija",
		term: "szél",
		definition:
			"A levegő áramlása a magasabb légnyomású terület felől az alacsonyabb légnyomású terület felé. Nyomáskülönbség nélkül nincs szél.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "oblak",
		area: "meteorologija",
		term: "felhő",
		definition:
			"Apró vízcseppek vagy jégkristályok látható együttese a levegőben. Alapformái a cirrus, a stratus, a cumulus és a cumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "oborine",
		area: "meteorologija",
		term: "csapadék",
		aka: ["hulló csapadék"],
		definition:
			"Eső, szitálás, hó és jégeső. A csapadék csökkenti a látótávolságot. Ilyenkor kapcsold fel a fényeket, lassíts és adj ködjelzést.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "reful",
		area: "meteorologija",
		term: "reful",
		aka: ["széllökés"],
		definition:
			"Erős és hirtelen széllökés. A bura ilyen lökésekben zúdul le a hegyekből a tengerre.",
		lesson: "bura-i-jugo",
	},
	{
		id: "barometar",
		area: "meteorologija",
		term: "barométer",
		definition:
			"A légnyomást hPa-ban mérő műszer. A hajón figyeld a légnyomás változását, mert a hirtelen esés rosszabb időt és erős szelet jelez.",
		lesson: "elementi-vremena",
	},
	{
		id: "higrometar",
		area: "meteorologija",
		term: "higrométer",
		definition:
			"A levegő páratartalmát mérő műszer. A relatív páratartalmat százalékban adja meg.",
		lesson: "elementi-vremena",
	},
	{
		id: "anemometar",
		area: "meteorologija",
		term: "anemométer",
		definition:
			"A szél sebességét mérő műszer. A sebességet csomóban, m/s-ban vagy Beaufort-fokban adják meg.",
		lesson: "elementi-vremena",
	},
	{
		id: "relativna-vlaga",
		area: "meteorologija",
		term: "relatív páratartalom",
		aka: ["a levegő páratartalma"],
		definition:
			"A levegő páratartalma százalékban, higrométerrel mérve. Ha a levegő lehűl, és a benne lévő vízgőz mennyisége nem változik, a relatív páratartalom nő. Így keletkezik éjjel harmat és köd.",
		lesson: "elementi-vremena",
	},
];

export default translation;
