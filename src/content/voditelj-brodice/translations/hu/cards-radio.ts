import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-108",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan használod a VHF-rádiót?",
		reworded: true,
		answer:
			"Kapcsold be a készüléket a Volume gombbal. Bekapcsolás után a 16-os csatornára áll. A zajzárat (Squelch) csak addig állítsd, amíg a háttérzaj megszűnik. Ha teljesen feltekered, a gyenge és távoli hívásokat is elnyomja.\nBeszéd közben tartsd lenyomva a mikrofon PTT gombját. Amikor elengeded, a készülék vételre vált. Hívás előtt hallgasd meg, szabad-e a csatorna. Beszélj lassan, érthetően és röviden.\nKözeli állomásokkal 1 W teljesítménnyel beszélj. Vészhelyzeti, sürgősségi és biztonsági forgalmazáshoz használd a teljes teljesítményt (25 W). Menet közben tartsd bekapcsolva a VHF-rádiót, és figyeld a 16-os csatornát (156,8 MHz). Kikötőben a rádiót csak kikötői műveletekhez, manőverezéshez, illetve vészhelyzeti, sürgősségi és biztonsági forgalmazáshoz használhatod.",
		ref: "Rádió 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-109",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan adsz le MAYDAY-hívást?",
		reworded: true,
		answer:
			"MAYDAY-hívást csak akkor adj le, ha emberek vagy a vízi jármű közvetlen, súlyos veszélyben vannak. Ilyen például, ha valaki a vízbe esik, és nem tudod azonnal kimenteni. Használd a 16-os csatornát 25 W teljesítménnyel. A hívásról a hajóvezető dönt.\nA sorrend: 1. MAYDAY háromszor. 2. Itt, a kishajó neve háromszor, majd a hívójel. 3. MAYDAY, a név és a hívójel egyszer. 4. A helyzeted. 5. A veszély jellege. 6. Milyen segítségre van szükséged. 7. A fedélzeten lévők száma és más fontos adatok. 8. Vétel (OVER).\nTelefonon is jelezheted: MRCC Rijeka a 195-ös számon vagy a 112-n. Ha van DSC a rádión, először nyomd meg a piros DISTRESS gombot, majd azonnal add le szóban a MAYDAY-hívást a 16-os csatornán.\nMAYDAY RELAY jelzést akkor adj, ha egy másik hajó vészhelyzetét észleled, és a bajban lévő hajó maga nem tud rádiózni. Ha olyan MAYDAY-hívást hallasz, amelyet nagyjából 5 percig senki nem igazol vissza, továbbítsd MAYDAY RELAY üzenettel. A mentés alatt az azt irányító állomás a SEELONCE MAYDAY jelzéssel rendeli el a rádiócsendet, és a SEELONCE FEENEE jelzéssel oldja fel.",
		correction:
			"Ember a vízben: ha szem elől téveszted vagy nem tudod kimenteni, adj le azonnal MAYDAY-hívást a 16-os csatornán, vagy hívd a 195-öt (MRCC Rijeka).",
		ref: "Rádió 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-110",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan adsz le PAN PAN-hívást?",
		reworded: true,
		answer:
			"A PAN PAN sürgősségi hívás. Súlyos gondot jelez közvetlen életveszély nélkül, például motorhibát, a hajócsavar vagy a kormány elvesztését, kisebb tüzet, súlyos sérülést vagy betegséget.\nA 16-os csatornán add le, a MAYDAY-hez hasonló sorrendben: PAN PAN háromszor, minden állomásnak háromszor, itt és a kishajó neve háromszor, majd a hívójel, a pozíció, a probléma és a kért segítség. Ha valaki válaszol, váltsatok munkacsatornára.\nHa orvosi tanácsra van szükséged, mondd be a MEDICO szót is, és írd le az illető állapotát.",
		ref: "Rádió 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-111",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan adsz le SECURITE-hívást?",
		reworded: true,
		answer:
			"A SECURITE a hajózás veszélyeire, például sodródó fatörzsre vagy kialudt jelzőfényre figyelmeztet.\nAz előzetes bejelentést a 16-os csatornán add le: SECURITE háromszor, minden állomásnak háromszor, itt és a kishajó neve háromszor, majd mondd meg, melyik munkacsatornán adod le a tájékoztatást.\nA tájékoztatást azon a munkacsatornán add le. Mondd el, mit észleltél, hol (pozíció) és mikor, majd zárd a Vége szóval.",
		ref: "Rádió 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-112",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan hívsz egy másik hajót rutinforgalmazásban?",
		reworded: true,
		answer:
			"Először hallgasd meg, szabad-e a csatorna. A hívott állomás nevét legfeljebb háromszor mondd be, majd mondd, hogy itt, add meg a saját nevedet, és zárd a Vétel szóval.\nA 16-os csatornán a hívás legfeljebb egy percig tarthat. A beszélgetést az egyeztetett munkacsatornán folytassátok. A hosszabb hívás hajózási szabálysértés. Pénzbírságot kaphatsz, és a képesítést igazoló okmányodat is bevonhatják. A marinát a 17-es csatornán hívd.\nA Vétel (OVER) átadja a szót a másik félnek. A Vége (OUT) lezárja a beszélgetést. Közeli állomásokhoz használj kis teljesítményt (1 W).\nPélda: Luna, Luna, Luna, itt Galeb, Galeb. Vétel. Luna válasza: Galeb, itt Luna. Válts a 72-es csatornára. Vétel.",
		ref: "Rádió 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-113",
		area: "vhf-radio",
		level: "B",
		prompt: "Hogyan betűzöl ki betűket és számokat a rádióban?",
		reworded: true,
		answer:
			"Rossz vételnél vagy nehezen érthető szavaknál, például a kishajó vagy egy sziget nevénél, illetve a hívójelnél, a nemzetközi táblázat szerint mondd be a betűket és a számokat.\nBetűk: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.\nSzámjegyek: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine. A kérdések néha csak az első részt adják meg, például nada, una, biso. Példa: a 9A2817 betűzve Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.",
		ref: "Rádió 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-114",
		area: "vhf-radio",
		level: "B",
		prompt: "Mi a GMDSS, és milyen tengeri körzetei vannak?",
		reworded: true,
		answer:
			"A GMDSS a globális tengeri vészjelző és biztonsági rendszer, amely 1999. 02. 01. óta működik teljes körűen. Összeköti a műholdas és a földi hírközlést.\nKörzetek: az A1 egy folyamatos DSC-riasztást fogadó part menti VHF-állomás hatósugara. Az A2 egy part menti MF-állomás hatósugara. Az A3 az A1-en és A2-n kívüli terület, ahol elérhető a hajón használt, elismert műholdas szolgáltatás. Az Inmarsat például nagyjából az északi szélesség 70°-ától a déli szélesség 70°-áig érhető el. Az A4 az A1-en, A2-n és A3-on kívüli terület (az északi és déli 70° feletti sarkvidéki területek). Ha a hajó olyan elismert műholdas szolgáltatást használ, amely lefedi a sarkvidéket (például Iridium), ott is az A3 körzetben van. A horvát tengervizek az A1 körzetbe tartoznak.\nA 70-es csatornán működő DSC mellett az EPIRB és a SART is a rendszer része.",
		ref: "Rádió 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-115",
		area: "vhf-radio",
		level: "B",
		prompt: "Mi az EPIRB?",
		reworded: true,
		answer:
			"Az EPIRB úszó vészjeladó bója, amely műholdon keresztül, 406 MHz-en továbbítja a vészjelzést és a pozíciót. A GMDSS része.",
		ref: "Rádió 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-116",
		area: "vhf-radio",
		level: "B",
		prompt: "Mi a SART?",
		reworded: true,
		answer:
			"A SART radarválaszadó. A mentők radarján pontsor látható, amely hozzád vezeti őket. A GMDSS része.",
		ref: "Rádió 9",
		source: "qa-doc-question",
	},
];

export default translation;
