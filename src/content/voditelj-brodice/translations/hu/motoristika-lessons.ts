import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "vrste-motora-i-taktovi",
		area: "motoristika",
		order: 1,
		title: "Motortípusok és ütemek",
		summary:
			"Benzin- és dízelmotor, két- és négyütemű motor, beépített motor és külmotor. Miben különböznek, és hogyan működnek?",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A csónakmotorokat többféleképpen csoportosíthatod:\n\n- Elhelyezés szerint: **beépített motor** (a hajótestben) és **külmotor** (a tatra szerelve).\n- Üzemanyag szerint: **benzinmotor** (Otto-motor) és **dízelmotor**.\n- Működés szerint: **kétütemű** és **négyütemű**.\n- Hengerszám szerint: egyhengeres és többhengeres.\n\nElektromos motorral is egyre gyakrabban találkozhatsz. A vizsgán a belső égésű motorokról kérdeznek.",
			},
			{
				type: "table",
				level: "B",
				caption: "Benzinmotor és dízelmotor",
				columns: ["", "Benzinmotor (Otto)", "Dízelmotor"],
				rows: [
					[
						"Üzemanyag",
						"Benzin (kétüteműnél benzin és olaj keveréke)",
						"Dízelüzemanyag (gázolaj)",
					],
					[
						"Hogyan jön létre a keverék?",
						"A levegőt és az üzemanyagot a karburátor vagy a befecskendező rendszer keveri össze",
						"A motor csak levegőt szív be, az üzemanyagot később fecskendezi be",
					],
					[
						"Gyújtás",
						"A gyújtógyertya szikrája a felső holtpont közelében",
						"Öngyulladás az erősen felhevült, összesűrített levegőben",
					],
					[
						"Fő alkatrészek",
						"Gyújtógyertya, karburátor vagy befecskendezők",
						"Nagynyomású szivattyú és befecskendező, gyújtógyertya nélkül",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A dízelmotorban a dugattyú annyira összesűríti a tiszta levegőt, hogy az több száz fokra (körülbelül 700 °C-ra) felhevül. A szivattyú a befecskendezőn át finom permetként juttatja be az üzemanyagot, amely magától meggyullad. Ezért a dízelmotornak nincs szüksége gyújtógyertyára.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption:
					"Indítsd el az animációt, és figyeld a szelepeket és a dugattyút a négy ütem alatt.",
				props: {
					mode: "four-stroke",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **négyütemű motor** négy üteme:\n\n1. **Szívás**: a dugattyú lefelé halad, a szívószelep nyitva van, és beáramlik a keverék (dízelmotornál a levegő).\n2. **Sűrítés**: mindkét szelep zárva van, a dugattyú felfelé mozog és sűrít.\n3. **Tágulás (munkaütem)**: a keverék elég, a gázok lenyomják a dugattyút. Csak ez az ütem ad le munkát.\n4. **Kipufogás**: a kipufogószelep kinyílik, a dugattyú felfelé halad, és kinyomja a gázokat.\n\nEgy teljes ciklus során a főtengely két fordulatot tesz.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Válts a kétütemű motorra, és hasonlítsd össze a működésüket.",
				props: {
					mode: "two-stroke",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **kétütemű motor** két ütem, vagyis egy fordulat alatt végzi el a ciklust:\n\n1. **Töltetcsere és sűrítés**: friss keverék áramlik be, a kipufogógáz távozik, és a dugattyú sűrít.\n2. **Égés és tágulás**: a munkaütem.\n\nSzelepek helyett a henger falában lévő **csatornákon** áramlik be és ki a keverék. A csatornákat a dugattyú nyitja és zárja.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Négy ütem: szívás, sűrítés, munkaütem, kipufogás.",
					"Kétütemű motor: töltetcsere és sűrítés, majd égés és tágulás. Szelepek helyett csatornák vannak.",
					"A benzinmotornál gyújtógyertya gyújt. A dízelüzemanyag a forró, összesűrített levegőben magától gyullad meg.",
					"Csak a tágulás, vagyis a munkaütem ad le munkát.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-001",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-004",
			},
		],
		cheatSheet: [
			"Négyütemű: szívás, sűrítés, munkaütem, kipufogás (a tengely két fordulata).",
			"Kétütemű: két ütem, egy fordulat, szelepek helyett csatornák.",
			"Otto-motor: gyújtógyertya és szikra. Dízelmotor: befecskendező és öngyulladás.",
			"Dízelmotorban nincs karburátor és gyújtógyertya.",
		],
		source: "original",
	},
	{
		slug: "podmazivanje-i-hladenje",
		area: "motoristika",
		order: 2,
		title: "Kenés és hűtés",
		summary:
			"Hogyan védi az olaj és a víz a motort, és miért fontos a tengervízszelep?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Az olaj csökkenti a súrlódást a mozgó alkatrészek között, és elvezeti a hő egy részét. Olaj nélkül a motor gyorsan megszorul.\n\n- **Kétütemű benzinmotor**: az olaj az üzemanyaggal együtt, **keverékként** jut be. Az arány a motortól függ. Az újabb motorokban külön olajtartály van, és a motor maga adagolja az olajat.\n- **Négyütemű motor**: az olaj a motor alján, az **olajteknőben** gyűlik. Az olajszivattyú a csatornákon át keringeti. A szintet **nívópálcával** ellenőrizd.\n\nAz olajat a gyártó által előírt üzemóra után cseréld.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Ha az olajnyomás hirtelen leesik, **azonnal állítsd le a motort**. Kenés nélkül a motor rövid idő alatt károsodik, a szivárgó olaj pedig a tengerbe juthat.",
			},
			{
				type: "table",
				level: "B",
				caption: "Hűtési módok",
				columns: ["Típus", "Hogyan működik?", "Megjegyzés"],
				rows: [
					[
						"Léghűtés",
						"A ventilátor és a motor hűtőbordái elvezetik a hőt",
						"Ellenőrizd, hogy a ventilátor szabadon jár-e",
					],
					[
						"Közvetlen vízhűtés",
						"A tengervíz átfolyik a motoron, majd távozik",
						"Olcsóbb és gyakoribb",
					],
					[
						"Közvetett vízhűtés",
						"A motorban édesvíz kering, amelyet a hőcserélőben tengervíz hűt",
						"A motor védve van a sótól",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "cooling-circuit",
				caption:
					"Válts a közvetlen és a közvetett hűtés között, és kövesd a kétféle víz útját.",
				props: {
					mode: "direct",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Vízhűtésnél a tengervíz a hajótesten lévő **tengervízszelepen** át jut be. Indítás előtt **nyisd ki**, különben a motor nem kap hűtést. Leállítás után érdemes **elzárni**, mert a tömítések meghibásodhatnak, és eláraszthatja a víz a csónakot.\n\nKülmotornál figyeld a burkolat oldalán kijövő **ellenőrző vízsugarat**. Ha nincs sugár, a hűtés nem működik.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A kétütemű benzinmotor kenését az olaj és az üzemanyag keveréke adja.",
					"A négyütemű motor olajteknővel és olajszivattyúval működik. Az olajszintet nívópálcával mérd.",
					"A tengervízszelepet indítás előtt nyisd ki, leállítás után zárd el.",
					"Ha a külmotorból nem jön ellenőrző vízsugár, nincs hűtés.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-008",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-011",
			},
		],
		cheatSheet: [
			"Kétütemű motor: olaj az üzemanyagban (keverék). Négyütemű motor: olajteknő, szivattyú és nívópálca.",
			"Hirtelen olajnyomásesésnél azonnal állítsd le a motort.",
			"Hűtés: léghűtés, közvetlen vízhűtés (tengervíz) és közvetett vízhűtés (édesvíz és hőcserélő).",
			"A tengervízszelepet indítás előtt nyisd ki, a motor leállítása után zárd el.",
		],
		source: "original",
	},
	{
		slug: "priprema-upucivanje-i-nadzor",
		area: "motoristika",
		order: 3,
		title: "A motor előkészítése, indítása és ellenőrzése",
		summary:
			"Mit ellenőrizz indítás előtt, hogyan indítsd és állítsd le a motort, és mit mutatnak a műszerek?",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "remember",
				level: "B",
				title: "Indítás előtt ellenőrizd",
				items: [
					"Van-e elegendő üzemanyag és tartalék.",
					"Nyitva van-e és ép-e a tartály és a motor közötti üzemanyag-vezeték.",
					"A nívópálcával az olajszintet, kétütemű motornál a keveréket.",
					"A hűtést: nyitva van-e a tengervízszelep, illetve szabadon jár-e a ventilátor.",
					"Az akkumulátort, ha a motort elektromos indítómotor indítja.",
					"Szabad-e a hajócsavar, nincs-e rajta kötél vagy háló.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Zárt térben lévő benzinmotort csak akkor indíts el, ha a teret **ventilátorral kiszellőztetted**. A benzingőz nehezebb a levegőnél, ezért lent gyűlik össze, és egy szikra meggyújthatja. A motort úgy kell beszerelni, hogy szellőztetés előtt ne lehessen beindítani.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bilge-ventilation",
				caption:
					"Vedd végig az indítás előtti lépéseket, és figyeld meg, merre távoznak a gőzök.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**A motor indításának módjai:**\n\n- Kis külmotor: berántózsinórral vagy elektromos indítómotorral.\n- Kis dízelmotor: kézzel, dekompresszor és lendkerék segítségével.\n- Nagyobb motorok: akkumulátorról táplált elektromos indítómotorral.\n- Nagyon nagy motorok: sűrített levegővel.\n\nIndítás előtt a váltókarnak **üres állásban** kell lennie. Külmotornál rögzítsd magadhoz a **biztonsági zsinórt** (vészleállító kapcsoló). Ha leesel, a motor leáll.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Amíg a motor el nem éri az üzemi hőmérsékletet, kíméletesen haladj, nagy fordulatszám és teljes terhelés nélkül. Leállítás előtt vedd vissza a gázt alapjáratra, járasd így rövid ideig, majd állítsd le.",
			},
			{
				type: "table",
				level: "B",
				caption: "A motor ellenőrzésére szolgáló műszerek",
				columns: ["Műszer", "Mit mutat?"],
				rows: [
					["Nyomásmérő", "Olajnyomás"],
					["Hőmérő", "A hűtőfolyadék (és az olaj) hőmérsékletét"],
					["Fordulatszámmérő", "A motor percenkénti fordulatszámát"],
					["Voltmérő", "Az akkumulátor és a töltés feszültségét"],
					["Árammérő", "A töltőáram vagy a fogyasztás erősségét"],
					["Üzemanyagszint-jelző", "A tartályban lévő üzemanyag mennyiségét"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Figyeld meg a műszerfalat és a normál értékeket.",
				props: {
					mode: "instruments",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Műszer nélkül is figyelheted a motort. **Hallgasd** a motorhang változását, **nézd** a füstöt és az ellenőrző vízsugarat, és **tapintással** ellenőrizd a kifolyó vizet, amelynek nem szabad forrónak lennie.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Motortól függően körülbelül 60 és 80 °C között normális a hőmérséklet, az olajnyomás pedig körülbelül 3 bar. A vizsgához hasznos tudni, melyik műszer mit mutat, és miért fontos a hirtelen változás.",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-013",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-016",
			},
		],
		cheatSheet: [
			"Indítás előtt ellenőrizd az üzemanyagot, az ellátását, az olajat, a hűtést, az akkumulátort és a hajócsavar szabad mozgását.",
			"Zárt térben lévő benzinmotornál először ventilátorral szellőztess.",
			"Üres állásban indíts, rögzített biztonsági zsinórral.",
			"A nyomásmérő az olajnyomást, a hőmérő a hőmérsékletet, a voltmérő a feszültséget mutatja.",
			"Az üzemi hőmérséklet eléréséig haladj kíméletesen.",
		],
		source: "original",
	},
	{
		slug: "kvarovi-i-dijagnostika",
		area: "motoristika",
		order: 4,
		title: "Hibák és hibakeresés",
		summary:
			"Milyen jelekből ismered fel a hibát, mit tehetsz a tengeren, és hogyan reagálj túlmelegedésnél vagy tűznél?",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A hibának általában vannak előjelei. Figyeld:\n\n- A feszültség, a fordulatszám vagy az **olajnyomás** esését.\n- A **hőmérséklet** emelkedését.\n- Az ellenőrző vízsugár megszűnését.\n- A motorhang változását, az erős rezgést vagy a szokatlan füstöt.",
			},
			{
				type: "table",
				level: "B",
				caption: "Jel, lehetséges ok és teendő",
				columns: ["Jel", "Lehetséges ok", "Teendő"],
				rows: [
					[
						"Nem indul a benzinmotor",
						"Elfogyott az üzemanyag, zárt az ellátás, elolajosodott a gyújtógyertya, vagy kihúzták a biztonsági zsinórt",
						"Ellenőrizd az üzemanyagot és az ellátást, tisztítsd meg vagy cseréld ki a gyújtógyertyát, és tedd vissza a zsinórt",
					],
					[
						"A dízelmotor nem indul vagy leáll",
						"Szennyezett üzemanyag- vagy légszűrő, levegős üzemanyag-ellátás vagy gyenge akkumulátor",
						"Tisztítsd meg vagy cseréld ki a szűrőket, és ellenőrizd az akkumulátort",
					],
					[
						"Nő a hőmérséklet, nincs ellenőrző vízsugár",
						"Kopott a járókerék (a szivattyú gumilapátos kereke), a beömlő eltömődött (zacskó, alga), vagy zárva van a szelep",
						"Vedd vissza a gázt alapjáratra. Ha nincs vízsugár, állítsd le a motort, és ellenőrizd a beömlőt és a járókereket",
					],
					[
						"Hirtelen leesik az olajnyomás",
						"Kevés az olaj, vagy meghibásodott a szivattyú",
						"Azonnal állítsd le a motort",
					],
					[
						"Erős rezgés",
						"Valami feltekeredett a hajócsavarra, vagy megsérült a hajócsavar",
						"Állítsd le a motort, és vizsgáld meg a hajócsavart",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Túlmelegedés:** ha a hőmérséklet a gáz visszavétele után is emelkedik, állítsd le a motort, és keresd meg az okát.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Mielőtt kézzel hozzáérsz a hajócsavarhoz vagy a motorhoz, **állítsd le a motort**, és húzd ki a kulcsot vagy a biztonsági zsinórt. A véletlenül meginduló hajócsavar súlyos sérülést okozhat.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**A motor leállt és nem indul:** először figyelj arra, hogy a szél vagy az áramlás ne sodorjon a partra vagy egy szirtre. Ha elég sekély a víz, **vess horgonyt**. Ezután keresd meg nyugodtan a hibát. Ha segítségre van szükséged, kérd VHF-rádión **PAN PAN** (sürgősségi) üzenettel. Ha valaki közvetlen életveszélyben van, adj le **MAYDAY**-hívást.",
			},
			{
				type: "remember",
				level: "B",
				title: "Tartalék alkatrészek és szerszámok",
				items: [
					"Benzinmotor: gyújtógyertyák, a hajócsavar nyírócsapja és szerszámok.",
					"Dízelmotor: befecskendezők, lég-, olaj- és üzemanyagszűrők, valamint szerszámok.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Motortéri tűz:** állítsd le a motort, zárd el az üzemanyag-ellátást, és ne nyisd fel teljesen a fedelet. A további lépéseket és az oltóeszközöket a Tűz a csónakon című leckében találod.",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-019",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-022",
			},
		],
		cheatSheet: [
			"Hibajelek: olajnyomás-, feszültség- vagy fordulatszámesés, emelkedő hőmérséklet, az ellenőrző vízsugár megszűnése.",
			"Túlmelegedésnél vegyél vissza a gázból, figyeld a hőmérsékletet, és ellenőrizd a tengervíz-beömlőt.",
			"Ha leesik az olajnyomás, azonnal állítsd le a motort.",
			"Ha a motor leállt, ne hagyd, hogy a partra sodródj. Vess horgonyt, és ha kell, küldj PAN PAN hívást.",
			"Égő üzemanyagot tilos vízzel oltani.",
		],
		source: "original",
	},
	{
		slug: "akumulator-i-instalacije",
		area: "motoristika",
		order: 5,
		title: "Akkumulátor és fedélzeti rendszerek",
		summary:
			"Az akkumulátorok típusai, soros és párhuzamos kapcsolása, karbantartása és veszélyei, valamint a csónak fedélzeti rendszerei.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Az akkumulátor csak **egyenáramot** ad. A csónakon ez indítja a motort, és erről működik a VHF-rádió, a világítás és a többi készülék. Egy cella feszültsége **2 V**. Hat cella **12 V**, tizenkét cella **24 V** feszültséget ad.",
			},
			{
				type: "table",
				level: "B",
				caption: "Akkumulátortípusok",
				columns: ["Típus", "Elektrolit", "Karbantartás"],
				rows: [
					[
						"Ólomakkumulátor (a leggyakoribb)",
						"Hígított kénsav",
						"Az elektrolitszint ellenőrzése és pótlása desztillált vízzel",
					],
					[
						"Acélakkumulátor (drágább)",
						"Hígított káliumlúg",
						"Hasonló az ólomakkumulátorhoz",
					],
					[
						"Zárt száraz- és zselés akkumulátor",
						"Megkötött elektrolit, amely nem folyik ki",
						"Csak a csatlakozásokat tartsd tisztán",
					],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Példa: két 12 V-os, 100 Ah-s akkumulátor",
				columns: ["Kapcsolás", "Mi adódik össze?", "Eredmény"],
				rows: [
					["Soros (pozitív pólus a negatívhoz)", "Feszültség", "24 V, 100 Ah"],
					[
						"Párhuzamos (pozitív a pozitívhoz, negatív a negatívhoz)",
						"Kapacitás és áram",
						"12 V, 200 Ah",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "battery-wiring",
				caption: "Válts a soros és a párhuzamos kapcsolás között.",
			},
			{
				type: "remember",
				level: "B",
				title: "Karbantartás",
				items: [
					"Az elektrolit szintje körülbelül 1 cm-rel a lemezek fölött legyen. Ha lecsökken, tölts hozzá desztillált vizet.",
					"Tartsd tisztán a csatlakozókat (sarukat), és kend be őket védőzsírral.",
					"Rögzítsd szilárdan az akkumulátort, hogy hullámzáskor ne mozduljon el.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Az ólomakkumulátor töltésekor **robbanásveszélyes gáz** (hidrogén) képződik. Tartsd jól szellőző helyen, szikrától és lángtól távol. Az elektrolit megmarhatja a bőrt, a ruhát és a hajótestet. Lekötéskor először a **negatív sarut** vedd le, bekötéskor pedig ezt tedd vissza utoljára, így a kulccsal nem okozol rövidzárlatot.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A **fedélzeti rendszerekhez** tartoznak a csónak csövei és vezetékei:\n\n- Elektromos vezetékek.\n- Üzemanyag-vezetékek.\n- Olajvezetékek (például a hidraulikus kormányzásé).\n- A motor hűtővíz-vezetékei.\n- Ivóvíz- és háztartásivíz-vezetékek.\n- A szennyvíztartályok (feketevíz-tartályok) és a fenékvíz csővezetékei.\n\nA motortér padlója csúszásmentes lemezből készüljön. Az olaj- és üzemanyagfoltokat azonnal töröld fel.",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-025",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-027",
			},
		],
		cheatSheet: [
			"Az akkumulátor egyenáramot ad. Egy cella 2 V, 6 cella 12 V.",
			"Soros kapcsolásnál a feszültség adódik össze, párhuzamosnál a kapacitás (és az áram).",
			"Az elektrolit szintje körülbelül 1 cm-rel legyen a lemezek fölött. A szintet desztillált vízzel pótold.",
			"Töltéskor robbanásveszélyes gáz keletkezik. Szellőztess, és kerüld a szikrákat.",
		],
		source: "original",
	},
	{
		slug: "tocenje-goriva",
		area: "motoristika",
		order: 6,
		title: "Biztonságos tankolás",
		summary:
			"Mit milyen sorrendben tegyél a hajók üzemanyagtöltő állomásán, és hogyan kezeld a kiömlött üzemanyagot?",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A tankolás a csónak használatának egyik legveszélyesebb művelete. Az üzemanyaggőz, a statikus elektromosság és egyetlen szikra tüzet vagy robbanást okozhat. Kövesd a lépések sorrendjét.",
			},
			{
				type: "example",
				level: "B",
				title: "A tankolás lépései",
				markdown:
					"1. Állj be, és **kösd ki szilárdan** a csónakot.\n2. **Állítsd le a motort**, és kapcsold ki az összes szikraképző készüléket.\n3. **Szálljanak ki az utasok**. A csónakon csak a legénység maradjon.\n4. **Tilos a dohányzás** és a nyílt láng használata.\n5. Készítsd elő a **tűzoltó készüléket**.\n6. **Zárd be a fedélzeti nyílásokat**, hogy a gőzök ne jussanak be.\n7. Vezesd el a **statikus elektromosságot** földelőcsipesszel, vagy tartsd a töltőpisztolyt végig a betöltőnyílás pereméhez érintve.\n8. Tankolj. A csónakvezető végig maradjon **a töltőnyílásnál**.\n9. Tankolás után ventilátorral **szellőztesd ki** a motor és a tartály terét.\n10. Csak ezután **indítsd el a motort**, majd **szálljanak be az utasok**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fuelling-order",
				caption:
					"Rakd sorrendbe a tankolás lépéseit. Figyeld meg, mikor kell leállítani és újraindítani a motort, illetve mikor kell az utasoknak ki- és beszállniuk.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A kiömlött üzemanyagot **soha ne öblítsd vízzel** a tengerbe. Száraz ronggyal vagy nedvszívó anyaggal (például fűrészporral) itasd fel, majd add le a megjelölt helyen.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Mindig **elegendő üzemanyaggal és tartalékkal** fuss ki, jóváhagyott típusú tartályban. Sok hajós az egyharmados szabályt követi: egyharmad az odaútra, egyharmad a visszaútra, egyharmad tartalékba.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Az utasok tankolás előtt kiszállnak. Szellőztetés és motorindítás után szállnak vissza.",
					"A motor áll, tilos a dohányzás, a tűzoltó készülék elő van készítve, a nyílások zárva vannak.",
					"A vezető a tankolás alatt végig a töltőnyílásnál marad.",
					"A kiömlött üzemanyagot fel kell itatni. Tilos leöblíteni.",
				],
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-029",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-031",
			},
		],
		cheatSheet: [
			"Köss ki, állítsd le a motort, szálljanak ki az utasok. Tilos a dohányzás. Készítsd elő a tűzoltó készüléket, és zárd be a nyílásokat.",
			"A statikus elektromosságot tankolás előtt és közben is vezesd el.",
			"Tankolás után szellőztess, indítsd el a motort, majd szálljanak be az utasok.",
			"Kiömlött üzemanyaghoz használj száraz rongyot vagy nedvszívó anyagot. Vizet soha.",
		],
		source: "original",
	},
	{
		slug: "zastita-mora",
		area: "motoristika",
		order: 7,
		title: "A tenger védelme a szennyezéstől",
		summary:
			"Mi kerülhet a tengerbe, hová tedd az olajat, a szemetet és a szennyvizet, és mit tegyél szivárgáskor?",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					'A hajókról származó szennyezésre vonatkozó szabályokat a **MARPOL** nemzetközi egyezmény és a horvát előírások tartalmazzák. Az alapszabály szerint **olaj, üzemanyag és szemét nem kerülhet a tengerbe**. Az "olaj" itt a kőolaj és minden származékának gyűjtőneve, beleértve az üzemanyagot is.',
			},
			{
				type: "table",
				level: "B",
				caption: "Hová kerüljön a hulladék?",
				columns: ["Hulladék", "Mi a teendő vele?"],
				rows: [
					[
						"Fáradt olaj és szűrők",
						"Gyűjtsd a fáradtolaj-tároló edénybe, és add le a parton",
					],
					[
						"Olajos fenékvíz",
						"Ne szivattyúzd a tengerbe. Itasd fel az olajat nedvszívó anyaggal, és add le a kikötőben",
					],
					[
						"Szennyvíz (feketevíz)",
						"Tartályban kell gyűjteni, majd a kikötő vagy jachtkikötő ürítőállomásán kell leadni",
					],
					[
						"Szemét, műanyag, üveg",
						"Gyűjtsd zsákba vagy vödörbe, és helyezd el a parton",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A csónakon kell lennie fáradtolaj-tároló edénynek.",
					"Úgy tárold az olajkészletet, hogy sérült csomagolás esetén se szivároghasson a tengerbe.",
					"A műanyag és az üveg több száz év alatt bomlik le a tengerben.",
					"Minden észlelt szennyezést jelents a kikötőkapitányságnak.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Olajkiömlés a csónakodból:** szüntesd meg a szivárgást, határold körül a foltot (például kötéllel vagy úszó gáttal), és itass fel belőle annyit, amennyit tudsz. Azonnal értesítsd a legközelebbi **kikötőkapitányságot** vagy kirendeltségét, vagy hívd a **195-öt**. Szabálysértési eljárás indul, és a bírság magas lehet.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"A nagy hajók **ballaszttartályai** az egyik kikötőben tengervizet vesznek fel, egy másikban pedig kiengedik. A vízzel együtt idegen fajok is utazhatnak, ezért ballasztvizet csak az előírások szerint szabad cserélni és kiengedni. A csónakodon azt jegyezd meg, hogy a **szennyvíztartályok** külön szeleppel rendelkeznek, amelyet a tengeren nem nyithatsz ki.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"A csónakokra vonatkozó szabályzat (Pravilnik o brodicama, NN 13/20, 4.1.15, 4.1.16 és 4.1.18) a parttól való távolságtól függetlenül tiltja, hogy olajat, háztartási szennyvizet vagy szemetet engedj a tengerbe. A MARPOL V. melléklete szerint a különleges területnek minősülő Földközi-tengeren csak aprított élelmiszer-hulladék engedhető ki, legalább 12 NM távolságra a parttól.",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-033",
			},
			{
				type: "check",
				level: "B",
				questionId: "motoristika-035",
			},
		],
		cheatSheet: [
			"Olaj, üzemanyag és szemét nem kerülhet a tengerbe (MARPOL).",
			"A fáradtolaj-tároló edény kötelező.",
			"Gyűjtsd a szennyvizet tartályba, és ürítsd a kikötőben.",
			"Olajkiömlés esetén szüntesd meg a szivárgást, határold körül és itasd fel a foltot, majd jelentsd a kapitányságnak vagy a 195-ös számon.",
		],
		source: "original",
	},
];

export default translation;
