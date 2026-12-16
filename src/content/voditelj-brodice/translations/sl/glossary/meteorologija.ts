import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "tramontana",
		area: "meteorologija",
		term: "tramontana",
		definition:
			"Hladen veter, ki piha s severa (N) in je podoben buri. Kot vsak veter na Jadranu se imenuje po smeri, iz katere prihaja.",
		lesson: "vjetrovi-jadrana",
	},
	{
		id: "bura",
		area: "meteorologija",
		term: "burja (bura)",
		definition:
			"Hladen in suh veter s severovzhoda (NE), ki se z gora spušča na morje v močnih sunkih. Je najnevarnejši veter na Jadranu in prihaja skoraj brez napovedi.",
		lesson: "bura-i-jugo",
	},
	{
		id: "jugo",
		area: "meteorologija",
		term: "jugo",
		aka: ["šilok", "široko"],
		definition:
			"Topel in vlažen veter z jugovzhoda (SE), ki piha enakomerno, se krepi postopoma ter prinaša oblake in dež. Dviguje velike in dolge valove.",
		lesson: "bura-i-jugo",
	},
	{
		id: "levanat",
		area: "meteorologija",
		term: "levanat",
		aka: ["levant"],
		definition:
			"Vzhodni veter (E). Pogosto ima značilnosti bure, ob ciklonu lahko prinese dež, včasih pa je topel veter lepega vremena.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ostro",
		area: "meteorologija",
		term: "oštro",
		definition:
			"Topel in vlažen veter z juga (S), podoben jugu. Imenuje se po smeri, iz katere prihaja.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "lebic",
		area: "meteorologija",
		term: "lebić",
		aka: ["garbin"],
		definition:
			"Veter z jugozahoda (SW), z odprtega morja. Pristanišča in zalivi, odprti proti jugozahodu, so ob njem nemirni.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "ponente",
		area: "meteorologija",
		term: "ponente",
		aka: ["pulenat"],
		definition:
			"Zahodni veter (W), ki je pri nas redek. Pride hitro, traja kratko in je lahko nevaren.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "maestral",
		area: "meteorologija",
		term: "maestral",
		aka: ["maestrale", "mistral"],
		definition:
			"Prijeten poletni veter s severozahoda (NW), ki podnevi piha z morja proti obali. Najmočnejši je zgodaj popoldne, redni maestral pa pomeni stabilno lepo vreme.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "burin",
		area: "meteorologija",
		term: "burin",
		definition:
			"Šibek nočni veter s kopnega, ki zamenja maestral, ker se kopno ponoči ohladi hitreje od morja.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "nevera",
		area: "meteorologija",
		term: "nevera",
		definition:
			"Kratko in močno poletno neurje, ki pride nenadoma, običajno z zahoda (NW do SW), z grmenjem, ploho in močnimi sunki vetra. Težko ga je natančno napovedati.",
		lesson: "maestral-nevera-i-ostali",
	},
	{
		id: "kapa-oblaka",
		area: "meteorologija",
		term: "kapa oblakov",
		aka: ["bela kapa oblakov"],
		definition:
			"Bel oblak na obalnih gorah, znak, da prihaja bura. Takoj ko ga zagledaš, odpluj v najbližje varno pristanišče ali zaliv.",
		lesson: "bura-i-jugo",
	},
	{
		id: "beaufortova-ljestvica",
		area: "meteorologija",
		term: "Beaufortova lestvica",
		aka: ["Bf", "Beaufort"],
		definition:
			"Lestvica jakosti vetra s stopnjami od 0 do 12 (Bf). Vsaka stopnja je razpon hitrosti v vozlih, napovedi za Jadran pa jo pogosto uporabljajo.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "tisina",
		area: "meteorologija",
		term: "tišina",
		definition:
			"Stopnja 0 Beaufortove lestvice: veter, šibkejši od 1 kn, torej skoraj brez vetra. Naslednja stopnja je lahor.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "lahor",
		area: "meteorologija",
		term: "lahor",
		definition:
			"Stopnja 1 Beaufortove lestvice: veter od 1 do 3 kn. Sosednji stopnji sta tišina in vetrič.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "povjetarac",
		area: "meteorologija",
		term: "vetrič",
		definition:
			"Stopnja 2 Beaufortove lestvice: veter od 4 do 6 kn. Sosednji stopnji sta lahor in šibek veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "slabi-vjetar",
		area: "meteorologija",
		term: "šibek veter",
		definition:
			"Stopnja 3 Beaufortove lestvice: veter od 7 do 10 kn. Sosednji stopnji sta vetrič in zmeren veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereni-vjetar",
		area: "meteorologija",
		term: "zmeren veter",
		definition:
			"Stopnja 4 Beaufortove lestvice: veter od 11 do 16 kn. Že okoli 4 Bf se na morju pojavijo beli grebeni, majhen odprt čoln pa postane moker in nestabilen.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "umjereno-jaki-vjetar",
		area: "meteorologija",
		term: "zmerno močan veter",
		definition:
			"Stopnja 5 Beaufortove lestvice: veter od 17 do 21 kn. Sosednji stopnji sta zmeren veter in močan veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-vjetar",
		area: "meteorologija",
		term: "močan veter",
		definition:
			"Stopnja 6 Beaufortove lestvice: veter od 22 do 27 kn. Sosednji stopnji sta zmerno močan veter in zelo močan veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "zestoki-vjetar",
		area: "meteorologija",
		term: "zelo močan veter",
		definition:
			"Stopnja 7 Beaufortove lestvice: veter od 28 do 33 kn. Sosednji stopnji sta močan veter in viharni veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "olujni-vjetar",
		area: "meteorologija",
		term: "viharni veter",
		definition:
			"Stopnja 8 Beaufortove lestvice: veter od 34 do 40 kn. Sosednji stopnji sta zelo močan veter in močan viharni veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-olujni-vjetar",
		area: "meteorologija",
		term: "močan viharni veter",
		definition:
			"Stopnja 9 Beaufortove lestvice: veter od 41 do 47 kn. Sosednji stopnji sta viharni veter in orkanski veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkanski-vjetar",
		area: "meteorologija",
		term: "orkanski veter",
		definition:
			"Stopnja 10 Beaufortove lestvice: veter od 48 do 55 kn. Sosednji stopnji sta močan viharni veter in močan orkanski veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "jaki-orkanski-vjetar",
		area: "meteorologija",
		term: "močan orkanski veter",
		definition:
			"Stopnja 11 Beaufortove lestvice: veter od 56 do 63 kn. Sosednji stopnji sta orkanski veter in orkan.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "orkan",
		area: "meteorologija",
		term: "orkan",
		definition:
			"Najvišja stopnja Beaufortove lestvice: veter od 64 kn naprej. Prejšnja stopnja je močan orkanski veter.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "anticiklona",
		area: "meteorologija",
		term: "anticiklona",
		aka: ["visok tlak", "območje visokega tlaka"],
		definition:
			"Območje visokega zračnega tlaka z večinoma lepim vremenom. Na severni polobli zrak kroži v smeri urnega kazalca, barometer pa raste, ko se približuje.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "ciklona",
		area: "meteorologija",
		term: "ciklona",
		aka: ["nizek tlak", "območje nizkega tlaka", "depresija"],
		definition:
			"Območje nizkega zračnega tlaka z oblaki, dežjem in vetrom. Na severni polobli kroži v nasprotni smeri urnega kazalca, barometer pa pada, ko se približuje.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "magla",
		area: "meteorologija",
		term: "megla",
		definition:
			"Oblak tik nad morsko gladino, ki zmanjša vidljivost na manj kot 1 km in otežuje navigacijo. Tedaj prižgeš luči, upočasniš in daješ signale za meglo.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "sumaglica",
		area: "meteorologija",
		term: "meglica",
		definition:
			"Šibkejša zamegljenost zraka, v kateri je vidljivost od 1 do 10 km. Ko je vidljivost manjša od 1 km, je to že megla.",
		lesson: "elementi-vremena",
	},
	{
		id: "cirus",
		area: "meteorologija",
		term: "cirus",
		definition:
			"Tanek, visok oblak v obliki pramenov. Je ena od štirih osnovnih oblik oblakov, poleg stratusa, kumulusa in kumulonimbusa.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "stratus",
		area: "meteorologija",
		term: "stratus",
		definition:
			"Siva plast oblakov, ki prekriva nebo. Je ena od štirih osnovnih oblik oblakov, poleg cirusa, kumulusa in kumulonimbusa.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulus",
		area: "meteorologija",
		term: "kumulus",
		definition:
			"Bele kopice oblakov, podobne vati. Je ena od štirih osnovnih oblik oblakov, poleg cirusa, stratusa in kumulonimbusa.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "kumulonimbus",
		area: "meteorologija",
		term: "kumulonimbus",
		definition:
			"Visok nevihtni oblak, temen pri dnu, pogosto z vrhom v obliki nakovala. Prinaša grmenje, plohe, včasih točo in močne sunke vetra; to je oblak nevere.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "zivo-more",
		area: "meteorologija",
		term: "vetrno morje",
		definition:
			"Valovi, ki jih ustvarja veter, ki prav piha, za razliko od mrtvega morja, ki ostane brez vetra.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "mrtvo-more",
		area: "meteorologija",
		term: "mrtvo morje",
		definition:
			"Dolgi, zaobljeni valovi brez vetra: ostanek neurja ali napoved neurja od daleč.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "visina-vala",
		area: "meteorologija",
		term: "višina vala",
		definition:
			"Navpična razdalja od dola do vrha vala. Skupaj z dolžino in periodo je ena od treh mer, s katerimi opišeš val.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "duzina-vala",
		area: "meteorologija",
		term: "dolžina vala",
		definition:
			"Vodoravna razdalja med dvema vrhoma valov. Skupaj z višino in periodo je ena od treh mer, s katerimi opišeš val.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "period-vala",
		area: "meteorologija",
		term: "perioda vala",
		definition:
			"Čas med dvema vrhoma valov, ki gresta mimo iste točke. Skupaj z višino in dolžino je ena od treh mer, s katerimi opišeš val.",
		lesson: "beaufort-i-valovi",
	},
	{
		id: "plima",
		area: "meteorologija",
		term: "plima",
		aka: ["visoka voda"],
		definition:
			"Periodično dviganje gladine morja zaradi privlačnosti Lune in Sonca, pri čemer Luna deluje močneje. Na Jadranu je plima majhna.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "oseka",
		area: "meteorologija",
		term: "oseka",
		aka: ["nizka voda"],
		definition:
			"Periodično spuščanje gladine morja zaradi privlačnosti Lune in Sonca. Razlika gladine na Jadranu je majhna, okoli 20 do 50 cm.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "morske-mijene",
		area: "meteorologija",
		term: "morske mene",
		aka: ["plima in oseka"],
		definition:
			"Plima in oseka skupaj. Na Jadranu sta majhni in mešani: najpogosteje dve plimi in dve oseki na dan, včasih pa samo ena.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "jadranska-struja",
		area: "meteorologija",
		term: "Jadranski tok",
		definition:
			"Del sredozemskega toka, ki vstopa skozi Otrantska vrata, teče ob vzhodni obali proti severozahodu in se vrača ob italijanski. Kroži v nasprotni smeri urnega kazalca.",
		lesson: "struje-plima-oseka",
	},
	{
		id: "pomorska-prognoza",
		area: "meteorologija",
		term: "pomorska napoved",
		aka: ["pomorska vremenska napoved"],
		definition:
			"Vremenska napoved za morje, ki jo DHMZ v Splitu pripravlja večkrat na dan, z opozorili o močnem vetru in neurju. Poslušaš jo tudi prek obalnih radijskih postaj.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "dhmz",
		area: "meteorologija",
		term: "DHMZ",
		aka: ["Državni hidrometeorološki zavod"],
		definition:
			"Državni hidrometeorološki zavod, služba, ki pripravlja pomorsko napoved za Jadran. Napoved najdeš tudi na internetu na meteo.hr.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "pmc-split",
		area: "meteorologija",
		term: "PMC Split",
		aka: ["Pomorski meteorološki center"],
		definition:
			"Pomorski meteorološki center v Splitu v sestavi DHMZ. Večkrat na dan pripravlja pomorsko napoved za Jadran.",
		lesson: "prognoza-i-upozorenja",
	},
	{
		id: "vjetar",
		area: "meteorologija",
		term: "veter",
		definition:
			"Zračni tok z območja višjega proti območju nižjega tlaka. Brez razlike v tlaku ni vetra.",
		lesson: "tlak-ciklone-anticiklone",
	},
	{
		id: "oblak",
		area: "meteorologija",
		term: "oblak",
		definition:
			"Vidna skupina drobnih kapljic ali ledenih kristalčkov v zraku. Osnovne oblike so cirus, stratus, kumulus in kumulonimbus.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "oborine",
		area: "meteorologija",
		term: "padavine",
		definition:
			"Dež, pršenje, sneg in toča. Padavine zmanjšajo vidljivost, zato tedaj prižgeš luči, upočasniš in daješ signale za meglo.",
		lesson: "oblaci-magla-oborine",
	},
	{
		id: "reful",
		area: "meteorologija",
		term: "reful",
		definition:
			"Močan in nenaden sunek vetra. Bura se z gora spušča na morje prav v refulih.",
		lesson: "bura-i-jugo",
	},
	{
		id: "barometar",
		area: "meteorologija",
		term: "barometer",
		definition:
			"Instrument za merjenje zračnega tlaka v hPa. Na plovilu spremljaš, kako se tlak spreminja, ker nenaden padec tlaka napoveduje poslabšanje in močan veter.",
		lesson: "elementi-vremena",
	},
	{
		id: "higrometar",
		area: "meteorologija",
		term: "higrometer",
		definition:
			"Instrument za merjenje vlažnosti zraka, ki se izraža v odstotkih kot relativna vlažnost.",
		lesson: "elementi-vremena",
	},
	{
		id: "anemometar",
		area: "meteorologija",
		term: "anemometer",
		definition:
			"Instrument za merjenje hitrosti vetra, ki se izraža v vozlih, m/s ali Beaufortih.",
		lesson: "elementi-vremena",
	},
	{
		id: "relativna-vlaga",
		area: "meteorologija",
		term: "relativna vlažnost",
		aka: ["vlažnost zraka"],
		definition:
			"Vlažnost zraka, izražena v odstotkih, se meri s higrometrom. Ko se zrak ohlaja, hlapov v njem pa je enako, relativna vlažnost raste, zato ponoči nastajata rosa in megla.",
		lesson: "elementi-vremena",
	},
];

export default terms;
