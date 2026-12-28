import type { ILesson } from "@/content/types";

const translation: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "Hogyan szerezhetsz engedélyt?",
	summary:
		"A vagy B kategória, hol jelentkezhetsz, mit vigyél magaddal, nagyjából mennyibe kerül, és hogyan zajlik a szóbeli vizsga.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"Horvátországban a kishajó vezetéséhez **kishajó-vezetői képesítést igazoló okmányra** van szükséged. A legtöbben **A** vagy **B** kategóriában vizsgáznak.\n\n**A kategória (15 éves kortól)**. Személyes használatú kishajó legfeljebb 7 m hosszúságig és 15 kW motorteljesítményig. A IIIa és IV közötti hajózási körzetekben, a szárazföld vagy a szigetek legközelebbi partjától legfeljebb 6 NM-re.\n\n**B kategória (16 éves kortól)**. Legfeljebb 15 m hosszú kishajók és 18 m hosszú jachtok személyes használatra vagy személyzet nélküli bérlésre. A III és IV közötti hajózási körzetekben, a szárazföld vagy a szigetek legközelebbi partjától legfeljebb 12 NM-re. 15 kW-nál erősebb motorral felszerelt kishajót 18 éves kortól vezethetsz. A B kategória egyes kereskedelmi tevékenységekre is elég, például a IIIc és IV körzetben végzett személyszállításhoz. A feltételek a tevékenységtől, a hajózási körzettől és a személyzettől függnek.\n\nA részleteket ebben a leckében találod: **Hajózási körzetek és az A, B és C kategória jogosultságai**.",
		},
		{
			type: "table",
			level: "common",
			caption: "A vagy B: vizsga, díj, tanfolyam és érvényesség",
			columns: ["", "A kategória", "B kategória"],
			rows: [
				["Vizsga", "1 tárgy: a hajózás alapjai", "5 tárgy"],
				["Vizsga horvátul", "23,23 EUR", "58,40 EUR"],
				["Vizsga idegen nyelven", "42,47 EUR", "108,83 EUR"],
				["Tanfolyam", "nem kötelező", "nem kötelező"],
				["Érvényességi idő", "nincs meghatározva", "nincs meghatározva"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"C kategória létezik, de kötelező hozzá egy tengerészeti képzőhelyen elvégzett tanfolyam (bővebben a Hajózási körzetek és az A, B és C kategória jogosultságai című leckében). Kishajó-vezetői D kategória nincs. Ha itt jársz, valószínűleg egyikre sincs szükséged.\n\n**Kell tanfolyam?** A és B kategóriában az előírt életkor és a sikeres vizsga elég. Önállóan is felkészülhetsz, és közvetlenül jelentkezhetsz a vizsgára.\n\nMár bejelentették a reformot, várhatóan 2027-re. A vizsgának számítógépes része lesz, a B kategóriához pedig kötelező gyakorlati oktatást terveznek. Az új szabályok elfogadásáig az itt leírtak érvényesek.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"A kiegészítő rádiótelefon-vizsga (RTF) külön vizsga, díja 19,24 EUR, idegen nyelven 34,51 EUR. A rádiótelefonálás a B kategóriás vizsga egyik tárgya.\n\n*A díjak ellenőrzésének dátuma: 2026. 12. 28.*\n\nA magántanfolyam választható. Iskolától függően körülbelül 100 és 350 EUR közötti összegbe kerül.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**A jelentkezés 8 lépése**\n\n1. **Válassz kategóriát.** Hasonlítsd össze a korhatárt, a hajóra vonatkozó feltételeket és a hajózási körzeteket.\n2. **Válassz vizsgahelyet.** Jelentkezhetsz Zágrábban, a Tengerügyi, Közlekedési és Infrastrukturális Minisztériumban (voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 vagy 01 6169 250), vagy a parti kikötői kapitányságok egyikén: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče vagy Dubrovnik.\n3. **Kérj időpontot.** Lejjebb találsz levélmintát. Az időpontok városonként eltérnek.\n4. **Készítsd elő az iratokat.** A listát lejjebb találod.\n5. **A díjat** a vizsgát szervező iroda útmutatása szerint fizesd be.\n6. **Készülj fel.** Nézd át a leckéket és a kérdéseket, majd tölts ki egy próbavizsgát az alkalmazásban.\n7. **Menj el a vizsgára** a megbeszélt időpontban, és vidd magaddal a személyi igazolványodat. Az iroda előre közli a helyet és az időpontot.\n8. **Eredmény.** A bizottság közvetlenül a vizsga után közli. A horvát és angol nyelvű okmányt az irodában veheted át.",
		},
		{
			type: "example",
			level: "common",
			title: "E-mail-minta a jelentkezéshez",
			markdown:
				"**Tárgy:** Jelentkezés B kategóriás kishajó-vezetői vizsgára\n\nTisztelt Ügyintéző!\n\nSzeretnék jelentkezni a B kategóriás kishajó-vezetői vizsgára.\n\nKérem, tájékoztasson a legközelebbi szabad időpontokról, a szükséges iratokról és a vizsgadíj befizetéséhez szükséges adatokról.\n\nÜdvözlettel:\nTeljes név\nMobiltelefonszám",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Ha nem beszélsz horvátul, írj angolul, és kérdezd meg a levélben, milyen nyelven vizsgázhatsz.",
		},
		{
			type: "remember",
			level: "common",
			title: "Általában ezeket az iratokat kérik",
			items: [
				"Kitöltött vizsgajelentkezési lap (az iroda elküldi az űrlapot)",
				"A személyi igazolvány másolata",
				"Ha egy korábban letett elsősegélyvizsgát szeretnél elfogadtatni, adj be írásos igazolást. Kérdezd meg az irodát, hogy elfogadja-e a vezetői engedélyed másolatát.",
				"Két 3 × 3,5 cm-es fénykép",
				"A díj befizetésének igazolása",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				'**Hogyan zajlik a vizsga?** A vizsga **szóbeli**, egy **háromtagú bizottság** előtt. A kategóriában egy tárgyból vizsgázol, a hajózás alapjaiból. B kategóriában öt tárgy van: tengeri navigáció, motorismeret, tengeri hajózás, szabályok és meteorológia, manőverezés, biztonság és elsősegély, valamint rádiótelefonálás. Gyakran kapsz egy rövid térképi feladatot (útirány, távolság, helymeghatározás), és kötni kell egy csomót. A vizsgán nem vezetsz kishajót.\n\nMinden tárgyból "megfelelt" vagy "nem felelt meg" értékelést kapsz. A vizsga akkor sikeres, ha minden tárgyból megfelelsz. Nincs hivatalos kérdéslista vagy előírt kérdésszám. A vizsgázók hat-hét és nagyjából harminc közötti kérdésről számolnak be, a vizsga várakozással együtt körülbelül tizenöt perctől egy óráig tart. A vizsgáztatók értékelik, ha a saját szavaiddal magyarázod el a helyzetet. Ha nem sikerül a vizsga, új időpontra kell jelentkezned, és általában újra ki kell fizetned a díjat. Az idegen nyelvű vizsga lehetősége az irodától és az időponttól függ, ezért egyeztess előre.\n\n*Utoljára ellenőrizve: 2026. 11. 23.*',
		},
		{
			type: "check",
			level: "common",
			questionId: "propisi-038",
		},
		{
			type: "check",
			level: "common",
			questionId: "propisi-039",
		},
	],
	cheatSheet: [
		"A részleteket ebben a leckében találod: Hajózási körzetek és az A, B és C kategória jogosultságai.",
		"Az A és a B kategóriához nem kell tanfolyamot végezned.",
		"Jelentkezés: a zágrábi minisztériumban vagy egy kikötői kapitányságon.",
		"Iratok: jelentkezési lap, a személyi igazolvány másolata, két fénykép és befizetési igazolás. A már letett elsősegélyvizsga elismeréséhez adj be írásos igazolást.",
		"Vizsgadíjak: A 23,23 EUR, B 58,40 EUR, külön kiegészítő rádiótelefon-vizsga 19,24 EUR. Idegen nyelven: 42,47, 108,83 és 34,51 EUR.",
		"A vizsga szóbeli, háromtagú bizottság előtt.",
	],
	source: "original",
};

export default translation;
