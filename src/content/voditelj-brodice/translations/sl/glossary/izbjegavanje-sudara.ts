import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "colreg",
		area: "izbjegavanje-sudara",
		term: "COLREG",
		aka: [
			"Mednarodna pravila o izogibanju trčenju na morju",
			"pravila o izogibanju trčenju",
		],
		definition:
			"Mednarodna pravila o izogibanju trčenju na morju. Veljajo za vsa plovila na morju, od pedalina do tankerja.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "osmatranje",
		area: "izbjegavanje-sudara",
		term: "opazovanje",
		aka: ["stalno opazovanje"],
		definition:
			"Stalno gledanje in poslušanje okoli sebe, z vsem, kar imaš, na primer z radarjem in VHF. Večina trčenj majhnih plovil nastane zato, ker nekdo ni opazoval.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "sigurna-brzina",
		area: "izbjegavanje-sudara",
		term: "varna hitrost",
		definition:
			"Hitrost, pri kateri lahko pravočasno zaviješ ali se ustaviš. Ni stalno število: odvisna je od vidljivosti, prometa, vetra, morja in tvojega plovila.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "rizik-sudara",
		area: "izbjegavanje-sudara",
		term: "nevarnost trčenja",
		definition:
			"Nevarnost, da se dve plovili trčita. Obstaja, kadar se smer proti drugemu plovilu ne spreminja, plovilo pa je vse bližje. Ob dvomu štej, da nevarnost obstaja.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "stalni-smjer-prema-plovilu",
		area: "izbjegavanje-sudara",
		term: "stalna smer proti plovilu",
		definition:
			"Smer proti drugemu plovilu se med približevanjem ne spreminja. To je znak, da kurza vodita v isto točko, zato obstaja nevarnost trčenja.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "manevar-za-izbjegavanje-sudara",
		area: "izbjegavanje-sudara",
		term: "manever za izogibanje trčenju",
		definition:
			"Odziv, s katerim se izogneš trčenju: ukrepaj pravočasno in jasno, zavij toliko, da drugi takoj vidi spremembo, po potrebi pa upočasni ali se ustavi.",
		lesson: "osmatranje-i-rizik-sudara",
	},
	{
		id: "uski-kanal",
		area: "izbjegavanje-sudara",
		term: "ozek kanal",
		definition:
			"Ozek plovni prehod, v katerem se držiš desnega roba. Plovila, krajša od 20 m, jadrnice in ribiči ne smejo ovirati ladje, ki lahko varno pluje samo po kanalu.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "plovni-put",
		area: "izbjegavanje-sudara",
		term: "plovna pot",
		definition:
			"Pot, po kateri plujejo velike ladje. Z majhnim čolnom se je drži na razdalji, zlasti v megli.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "sheme-odvojene-plovidbe",
		area: "izbjegavanje-sudara",
		term: "sheme ločene plovbe",
		aka: ["TSS"],
		definition:
			"Prometni pasovi za velike ladje, kot avtoceste. Pluješ v smeri pasu, prečkaš pa ga s kurzom, čim bližje pravemu kotu. Plovila, krajša od 20 m, in jadrnice ne smejo ovirati ladij.",
		lesson: "uski-kanali-i-luke",
	},
	{
		id: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		term: "srečanje premec v premec",
		definition:
			"Dve motorni plovili plujeta premec proti premcu ali skoraj tako. Obe zavijeta v desno in se mimoideta z levima bokoma. Nihče nima prednosti.",
		lesson: "susret-u-protukursu",
	},
	{
		id: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		term: "križanje kurzov",
		definition:
			"Kurza dveh motornih plovil se sekata. Umakne se tisto, ki drugo vidi na desni strani, drugo pa ohrani kurz in hitrost.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "pretjecanje",
		area: "izbjegavanje-sudara",
		term: "prehitevanje",
		definition:
			"Drugemu plovilu se približuješ od zadaj, iz smeri več kot 22,5° za njegovo prečnico. Plovilo, ki prehiteva, se vedno umakne in ne križa pred premcem drugega plovila.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-pretjece",
		area: "izbjegavanje-sudara",
		term: "plovilo, ki prehiteva",
		definition:
			"Plovilo, ki se drugemu približuje od zadaj, več kot 22,5° za njegovo prečnico. Vedno se umakne, pa naj bo motorno, jadrnica ali kaj tretjega.",
		lesson: "pretjecanje",
	},
	{
		id: "plovilo-koje-se-uklanja",
		area: "izbjegavanje-sudara",
		term: "plovilo, ki se mora izogniti",
		definition:
			"Plovilo, ki se mora izogniti trčenju. Ukrepa zgodaj in jasno: zavije, upočasni ali se ustavi in ne križa pred premcem drugega. Pri križanju najpogosteje zavije v desno in gre za krmo.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "plovilo-koje-zadrzava-kurs-i-brzinu",
		area: "izbjegavanje-sudara",
		term: "plovilo, ki ohrani smer in hitrost",
		definition:
			"Plovilo, ki ohrani kurz in hitrost in spremlja drugo. Če se drugo ne umika, da pet kratkih signalov in sme manevrirati, ko pa se drugo samo ne more izogniti trčenju, mora.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "prednost",
		area: "izbjegavanje-sudara",
		term: "prednost",
		definition:
			"Položaj plovila, ki ohrani kurz in hitrost, medtem ko se drugo umika. Ne pomeni pravice do trčenja: če se drugo ne umika, moraš ukrepati tudi ti.",
		lesson: "krizanje-kurseva",
	},
	{
		id: "privjetrina",
		area: "izbjegavanje-sudara",
		term: "privetrna stran",
		definition:
			"Stran jadrnice, s katere piha veter, nasprotna tisti, na kateri je glavno jadro. Pri vetru na isti bok se umakne jadrnica, ki je bližje vetru.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "zavjetrina",
		area: "izbjegavanje-sudara",
		term: "zavetrna stran",
		definition:
			"Stran jadrnice, nasprotna vetru, tista, na kateri je glavno jadro. Pri vetru na isti bok jadrnica, ki je dlje od vetra, ohrani kurz, tista, ki je bližje vetru, pa se umakne.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "vjetar-s-lijeve-strane",
		area: "izbjegavanje-sudara",
		term: "veter z leve strani",
		aka: ["veter z levega boka", "veter z leve"],
		definition:
			"Jadrnica prejema veter z leve strani, kadar je glavno jadro na desni. Pri vetru na različna boka se umakne tisti, ki ga prejema z desne.",
		lesson: "jedrilice-medusobno",
	},
	{
		id: "presijecanje-kursa-ispred-pramca",
		area: "izbjegavanje-sudara",
		term: "križanje kurza pred premcem",
		aka: ["ne križaj pred premcem"],
		definition:
			"Prehod pred premcem drugega plovila. Plovilo, ki se umika ali prehiteva, tega ne sme storiti: gre za krmo drugega.",
		lesson: "pretjecanje",
	},
	{
		id: "radarski-kontakt",
		area: "izbjegavanje-sudara",
		term: "radarski kontakt",
		definition:
			"Plovilo, ki ga v megli vidiš samo na radarju. Pred prečnico ne zavijaj v levo, razen če ga prehitevaš; na boku ali za prečnico ne zavijaj proti njemu.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "plovidba-u-magli",
		area: "izbjegavanje-sudara",
		term: "plovba v megli",
		aka: ["plovba v zmanjšani vidljivosti", "v megli ni prednosti"],
		definition:
			"Ko se plovila ne vidijo, nihče nima prednosti. Vsako pluje z varno hitrostjo, prilagojeno vidljivosti, ima motor pripravljen in daje signale za meglo.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "najmanja-brzina-za-upravljanje",
		area: "izbjegavanje-sudara",
		term: "najmanjša hitrost za krmarjenje",
		aka: ["najmanjša hitrost za ohranitev krmarjenja"],
		definition:
			"Najmanjša hitrost, pri kateri lahko plovilo še krmariš. Nanjo upočasniš, ko v megli slišiš signal pred prečnico, po potrebi pa se tudi ustaviš.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		term: "vrstni red prednosti",
		definition:
			"Lestvica, kdo se komu umika: plovilo, ki ne more manevrirati, in plovilo z omejeno sposobnostjo manevriranja, ribič, jadrnica, motorno plovilo. Plovilo se umika tistim nad seboj.",
		lesson: "redoslijed-prednosti",
	},
];

export default terms;
