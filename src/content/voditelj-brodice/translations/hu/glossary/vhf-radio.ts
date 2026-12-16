import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "radiotelefonija",
		area: "vhf-radio",
		term: "rádiótelefonálás",
		aka: ["rádiókapcsolat", "beszédkapcsolat rádión"],
		definition:
			"Rádión folytatott beszédkapcsolat. Horvátországban a B kategóriás vizsgán külön vizsgatárgy, mert VHF-rádiót B és C kategóriás képesítéssel kezelhetsz, A kategóriással nem.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-postaja",
		area: "vhf-radio",
		term: "VHF-rádióállomás",
		aka: ["VHF-készülék", "hajórádió", "URH-készülék", "VHF"],
		definition:
			"Beszédkapcsolatra szolgáló hajórádió. Adóvevőből, mikrofonból, antennából és áramforrásból áll. Az áramforrás általában 12 V-os akkumulátor.",
		lesson: "vhf-uredaj",
	},
	{
		id: "obalna-radijska-postaja",
		area: "vhf-radio",
		term: "parti rádióállomás",
		aka: ["ORP", "Split radio", "Rijeka radio", "Dubrovnik radio"],
		definition:
			"Szárazföldi rádióállomás, amely folyamatosan figyeli a 16-os csatornát. Horvátországban a Plovput három ilyen állomást üzemeltet: Split radio, Rijeka radio és Dubrovnik radio.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "vhf-antena",
		area: "vhf-radio",
		term: "VHF-antenna",
		aka: ["antenna"],
		definition:
			"A botantenna minden irányban ad és vesz. Szereld a lehető legmagasabbra, és gondoskodj a rádióállomás földeléséről, különösen műanyag csónakon.",
		lesson: "vhf-uredaj",
	},
	{
		id: "domet-vhf-postaje",
		area: "vhf-radio",
		term: "a VHF-rádió hatótávolsága",
		aka: ["a rádió hatótávolsága"],
		definition:
			"Az a távolság, ameddig elér a VHF-rádió jele. Elsősorban az antenna magasságától függ. Csónak esetén jellemzően 20 és 30 NM közötti értéket adnak meg.",
		lesson: "vhf-uredaj",
	},
	{
		id: "tipka-za-govor",
		area: "vhf-radio",
		term: "adásgomb",
		aka: ["PTT", "mikrofongomb"],
		definition:
			"A mikrofonon lévő gomb. Tartsd lenyomva, amíg beszélsz. Ekkor világít a Tx jelző. Amikor felengeded, a vétel visszakapcsol.",
		lesson: "vhf-uredaj",
	},
	{
		id: "squelch",
		area: "vhf-radio",
		term: "zajzár",
		definition:
			"A háttérzajt kiszűrő szabályozógomb. Csak addig tekerd, amíg megszűnik a zaj. A legmagasabb állásban a gyenge, távoli hívásokat is elnyomja, ezek pedig akár vészhívások is lehetnek.",
		lesson: "vhf-uredaj",
	},
	{
		id: "dual-watch",
		area: "vhf-radio",
		term: "dual watch",
		definition:
			"Funkció, amellyel egyszerre figyelheted a 16-os csatornát és még egy csatornát. Így hajózás közben a munkacsatorna hallgatása mellett a 16-oson érkező hívásokat is észreveszed.",
		lesson: "vhf-uredaj",
	},
	{
		id: "snaga-odasiljanja",
		area: "vhf-radio",
		term: "adóteljesítmény",
		aka: ["1/25 W", "az állomás teljesítménye", "L/H"],
		definition:
			"A hajórádió megengedett legnagyobb adóteljesítménye 25 W, és 1 W-ra is át kell tudni kapcsolni. A közeli beszélgetésekhez válassz kis teljesítményt, a távolabbi, vészhelyzeti, sürgősségi és biztonsági hívásokhoz nagyot.",
		lesson: "vhf-uredaj",
	},
	{
		id: "simpleks",
		area: "vhf-radio",
		term: "szimplex",
		aka: ["simplex"],
		definition:
			"Az adás és a vétel ugyanazon a frekvencián zajlik, így a két fél felváltva beszél. Két hajó között a kapcsolat mindig szimplex.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "dupleks",
		area: "vhf-radio",
		term: "duplex",
		aka: ["duplex üzemmód"],
		definition:
			"Az adás és a vétel külön frekvencián zajlik, így úgy beszélgethetsz, mint telefonon. Parti állomással való kapcsolathoz használatos, például a Split radio 23-as csatornáján.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-16",
		area: "vhf-radio",
		term: "16-os csatorna",
		aka: ["156,8 MHz", "vészhelyzeti csatorna"],
		definition:
			"A vészhelyzeti, biztonsági és hívóforgalom nemzetközi csatornája (156,8 MHz). A parti állomások folyamatosan figyelik. Egy hívás legfeljebb egy percig tarthat.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-70",
		area: "vhf-radio",
		term: "70-es csatorna",
		aka: ["DSC-csatorna"],
		definition:
			"A digitális szelektív hívás (DSC) csatornája, amelyen nincs beszédforgalom. Ezen küldöd a digitális vészhívást, majd a 16-os csatornán hangban mondod be a MAYDAY-t.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "radni-kanal",
		area: "vhf-radio",
		term: "munkacsatorna",
		aka: ["beszélgetőcsatorna"],
		definition:
			"A 16-os csatornán indított hívás után itt folytatod a szokásos beszélgetést. A vészhelyzeti forgalom a 16-oson marad, kivéve, ha a forgalmat irányító állomás másként rendelkezik.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pravilo-jedne-minute",
		area: "vhf-radio",
		term: "az egyperces szabály",
		aka: ["egy perc a 16-os csatornán"],
		definition:
			"A 16-os csatornán a szokásos hívás legfeljebb egy percig tarthat. Amint létrejött a kapcsolat, válts munkacsatornára. A szabály a vészhelyzeti forgalomra nem érvényes.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-09",
		area: "vhf-radio",
		term: "09-es csatorna",
		aka: ["9-es csatorna"],
		definition:
			"VHF-csatorna, amelyet a kikötői hatóságok, illetve a kikötői műveleti központ folyamatosan figyelnek.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-10",
		area: "vhf-radio",
		term: "10-es csatorna",
		aka: ["a kikötőkapitányság csatornája"],
		definition:
			"A kikötőkapitányság VHF-csatornája, amelyet éjjel-nappal (24 órán át) figyelnek. A kapitányság kirendeltségei munkaidőben hallgatják.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-12",
		area: "vhf-radio",
		term: "12-es csatorna",
		aka: ["a révkalauzok csatornája"],
		definition:
			"A révkalauzok VHF-csatornája, amelyet ügyeletben figyelnek. A kapitányság a 10-es, a jachtkikötők a 17-es csatornát használják.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "kanal-17",
		area: "vhf-radio",
		term: "17-es csatorna",
		aka: ["a jachtkikötők csatornája"],
		definition:
			"A jachtkikötők és kis kikötők VHF-csatornája, amelyet folyamatosan figyelnek. Ha jachtkikötőt hívsz, használj kis teljesítményt, legfeljebb 1 W-ot.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "red-prvenstva-poruka",
		area: "vhf-radio",
		term: "az üzenetek elsőbbségi sorrendje",
		aka: ["az üzenetek elsőbbsége", "az üzenetek sorrendje"],
		definition:
			"A rádióforgalom elsőbbségi sorrendje: MAYDAY (vészhelyzet), PAN PAN (sürgősség), SECURITE (biztonság), majd a többi üzenet, köztük a rutinbeszélgetések.",
		lesson: "kanali-i-bdijenje",
	},
	{
		id: "pozivni-znak",
		area: "vhf-radio",
		term: "hívójel",
		aka: ["call sign"],
		definition:
			"A jel, amellyel az állomás bemutatkozik. A horvát csónak hívójele 9A-ból (Horvátország jele) és négy számjegyből áll, például 9A2817. A parti állomások hívójele 9A és a város kezdőbetűje.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "mmsi",
		area: "vhf-radio",
		term: "MMSI",
		aka: ["az állomás azonosítószáma"],
		definition:
			"A DSC használatához szükséges kilencjegyű állomásazonosító. Hajóállomásnál az első három számjegy az országot jelöli. Horvátország száma 238.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dsc",
		area: "vhf-radio",
		term: "DSC",
		aka: ["digitális szelektív hívás", "digitális hívás"],
		definition:
			"A digitális szelektív hívás rövid digitális üzenet a 70-es csatornán. A készülék elküldi az MMSI-számodat, és ha csatlakozik hozzá GPS, a helyzetedet is.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "tipka-distress",
		area: "vhf-radio",
		term: "DISTRESS gomb",
		aka: ["vörös gomb"],
		definition:
			"A DSC-rádión fedéllel védett vörös gomb. Tartsd lenyomva néhány másodpercig, majd rögtön mondd be hangon a MAYDAY-t a 16-os csatornán.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "kategorije-dsc-poziva",
		area: "vhf-radio",
		term: "DSC-híváskategóriák",
		aka: ["Distress", "Urgency", "Safety", "Routine", "Ship's business"],
		definition:
			"DSC-hívások típusai: Distress (vészhelyzet), Urgency (sürgősség), Safety (biztonság), Routine (rutinhívás) és Ship's business (hajóüzemeltetési ügyek).",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "lazna-uzbuna",
		area: "vhf-radio",
		term: "téves riasztás",
		aka: ["hamis riasztás", "tévedésből leadott vészjelzés"],
		definition:
			"Tévedésből elküldött DSC-vészjelzés. Állítsd le a riasztást a készüléken, majd azonnal közöld a 16-os csatornán minden állomással a nevedet, hívójeledet és MMSI-számodat, és mondd be, hogy visszavonod a riasztást.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss",
		area: "vhf-radio",
		term: "GMDSS",
		aka: ["globális tengeri vészjelző és biztonsági rendszer"],
		definition:
			"A globális tengeri vészjelző és biztonsági rendszer 1999. 02. 01. óta működik teljes körűen. Összekapcsolja a műholdas és földi kommunikációt, hogy mindig legyen, aki veszi a vészhívást.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucje-a1",
		area: "vhf-radio",
		term: "A1 GMDSS-körzet",
		aka: ["A1 körzet", "A1"],
		definition:
			"Olyan terület, amely a DSC-csatornát (70-es csatorna) folyamatosan figyelő VHF-partiállomás hatótávolságán belül van. A horvát tenger az A1 körzetbe tartozik, ezért elegendő a VHF.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "gmdss-podrucja-a2-a3-a4",
		area: "vhf-radio",
		term: "A2, A3 és A4 GMDSS-körzet",
		aka: ["A2", "A3", "A4"],
		definition:
			"Az A2 az A1-en kívüli, MF-partiállomással lefedett terület. Az A3 az A1-en és A2-n kívüli terület, amelyet a hajón használt elismert műholdas szolgáltatás lefed. Minden további terület, jellemzően a sarkvidékek, az A4-be tartozik.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "mayday",
		area: "vhf-radio",
		term: "MAYDAY",
		aka: ["méjdéj"],
		definition:
			"Vészhívás. Csak akkor add le, ha emberek vagy a hajó közvetlen, súlyos veszélyben vannak. A 16-os csatornán teljes teljesítménnyel (25 W) háromszor mondd be a MAYDAY-t, minden állomásnak címezve.",
		lesson: "mayday",
	},
	{
		id: "mayday-relay",
		area: "vhf-radio",
		term: "MAYDAY RELAY",
		aka: ["méjdéj riléj"],
		definition:
			"Vészhívás továbbítása olyan bajba jutott hajó helyett, amely maga nem tud jelezni. Akkor is használhatod, ha MAYDAY-hívást hallasz, amelyet nagyjából 5 percen belül senki sem igazol vissza.",
		lesson: "mayday",
	},
	{
		id: "pan-pan",
		area: "vhf-radio",
		term: "PAN PAN",
		aka: ["pan pan", "sürgősségi hívás"],
		definition:
			"Sürgősségi hívás. Súlyos gondot jelez közvetlen életveszély nélkül, például motorhibát, a hajócsavar vagy a kormány elvesztését. A 16-os csatornán add le.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "pan-pan-medico",
		area: "vhf-radio",
		term: "PAN PAN MEDICO",
		aka: ["orvosi tanács rádión"],
		definition:
			"A MEDICO szóval kiegészített PAN PAN, ha rádión kérsz orvosi tanácsot. A hívásban írd le az érintett személyt és állapotát, és add meg a helyzetedet.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "securite",
		area: "vhf-radio",
		term: "SECURITE",
		aka: ["szekürite", "biztonsági hívás"],
		definition:
			"Biztonsági hívás. Figyelmeztetés másoknak, például úszó farönkre. Jelentsd be a 16-os csatornán, és add meg, melyik munkacsatornán mondod be a közleményt.",
		lesson: "pan-pan-i-securite",
	},
	{
		id: "seelonce-mayday",
		area: "vhf-radio",
		term: "SEELONCE MAYDAY",
		aka: ["szilonsz méjdéj"],
		definition:
			"A műveletet irányító állomás ezzel rendel el rádiócsendet a 16-os csatornán a vészhelyzet idejére. Ilyenkor minden más hívás tilos.",
		lesson: "mayday",
	},
	{
		id: "seelonce-feenee",
		area: "vhf-radio",
		term: "SEELONCE FEENEE",
		aka: ["szilonsz fini"],
		definition:
			"Ez a kifejezés oldja fel a rádiócsendet a 16-os csatornán, amikor a mentési művelet véget ér. Ekkor ismét lehet szokásos hívásokat indítani a 16-oson.",
		lesson: "mayday",
	},
	{
		id: "prijem",
		area: "vhf-radio",
		term: "vétel",
		aka: ["OVER"],
		definition:
			"Szó, amellyel átadod a szót a másik félnek, és választ vársz. Az adásod véget ért, most a másik fél beszélhet. A beszélgetés még folytatódik.",
		lesson: "rutinski-poziv",
	},
	{
		id: "gotovo",
		area: "vhf-radio",
		term: "vége",
		aka: ["OUT"],
		definition:
			"Szó, amellyel lezárod a beszélgetést. Amíg választ vársz, az üzenetet az OVER (vétel) szóval zárd.",
		lesson: "rutinski-poziv",
	},
	{
		id: "ovdje",
		area: "vhf-radio",
		term: "itt",
		aka: ["THIS IS"],
		definition:
			"A hívásban e szó után háromszor mondd be a csónak nevét, aztán a hívójelet és az MMSI-számot, ha van. Így a másik fél tudja, ki hívja.",
		lesson: "mayday",
	},
	{
		id: "potvrda-prijema",
		area: "vhf-radio",
		term: "vétel visszaigazolása",
		aka: ["RECEIVED MAYDAY"],
		definition:
			"Ezzel a válasszal igazolod vissza a vészhívás vételét (RECEIVED MAYDAY). Azt is közöld, hogy elindulsz segíteni, és mikorra érsz oda.",
		lesson: "mayday",
	},
	{
		id: "radio-dnevnik",
		area: "vhf-radio",
		term: "rádiónapló",
		aka: ["az állomás naplója"],
		definition:
			"Könyv, amelyben az állomás be- és kikapcsolását, működésének ellenőrzését és az összes vészhelyzeti, sürgősségi és biztonsági jelzést rögzíted. A kikötőkapitányság hitelesíti.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "dozvola-za-radijsku-postaju",
		area: "vhf-radio",
		term: "rádióállomás-engedély",
		aka: ["a hajó rádióállomásának engedélye"],
		definition:
			"A HAKOM (horvát hálózati szabályozó hatóság) által kiadott okmány. Tartalmazza a hajó nevét és jelét, hívójelét, a tulajdonost és az engedélyezett csatornákat. A lajstromból törlésig érvényes. Új tulajdonosnak új engedélyt kell kérnie.",
		lesson: "dozvole-pozivni-znak-dnevnik",
	},
	{
		id: "epirb",
		area: "vhf-radio",
		term: "EPIRB",
		aka: ["rádiójeladó bója", "vészjelző bója"],
		definition:
			"Úszó rádiójeladó bója, amely műholdon át (406 MHz-en) jelzi a vészhelyzetet és a helyzetedet. Csak az I. hajózási körzetben kötelező.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "sart",
		area: "vhf-radio",
		term: "SART",
		aka: ["radarválaszadó"],
		definition:
			"Radarválaszadó. A mentők radarján pontsor látható, amely hozzád vezet. Így könnyebben megtalálnak.",
		lesson: "dsc-i-gmdss",
	},
	{
		id: "medunarodna-abeceda-za-sricanje",
		area: "vhf-radio",
		term: "nemzetközi betűzőábécé",
		aka: ["betűzési táblázat", "fonetikus ábécé", "ITU-táblázat", "NATO-ábécé"],
		definition:
			"A betűket és számokat jelölő szavak táblázata (Alfa, Bravo, Charlie, ... Nadazero, Unaone, ...). Akkor használd, ha rossz a kapcsolat, vagy nehezen érthető szót mondasz. Mindig ennek alapján betűzz.",
		lesson: "sricanje",
	},
	{
		id: "kvacica",
		area: "vhf-radio",
		term: "mellékjel",
		aka: ["diakritikus jel"],
		definition:
			"A betű fölötti vagy a betűt áthúzó jel (Č, Ć, Đ, Š, Ž). A betűzőtáblázatban ezek nem szerepelnek. Betűzd az alapbetűt, és szükség esetén mondd meg, hogy mellékjel is van rajta.",
		lesson: "sricanje",
	},
];

export default translation;
