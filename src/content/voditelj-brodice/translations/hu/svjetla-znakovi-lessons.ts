import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "vrste-i-sektori-svjetala",
		area: "svjetla-znakovi",
		order: 1,
		title: "A fények típusai és szektorai",
		summary:
			"Milyen fények vannak, milyen színűek és milyen irányba világítanak?",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Éjjel a másik jármű testét rendszerint eltakarja a sötétség, csak a fényeit látod. Ezekből három dolgot kell megállapítanod: **milyen** jármű, **merre** tart, és **kell-e cselekedned**.\n\nA fényeket napnyugtától napkeltéig, valamint nappal is fel kell kapcsolni, ha rossz a látás, például ködben vagy heves esőben.",
			},
			{
				type: "table",
				level: "common",
				caption: "Alapfények",
				columns: ["Fény", "Szín", "Szög", "Milyen irányba világít?"],
				rows: [
					[
						"Árbócfény",
						"fehér",
						"225°",
						"előre és kétoldalt, kissé a keresztirány mögé",
					],
					[
						"Jobb oldalfény",
						"zöld",
						"112,5°",
						"az orrtól jobbra, kissé a keresztirány mögé",
					],
					[
						"Bal oldalfény",
						"piros",
						"112,5°",
						"az orrtól balra, kissé a keresztirány mögé",
					],
					["Farfény", "fehér", "135°", "hátrafelé"],
					["Vontatófény", "sárga", "135°", "hátrafelé, a farfény fölött"],
					[
						"Körfény",
						"fehér, piros, zöld vagy sárga",
						"360°",
						"minden irányba",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Fordulj körbe a jármű körül, és figyeld meg, melyik irányból milyen fényeket látsz.",
				props: {
					focus: "sectors",
					vessel: "power-12-50m",
				},
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A fények együtt egy teljes kört lefednek, ezért minden irányból legalább egyet látsz.\n\nA határ a keresztirány mögött 22,5°-ra van. A keresztirány a vízi jármű hossztengelyére merőleges vonal, pontosan oldalirányban. E határ mögött csak a farfény látszik.",
			},
			{
				type: "remember",
				level: "common",
				title: "Jegyezd meg",
				items: [
					"Jobbra zöld, balra piros.",
					"Ha mindkét oldalfényt egyszerre látod, a vízi jármű egyenesen feléd tart.",
					"Ha csak a fehér farfényt látod, hátulról nézed a járművet. Távolodik, vagy te éred utol.",
					"A farfény fölött sárga fény: a vízi jármű vontat valamit.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-006",
			},
			{
				type: "table",
				level: "B",
				caption: "A fények legkisebb hatótávolsága tengeri mérföldben",
				columns: [
					"A vízi jármű hossza",
					"Árbócfény",
					"Oldalfények",
					"Farfény",
					"Körfények",
				],
				rows: [
					["50 m és hosszabb", "6", "3", "3", "3"],
					[
						"Legalább 12 m, de 50 m-nél rövidebb",
						"5 (3, ha 20 m-nél rövidebb)",
						"2",
						"2",
						"2",
					],
					["12 m-nél rövidebb", "2", "1", "2", "2"],
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-007",
			},
		],
		cheatSheet: [
			"Fehér árbócfény 225°, fehér farfény 135°, oldalfények egyenként 112,5°.",
			"Jobbra zöld, balra piros.",
			"A fények napnyugtától napkeltéig és korlátozott látási viszonyok esetén világítanak.",
			"A sárga vontatófény a farfény fölött van.",
		],
		source: "original",
	},
	{
		slug: "svjetla-motornih-plovila",
		area: "svjetla-znakovi",
		order: 2,
		title: "Gépi meghajtású vízi járművek fényei",
		summary:
			"Milyen fényt visel a gépi meghajtású vízi jármű a hossza alapján?",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Gépi meghajtású minden olyan vízi jármű, amelyet motor hajt. Ide tartozik a motorral haladó vitorlás is akkor is, ha a vitorlái fel vannak húzva (lásd a Vitorlások és evezős csónakok leckét).\n\nMinél hosszabb a jármű, annál több fénye van.",
			},
			{
				type: "table",
				level: "common",
				caption: "Gépi meghajtású vízi járművek menetben",
				columns: ["Vízi jármű", "Fények"],
				rows: [
					[
						"7 m-nél rövidebb, legfeljebb 7 csomós végsebességgel",
						"körben látható fehér fény, lehetőség szerint oldalfényekkel",
					],
					[
						"12 m-nél rövidebb",
						"oldalfények és körben látható fehér fény (vagy árbócfény, oldalfények és farfény)",
					],
					[
						"Legalább 12 m, de 50 m-nél rövidebb",
						"árbócfény, oldalfények és farfény",
					],
					[
						"50 m és hosszabb",
						"két árbócfény (a hátsó magasabban), oldalfények és farfény",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Változtasd meg a vízi jármű hosszát, és hasonlítsd össze az elölről, oldalról és hátulról látható fényeket.",
				props: {
					focus: "power-driven",
					vessel: "power-over-50m",
				},
			},
			{
				type: "example",
				level: "common",
				title: "Mit látsz az egyes irányokból?",
				markdown:
					"Elölről: árbócfény, piros és zöld.\n\nJobbról: árbócfény és zöld.\n\nBalról: árbócfény és piros.\n\nHátulról: csak a farfény.",
			},
			{
				type: "text",
				level: "A",
				markdown:
					"Az A kategóriával legfeljebb 7 m hosszú, legfeljebb 15 kW-os kishajót vezethetsz. Ha a motoros kishajó pontosan 7 m hosszú, vagy a legnagyobb sebessége meghaladja a 7 csomót, a fehér körfény mellett oldalfények is kellenek.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"A fehér árbócfény gépi meghajtást jelez.",
					"A 12 m-nél rövidebb géphajó az oldalfények mellett az árbócfény és a farfény helyett egy körben látható fehér fényt mutathat.",
					"50 m-től két árbócfény látszik. Ha pontosan egymás fölött látod őket, a hajó egyenesen feléd tart.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-010",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A vízkiszorítás nélkül (a víz fölött) haladó légpárnás jármű a gépi meghajtású vízi jármű fényei mellett **körben látható, sárga villogó fényt** is mutat.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-015",
			},
		],
		cheatSheet: [
			"7 m alatt, legfeljebb 7 csomós végsebességnél: körben látható fehér fény, és ha lehetséges, oldalfények.",
			"12 m alatt: az oldalfények és a körben látható fehér fény választható megoldás.",
			"Legalább 12 m, de 50 m-nél rövidebb: árbócfény, oldalfények, farfény. Második árbócfény is használható.",
			"50 m-től: két árbócfény, a hátsó magasabban.",
		],
		source: "original",
	},
	{
		slug: "svjetla-jedrilica-i-vesla",
		area: "svjetla-znakovi",
		order: 3,
		title: "Vitorlások és evezős csónakok",
		summary:
			"A vitorlások fényei, a háromszínű lámpa és a motorral haladó vitorlás.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A csak vitorlával haladó vitorlás **nem mutat fehér árbócfényt**. A fényeit a táblázatban találod.\n\nAz árbóc csúcsán lévő **háromszínű lámpa** egyesíti az oldalfényeket és a farfényt, így jobban látszik a hullámok fölött. A háromszínű lámpa használatakor kapcsold le a többi oldalfényt és a farfényt.",
			},
			{
				type: "table",
				level: "common",
				caption: "Vitorlások és evezős csónakok",
				columns: ["Vízi jármű", "Fények"],
				rows: [
					["Bármilyen hosszú vitorlás", "oldalfények és farfény"],
					[
						"20 m-nél rövidebb vitorlás",
						"oldalfények és farfény vagy háromszínű lámpa az árbóc csúcsán",
					],
					[
						"Vitorlás, választható kiegészítés",
						"körben látható piros fény a zöld fölött az árbóc csúcsán (háromszínű lámpával együtt tilos)",
					],
					[
						"7 m-nél rövidebb vitorlás",
						"oldalfények és farfény, ha lehetséges, máskülönben készenlétben tartott fehér lámpa",
					],
					[
						"Evezős csónak",
						"a vitorlás fényei vagy készenlétben tartott fehér lámpa",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Hasonlítsd össze a vitorlával és a motorral haladó vitorlást.",
				props: {
					focus: "sailing",
					vessel: "sailing-under-20m",
				},
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Ha a vitorlást a motor hajtja, **gépi meghajtású járműnek** számít. Felkapcsolja az árbócfényt, nappal pedig lefelé mutató fekete kúpot visel. Elveszti a vitorlások elsőbbségét a gépi meghajtású vízi járművekkel szemben.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Vitorlával haladva a fehér árbócfény ki van kapcsolva.",
					"Háromszínű lámpa csak 20 m-nél rövidebb vitorláson használható, a külön oldalfények és a farfény nélkül.",
					"A motorral haladó vitorlás gépi meghajtású vízi jármű.",
					"Evezős csónak: a vitorlás fényei vagy készenlétben tartott fehér lámpa.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-021",
			},
		],
		cheatSheet: [
			"Vitorlával haladva oldalfények és farfény látszik, árbócfény nem.",
			"20 m alatt háromszínű lámpát használhatsz az árbóc csúcsán.",
			"Motorral haladva a gépi meghajtású jármű fényei és lefelé mutató kúp szükséges.",
			"Evezős járművek és kis vitorlások: a vitorlás fényei vagy készenlétben tartott fehér lámpa.",
		],
		source: "original",
	},
	{
		slug: "svjetla-posebnih-plovila",
		area: "svjetla-znakovi",
		order: 4,
		title: "Halászhajók, vontatók, horgonyzók és különleges járművek",
		summary:
			"Egymás fölött látható körfények, amelyek jelzik, hogy a jármű mit csinál.",
		level: "common",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A munkát végző vagy bajba került járművek **egymás fölött elhelyezett körfényeket** mutatnak. Fentről lefelé olvasd őket.\n\nHa a jármű a vízhez képest halad, a szokásos fényeit is felkapcsolja (az oldalfényeket és farfényt, egyes járművek az árbócfényt is).\n\nA 12 m-nél rövidebb, zátonyra futott hajónak nem kell mutatnia a két kiegészítő piros körfényt vagy a három gömböt (NN 52/2025, 33. cikk).",
			},
			{
				type: "table",
				level: "common",
				caption: "Körfények fentről lefelé",
				columns: ["Vízi jármű", "Fények"],
				rows: [
					[
						"Horgonyon áll",
						"egy fehér körfény a legjobban látható helyen; 50 m-től kettő, az elülső magasabban",
					],
					["Manőverezésre képtelen", "piros, piros"],
					["Zátonyra futott, 12 m-től", "horgonyfények és piros, piros"],
					["Manőverezésében korlátozott", "piros, fehér, piros"],
					["Merülése miatt korlátozott", "piros, piros, piros"],
					["Vonóhálós halászhajó", "zöld, fehér"],
					["Egyéb halászat", "piros, fehér"],
					["Szolgálatban lévő révkalauzhajó", "fehér, piros"],
					[
						"Aknamentesítést végez",
						"három zöld (egy az árbóc csúcsán és kettő oldalt)",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Válaszd ki a jármű állapotát, és nézd meg az éjszakai fényeit.",
				props: {
					focus: "special",
					vessel: "trawler",
				},
			},
			{
				type: "remember",
				level: "common",
				title: "Így jegyezd meg a színeket",
				items: [
					"Fehér felül, piros alul: révkalauz.",
					"Piros felül, fehér alul: halászhajó.",
					"Zöld felül, fehér alul: vonóhálós halászhajó.",
					"Két piros: nem tud kitérni. Három piros: nagy a merülése.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"A **vontató** két árbócfényt visel egymás fölött, vagy hármat, ha a vontatmány 200 m-nél hosszabb. Emellett oldalfényeket, farfényt és sárga vontatófényt mutat (lásd a Fények típusai és szektorai leckét). A vontatott tárgy oldalfényeket és farfényt visel.\n\nA legalább 100 m hosszú horgonyzó hajón a fedélzeti munkafényeket is fel kell kapcsolni.",
			},
			{
				type: "visual",
				level: "common",
				visual: "ship-lights-viewer",
				caption:
					"Vontató éjjel: változtasd meg a vontatmány hosszát, és nézd meg, hány árbócfényt látsz.",
				props: {
					vessel: "towing",
					tow: "long",
					view: "bow",
					focus: "special",
				},
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-026",
			},
			{
				type: "source-note",
				level: "common",
				markdown: "Az aknamentesítő hajótól maradj legalább **1000 m**-re.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A 12 m-nél rövidebb járműveknek nem kötelező mutatniuk a manőverezésre képtelen vagy a manőverezésében korlátozott jármű fényeit. Búvármunkánál a búvárokkal dolgozó járműnek jeleznie kell, hogy meg kell kerülni.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-030",
			},
		],
		cheatSheet: [
			"Horgonyzás: körben látható fehér fény, 50 m-től kettő.",
			"Két piros: manőverezésre képtelen. Legalább 12 m hosszú hajón a horgonyfények mellett két piros körfény jelzi, hogy zátonyra futott.",
			"Piros, fehér, piros: manőverezésében korlátozott. Három piros: merülése miatt korlátozott.",
			"Zöld-fehér: vonóhálós halászhajó. Piros-fehér: halászhajó. Fehér-piros: révkalauzhajó.",
			"Vontató: két árbócfény (200 m fölött három) és sárga jelzőfény a farfény fölött.",
		],
		source: "original",
	},
	{
		slug: "dnevni-znakovi",
		area: "svjetla-znakovi",
		order: 5,
		title: "Nappali jelek",
		summary:
			"Fekete alakzatok, amelyek nappal a különleges fények szerepét töltik be.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Nappal nehezen látszanak a fények, ezért a vízi járművek **fekete alakzatokat** mutatnak: gömböt, kúpot, hengert és kettős kúpot. A legjobban látható helyre függesztik fel, általában az árbócra.\n\nA legtöbb nappali jel megfelel egy éjszakai fénynek. A piros fény helyén nappal gyakran gömb lóg.\n\nA 12 m-nél rövidebb, zátonyra futott hajónak nem kell mutatnia a két kiegészítő piros körfényt vagy a három gömböt (NN 52/2025, 33. cikk).",
			},
			{
				type: "visual",
				level: "common",
				visual: "day-shapes",
				caption:
					"Helyezd el a jeleket az árbócon a jármű megadott állapota szerint.",
				props: {
					mode: "builder",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Nappali jelek",
				columns: ["A vízi jármű állapota", "Jel"],
				rows: [
					["Horgonyon áll", "egy gömb az orr közelében"],
					["Manőverezésre képtelen", "két gömb egymás fölött"],
					["Zátonyra futott, 12 m-től", "három gömb egymás fölött"],
					[
						"Manőverezésében korlátozott",
						"gömb, talpukkal összeillesztett kettős kúp, gömb",
					],
					["Merülése miatt korlátozott", "henger"],
					["Halászat", "két csúcsával összeillesztett kúp"],
					["Motorral haladó vitorlás", "csúcsával lefelé mutató kúp"],
					[
						"Vontatás 200 m-nél hosszabb vontatmánnyal",
						"talpukkal összeillesztett kettős kúp a vontatón és a vontatmányon",
					],
					[
						"Aknamentesítést végez",
						"három gömb (egy az árbóc csúcsán és kettő oldalt)",
					],
					["Révkalauzhajó", "H lobogó (fehér-piros) a jelzőkódexből"],
				],
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					'A révkalauzhajó H lobogóját a horvát tengeri révkalauzolási szabályzat (NN 52/25, 17. cikk, 1. bekezdés) írja elő nappal. A H lobogó a nemzetközi jelzőkódexben azt jelenti: "Révkalauz van a fedélzetemen".',
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Számold meg a gömböket: egy horgonyzást, kettő manőverezésre képtelen járművet, három zátonyra futott járművet jelez.",
					"Lefelé mutató kúp: motorral haladó vitorlás.",
					"Homokóra (csúcsukkal összeillesztett kúpok): halászhajó.",
					"Henger: merülése miatt korlátozott.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-035",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-037",
			},
		],
		cheatSheet: [
			"Minden nappali jel fekete.",
			"Egy gömb: horgonyon áll. Két gömb: manőverezésre képtelen. Három gömb: zátonyra futott.",
			"Lefelé mutató kúp: motorral haladó vitorlás.",
			"Csúcsukkal összeillesztett kúpok: halászat. Henger: nagy merülés.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-manevru",
		area: "svjetla-znakovi",
		order: 6,
		title: "Hangjelzések, ha a vízi járművek látják egymást",
		summary:
			"Rövid és hosszú jelzések irányváltáskor, hátramenetben, előzéskor és kanyar előtt.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ha a járművek látják egymást, kürttel jelzik, mit tesznek. A **rövid** jelzés kb. 1 másodpercig, a **hosszú** 4-6 másodpercig tart.",
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Hallgasd meg a jelzéseket, és találd ki, melyik mit jelent.",
				props: {
					set: "manoeuvre",
				},
			},
			{
				type: "table",
				level: "common",
				caption: "Manőverjelzések",
				columns: ["Jelzés", "Jelentés"],
				rows: [
					["1 rövid", "jobbra változtatom az útirányomat"],
					["2 rövid", "balra változtatom az útirányomat"],
					["3 rövid", "hátramenetben járatom a hajtást"],
					["legalább 5 rövid", "nem értem a szándékodat, vigyázz"],
					[
						"1 hosszú",
						"kanyar vagy földnyelv mögül jövök. A válasz szintén 1 hosszú",
					],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Szűk csatornában egyeztetni kell az előzést. A hátul haladó jármű kérdez, az elöl haladó válaszol.\n\n- 2 hosszú és 1 rövid: a jobb oldaladon szeretnék elhaladni.\n- 2 hosszú és 2 rövid: a bal oldaladon szeretnék elhaladni.\n- Hosszú, rövid, hosszú, rövid: beleegyezem.\n\nBeleegyezés nélkül ne előzz. A kürtjelzés mellett VHF-en is egyeztethetsz.",
			},
			{
				type: "visual",
				level: "common",
				visual: "manoeuvre-signals",
				caption:
					"Válaszd ki, mit kérdez a hátul haladó jármű, és mit válaszol az elöl haladó.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Rövid jelzések: egy jobbra, kettő balra, három hátramenet.",
					"Öt rövid jelzés kétséget és figyelmeztetést jelez.",
					"Egy hosszú jelzés kanyar vagy földnyelv előtt.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-041",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-042",
			},
		],
		cheatSheet: [
			"A rövid jel kb. 1 s, a hosszú 4-6 s.",
			"1 rövid: jobbra, 2 rövid: balra, 3 rövid: hátramenet.",
			"5 rövid: nem értem a szándékodat, vigyázz.",
			"Előzés csatornában: 2 hosszú és 1 vagy 2 rövid. Beleegyezés: hosszú, rövid, hosszú, rövid.",
		],
		source: "original",
	},
	{
		slug: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		order: 7,
		title: "Ködjelzések",
		summary:
			"Hogyan jelzel, ha semmit sem látsz, és hogyan ismered fel a többi vízi járművet?",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Ködben a vízi járművek nem látják egymást, ezért hangjelzést adnak. A jelzést **legfeljebb 2 perces időközönként** meg kell ismételni. A horgonyzó és a zátonyra futott járművek legalább **percenként egyszer** harangoznak.",
			},
			{
				type: "table",
				level: "common",
				caption: "Jelzések korlátozott látási viszonyoknál",
				columns: ["Vízi jármű", "Jelzés"],
				rows: [
					["Gépi meghajtású, a vízhez képest halad", "1 hosszú"],
					["Gépi meghajtású, menetben van, de áll", "2 hosszú"],
					[
						"Vitorlás, halászhajó, vontató, manőverezésre képtelen, manőverezésében vagy merülése miatt korlátozott jármű",
						"1 hosszú és 2 rövid",
					],
					[
						"Horgonyon áll",
						"gyors harangozás kb. 5 s-ig, 100 m-től gong is a faron",
					],
					["Zátonyra futott", "3 harangütés, harangozás, 3 harangütés"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "sound-signal-player",
				caption: "Ködjelzések: ki jelez?",
				props: {
					set: "fog",
				},
			},
			{
				type: "source-note",
				level: "common",
				markdown:
					"A hosszú ködjelzés **4-6 másodpercig** tart, ugyanúgy, mint manőverezéskor.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Egy hosszú: gépi meghajtású jármű, amely halad.",
					"Két hosszú: gépi meghajtású jármű, amely áll.",
					"Egy hosszú és két rövid: nehezen kitérő vízi jármű.",
					"Harangozás: horgonyon áll. Három ütés előtte és utána: zátonyra futott.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-047",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A legalább 12 m hosszú járműnek síp (kürt), 20 m-től harang, 100 m-től gong is kell. A 12 m-nél rövidebb jármű az előírt jelzések helyett más hatásos hangjelzést adhat, de legalább 2 percenként.\n\nA személyzettel vontatott tárgy a vontató jelzése után rögtön 1 hosszút és 3 rövidet ad. A révkalauzhajó a saját jelzésén felül 4 rövid felismerési jelzést is adhat.",
			},
			{
				type: "check",
				level: "common",
				questionId: "svjetla-znakovi-050",
			},
		],
		cheatSheet: [
			"Hangjelzés legfeljebb 2 perces időközönként, horgonyzáskor legalább percenként.",
			"1 hosszú, ha halad, 2 hosszú, ha áll.",
			"1 hosszú és 2 rövid: vitorlás, halászhajó, vontató és korlátozott járművek.",
			"5 s harangozás: horgonyon áll. Három ütés előtte és utána: zátonyra futott.",
		],
		source: "original",
	},
];

export default translation;
