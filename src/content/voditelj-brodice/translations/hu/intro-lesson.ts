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
				"Horvátországban a kishajó vezetéséhez **kishajó-vezetői képesítést igazoló okmányra** van szükséged. A legtöbben **A** vagy **B** kategóriában vizsgáznak.\n\nAz A az alapengedély a kisebb hajók part menti vezetéséhez. A B több jogosultságot ad, és a legtöbben ezzel járnak jobban: mindenre érvényes, amire az A, és többre is. Az életkorra, a hajó hosszára, a motorteljesítményre és a parttól mért távolságra vonatkozó pontos szabályokat a Hajózási körzetek és az A, B és C kategória jogosultságai című leckében találod. Több az anyag, de jó felkészüléssel a vizsga alig nehezebb.",
		},
		{
			type: "table",
			level: "common",
			caption: "A vagy B: vizsga, díj, tanfolyam és érvényesség",
			columns: ["", "A kategória", "B kategória"],
			rows: [
				["Vizsga", "1 tárgy: a hajózás alapjai", "5 tárgy"],
				["Vizsgadíj", "kb. 23 EUR", "58,40 EUR"],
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
			type: "warning",
			level: "common",
			markdown:
				"**Ellenőrizd az összegeket:** a B kategóriás vizsga díja 58,40 EUR, a minisztériumi űrlap szerint. Az A kategóriás vizsgára kb. 23 EUR-t adunk meg, de ezt az összeget csak az iskolák oldalain találtuk, ezért ellenőrizd a kikötői kapitányságnál. A tanfolyam magánképzés és szabadon választható. Az iskolák nagyjából 100 és 350 EUR közötti díjat kérnek érte. Az összegek változhatnak, különösen a bejelentett új szabályok életbe lépésekor.\n\nFizetés előtt várd meg az iroda tájékoztatását. **A hivatkozási szám irodánként eltér**, az összeget és az utalási adatokat az időponttal együtt kapod meg.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**A jelentkezés 8 lépése**\n\n1. **Válassz kategóriát.** Ha bizonytalan vagy, válaszd a B kategóriát.\n2. **Válassz vizsgahelyet.** Jelentkezhetsz Zágrábban, a Tengerügyi, Közlekedési és Infrastrukturális Minisztériumban (voditelj.brodice@pomorstvo.hr, tel. 01 6169 198 vagy 01 6169 250), vagy a parti kikötői kapitányságok egyikén: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče vagy Dubrovnik.\n3. **Kérj időpontot.** Lejjebb találsz levélmintát. Az időpontok városonként eltérnek.\n4. **Készítsd elő az iratokat.** A listát lejjebb találod.\n5. **Fizesd be a díjat**, miután megkaptad az irodától az űrlapot és az utalási adatokat.\n6. **Készülj fel.** Nézd át a leckéket és a kérdéseket, majd tölts ki egy próbavizsgát az alkalmazásban.\n7. **Menj el a vizsgára** a megbeszélt időpontban, és vidd magaddal a személyi igazolványodat. Az iroda előre közli a helyet és az időpontot.\n8. **Eredmény.** A bizottság közvetlenül a vizsga után közli. A horvát és angol nyelvű okmányt az irodában veheted át.",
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
				"A vezetői engedély másolata az elsősegélyvizsga igazolására (ha nincs jogosítványod, kérdezd meg az irodát, milyen más igazolást fogadnak el)",
				"Két 3 × 3,5 cm-es fénykép",
				"A díj befizetésének igazolása",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				'**Hogyan zajlik a vizsga?** A vizsga **szóbeli**, egy **háromtagú bizottság** előtt. A kategóriában egy tárgyból vizsgázol, a hajózás alapjaiból. B kategóriában öt tárgy van: tengeri navigáció, motorismeret, tengeri hajózás, szabályok és meteorológia, manőverezés, biztonság és elsősegély, valamint rádiótelefonálás. Gyakran kapsz egy rövid térképi feladatot (útirány, távolság, helymeghatározás), és kötni kell egy csomót. A vizsgán nem vezetsz kishajót.\n\nMinden tárgyból "megfelelt" vagy "nem felelt meg" értékelést kapsz. A vizsga akkor sikeres, ha minden tárgyból megfelelsz. Nincs hivatalos kérdéslista vagy előírt kérdésszám. A vizsgázók hat-hét és nagyjából harminc közötti kérdésről számolnak be, a vizsga várakozással együtt körülbelül tizenöt perctől egy óráig tart. A vizsgáztatók értékelik, ha a saját szavaiddal magyarázod el a helyzetet. Ha nem sikerül a vizsga, új időpontra kell jelentkezned, és általában újra ki kell fizetned a díjat. Az idegen nyelvű vizsga lehetősége az irodától és az időponttól függ, ezért egyeztess előre.\n\n*Utoljára ellenőrizve: 2026. 11. 23. A díjak ellenőrzésének dátuma: 2026. 12. 13. A B kategória díja a minisztérium űrlapjáról származik. Az A kategória díja és a tanfolyam ára az iskolák oldalairól származik, ezért ezek tájékoztató jellegű összegek.*',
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
		"A legtöbben a B kategóriával járnak a legjobban. Az A, B és C kategória jogosultságait a Hajózási körzetek és jogosultságok című leckében találod.",
		"Az A és a B kategóriához nem kell tanfolyamot végezned.",
		"Jelentkezés: a zágrábi minisztériumban vagy egy kikötői kapitányságon.",
		"Iratok: jelentkezési lap, a személyi igazolvány másolata, két fénykép, befizetési igazolás, valamint a vezetői engedély másolata, ha van jogosítványod.",
		"A díj kb. 23 EUR (A), illetve 58,40 EUR (B). Az utaláshoz szükséges hivatkozási számot az iroda űrlapján találod.",
		"A vizsga szóbeli, háromtagú bizottság előtt.",
	],
	source: "original",
};

export default translation;
