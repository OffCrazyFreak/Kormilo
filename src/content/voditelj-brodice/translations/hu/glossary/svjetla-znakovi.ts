import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "navigacijsko-svjetlo",
		area: "svjetla-znakovi",
		term: "navigációs fény",
		aka: ["vízi jármű fényei"],
		definition:
			"Fény, amellyel a vízi jármű éjszaka mutatja, milyen típusú és merre tart. Napnyugtától napkeltéig, nappal pedig rossz látási viszonyok esetén, például ködben kell felkapcsolni.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "jarbolno-svjetlo",
		area: "svjetla-znakovi",
		term: "árbócfény",
		definition:
			"Fehér fény az árbócon, amely előre és mindkét oldalra, a keresztirány mögé is világít (225°). A gépi meghajtású vízi jármű viseli, a vitorlával haladó vitorlás nem.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bocno-svjetlo",
		area: "svjetla-znakovi",
		term: "oldalfény",
		aka: ["oldalfények"],
		definition:
			"Jobbra zöld, balra piros fény. Mindkettő 112,5°-ban világít az orrtól kissé a keresztirány mögé. Ha mindkettőt látod, a jármű egyenesen feléd tart.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "krmeno-svjetlo",
		area: "svjetla-znakovi",
		term: "farfény",
		definition:
			"Hátrafelé világító fehér fény (135°). Ha csak ezt látod, hátulról nézed a járművet: távolodik tőled vagy épp utoléred.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "svjetlo-za-tegljenje",
		area: "svjetla-znakovi",
		term: "vontatófény",
		aka: ["sárga vontatófény"],
		definition:
			"A farfény fölött elhelyezett, hátrafelé világító sárga fény (135°). Azt jelzi, hogy a jármű vontat valamit.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kruzno-svjetlo",
		area: "svjetla-znakovi",
		term: "körben látható fény",
		definition:
			"Minden irányban (360°) világító fehér, piros, zöld vagy sárga fény. Az egymás fölött elhelyezett körfények mutatják, hogy a vízi jármű mit csinál.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bljeskajuce-svjetlo",
		area: "svjetla-znakovi",
		term: "villogó fény",
		definition:
			"Percenként legalább 120-szor felvillanó fény. A víz fölött haladó légpárnás jármű a gépi meghajtású jármű fényei mellett egy körben látható, sárga villogó fényt is felkapcsol.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "trobojna-svjetiljka",
		area: "svjetla-znakovi",
		term: "háromszínű lámpa",
		definition:
			"Egyetlen, az árbóc csúcsára szerelt lámpa, amely az oldalfényeket és a farfényt egyesíti. A 20 m-nél rövidebb vitorlás használhatja. Amíg világít, a külön oldalfények és a farfény legyenek lekapcsolva.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "svjetlo-sidrenja",
		area: "svjetla-znakovi",
		term: "horgonyfény",
		aka: ["horgonyzási fény"],
		definition:
			"A horgonyzó vízi jármű elöl elhelyezett, körben látható fehér fénye. 50 m-es hossztól hátul, lejjebb is kell egy fehér fény. A zátonyra futott jármű két piros fénnyel együtt használja. A 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "smanjena-vidljivost",
		area: "svjetla-znakovi",
		term: "korlátozott látási viszonyok",
		aka: ["rossz látási viszonyok"],
		definition:
			"A vízi járművek köd, heves eső vagy hó miatt nehezen láthatók. Felkapcsolják a fényeiket és ködjelzést adnak. Amíg nem látják egymást, egyiknek sincs elsőbbsége.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "u-plovidbi",
		area: "svjetla-znakovi",
		term: "menetben",
		definition:
			"A jármű akkor van menetben, ha nincs horgonyon, nincs kikötve a parthoz és nem futott zátonyra. Mozoghat vagy állhat a vízben.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "kretanje-kroz-vodu",
		area: "svjetla-znakovi",
		term: "vízhez viszonyított haladás",
		definition:
			"A jármű ténylegesen halad a vízhez képest. A különleges körfények mellett a szokásos fényeket (oldalfények, farfény) is felkapcsolja. Ködben más jelzést ad, mint amikor áll.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ribarsko-plovilo",
		area: "svjetla-znakovi",
		term: "halászhajó",
		aka: ["halász"],
		definition:
			"Olyan eszközzel halászó jármű, amely korlátozza a manőverezését (a vontatott horogsor nem ilyen). Éjjel fehér fölött piros fényt mutat (a vonóhálós hajó zöldet a fehér fölött), nappal pedig két, csúcsával összeillesztett kúpot. A gépi meghajtású vízi járművek és a vitorlások kitérnek előle.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "kocar",
		area: "svjetla-znakovi",
		term: "vonóhálós halászhajó",
		definition:
			"Hálót vontató halászhajó. Éjjel egy körben látható zöld és alatta egy fehér fényt mutat.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "peljarski-brod",
		area: "svjetla-znakovi",
		term: "révkalauzhajó",
		definition:
			"Révkalauz-szolgálatot ellátó hajó. Éjjel körben látható fehér fényt mutat a piros fölött, nappal pedig a H lobogót viseli.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-nesposobno-za-manevar",
		area: "svjetla-znakovi",
		term: "manőverezésre képtelen vízi jármű",
		aka: ["manőverezésre képtelen"],
		definition:
			"Olyan vízi jármű, amely meghibásodás vagy más rendkívüli körülmény miatt nem tud manőverezni vagy kitérni. Éjjel két körben látható piros fényt mutat egymás fölött, nappal két gömböt. Ködben egy hosszú és két rövid jelzést ad.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-u-manevriranju",
		area: "svjetla-znakovi",
		term: "manőverezésében korlátozott vízi jármű",
		aka: ["korlátozott manőverezőképesség"],
		definition:
			"Jármű, amely a végzett munka miatt nem tud tetszés szerint irányt változtatni. Éjjel piros, fehér, piros körfényeket mutat, nappal gömböt, kettős kúpot, gömböt.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-gazom",
		area: "svjetla-znakovi",
		term: "merülése miatt korlátozott vízi jármű",
		aka: ["merülése miatt korlátozott"],
		definition:
			"Olyan vízi jármű, amelynek nagy merülése (a hajótest víz alatti mélysége) korlátozza az irányváltoztatást. Éjjel három körben látható piros fényt, nappal hengert mutat. Ne akadályozd.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-koje-cisti-mine",
		area: "svjetla-znakovi",
		term: "aknamentesítő vízi jármű",
		definition:
			"Aknákat eltávolító vízi jármű. Éjszaka három zöld fényt, nappal három gömböt mutat (egy az árbóc csúcsán és kettő oldalt). Maradj legalább 1000 m-re tőle.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "usidreno-plovilo",
		area: "svjetla-znakovi",
		term: "horgonyzó vízi jármű",
		aka: ["horgonyon áll"],
		definition:
			"Horgonyon álló jármű. Éjjel körben látható fehér fényt, nappal elöl egy fekete gömböt mutat. Ködben percenként kb. 5 másodpercig gyorsan harangozik.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "nasukano-plovilo",
		area: "svjetla-znakovi",
		term: "zátonyra futott vízi jármű",
		aka: ["zátonyra futott"],
		definition:
			"A fenéken fennakadt vízi jármű. Éjjel a horgonyfényeket és két körben látható piros fényt mutat, nappal három gömböt. Ködben három harangütést ad, harangozik, majd újra hármat üt. A 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-s-roniocima",
		area: "svjetla-znakovi",
		term: "búvármunkát végző vízi jármű",
		definition:
			"Búvármunkával elfoglalt vízi jármű. Legalább 1 m magas, merev A lobogót mutat, akkor is, ha 12 m-nél rövidebb.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "zastava-a",
		area: "svjetla-znakovi",
		term: "A lobogó",
		aka: ["búvárzászló"],
		definition:
			"Fehér-kék jelzőlobogó, amelyet a búvármunkát végző jármű mutat annak jelzésére, hogy búvárok vannak a vízben. Az A lobogótól vagy más búvárjelzéstől tarts legalább 50 m távolságot.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "zastava-h",
		area: "svjetla-znakovi",
		term: "H lobogó",
		definition:
			'Fehér-piros jelzőlobogó, amelyet a révkalauzhajó nappal visel. A nemzetközi jelzőkódexben azt jelenti: "Révkalauz van a fedélzetemen".',
		lesson: "dnevni-znakovi",
	},
	{
		id: "ronilacki-balon",
		area: "svjetla-znakovi",
		term: "búvárjelző úszó",
		aka: ["búvárjelzés", "búvárbója"],
		definition:
			"Legalább 30 cm átmérőjű sárga vagy narancssárga bója, amelyet a búvár a felszínen vontat, hogy jelezze, hol van. A merülési helyet narancssárga vagy piros bója jelöli. Ha ilyet látsz, lassíts és kerüld el nagy ívben, legalább 50 m távolságban.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "kugla",
		area: "svjetla-znakovi",
		term: "gömb",
		definition:
			"Fekete, gömb alakú nappali jel. Egy gömb horgonyzást, kettő manőverezésre képtelen, három zátonyra futott vízi járművet jelez. Három gömböt az aknamentesítő jármű is mutat. A 12 m-nél rövidebb, zátonyra futott hajón nem kötelező a két további vörös fény és a három gömb.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-stozac",
		area: "svjetla-znakovi",
		term: "kúp (nappali jel)",
		definition:
			"Fekete, kúp alakú nappali jel. A lefelé fordított csúcs motorral haladó vitorlást jelöl.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-valjak",
		area: "svjetla-znakovi",
		term: "henger (nappali jel)",
		definition:
			"Fekete, henger alakú nappali jel. A merülése miatt korlátozott jármű viseli.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dvostruki-stozac",
		area: "svjetla-znakovi",
		term: "kettős kúp",
		aka: ["talpukkal összeillesztett kettős kúp"],
		definition:
			"Fekete nappali jel, két talpával összeillesztett kúp. A manőverezésében korlátozott jármű két gömb között mutatja. A vontatón és a vontatmányon akkor látható, ha a vontatmány hossza meghaladja a 200 m-t.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "pjescani-sat",
		area: "svjetla-znakovi",
		term: "homokóra",
		aka: ["csúcsukkal összeillesztett két kúp"],
		definition:
			"Két fekete kúp egymás fölött, csúcsukkal összeillesztve. Az éppen halászó vízi jármű nappali jele, hossztól függetlenül.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak",
		area: "svjetla-znakovi",
		term: "nappali jel",
		definition:
			"Fekete alakzat (gömb, kúp, henger, kettős kúp), amelyet a jármű nappal, általában az árbócán mutat a különleges fények helyett. Azt jelzi, hogy a jármű mit csinál.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "lebdjelica",
		area: "svjetla-znakovi",
		term: "légpárnás jármű",
		definition:
			"Légpárnán haladó vízi jármű. Ha a víz fölött, vízkiszorítás nélkül halad, a gépi meghajtású jármű fényein kívül körben látható, villogó sárga fényt is mutat.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "najmanji-domet-svjetala",
		area: "svjetla-znakovi",
		term: "a fények legkisebb hatótávolsága",
		definition:
			"A fénynek legalább ekkora távolságból kell látszania, tengeri mérföldben. A nagyobb járművek fénye erősebb: az árbócfény hatótávolsága 12 m alatt 2 NM, 50 m-től 6 NM.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kratki-signal",
		area: "svjetla-znakovi",
		term: "rövid jelzés",
		definition:
			"Kb. 1 másodpercig tartó kürt- vagy sípjel. A hosszú jel 4-6 másodpercig tart.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-signal",
		area: "svjetla-znakovi",
		term: "hosszú jelzés",
		definition:
			"4-6 másodpercig tartó kürt- vagy sípjel. Manőverezéskor és ködben is ugyanilyen hosszú.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "brodska-zvizdaljka",
		area: "svjetla-znakovi",
		term: "hajósíp",
		aka: ["hajókürt"],
		definition:
			"A jármű ezzel ad hangjelzést. 12 m-es hossztól kötelező, 20 m-től harang, 100 m-től gong is kell.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "zvono",
		area: "svjetla-znakovi",
		term: "harang",
		definition:
			"Hajóharang ködjelzéshez. 20 m-es hossztól kötelező. A horgonyzó és a zátonyra futott jármű ad vele jelzést.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "gong",
		area: "svjetla-znakovi",
		term: "gong",
		definition:
			"Fém hangjelző eszköz a harang mellett. 100 m-es hossztól kötelező. A horgonyzó jármű ködben a farán szólaltatja meg.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "egy rövid jelzés",
		aka: ["1 rövid"],
		definition:
			"Jelentése: jobbra változtatom az útirányomat. Gépi meghajtású vízi jármű adja kürttel vagy síppal, ha a járművek látják egymást.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "két rövid jelzés",
		aka: ["2 rövid"],
		definition:
			"Jelentése: balra változtatom az útirányomat. Gépi meghajtású vízi jármű adja kürttel vagy síppal, ha a járművek látják egymást.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "tri-kratka-signala",
		area: "svjetla-znakovi",
		term: "három rövid jelzés",
		aka: ["3 rövid"],
		definition:
			"Jelentése: hátramenetben járatom a hajtást. Gépi meghajtású vízi jármű adja kürttel vagy síppal, ha a járművek látják egymást.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "pet-kratkih-signala",
		area: "svjetla-znakovi",
		term: "öt rövid jelzés",
		aka: ["5 rövid", "öt rövid és gyors jelzés"],
		definition:
			"Figyelmeztetés (legalább öt gyors hangjelzés): nem értem a szándékodat, vigyázz. Akkor is add le, ha a kitérésre kötelezett vízi jármű nem tér ki.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "jedan-dugi-signal-pred-zavojem",
		area: "svjetla-znakovi",
		term: "egy hosszú jelzés kanyar előtt",
		aka: ["1 hosszú"],
		definition:
			"Jelzés, amelyet akkor adsz, ha olyan kanyarhoz vagy földnyelvhez közelítesz, amely mögött nem látod a többi vízi járművet. A túloldali jármű is egy hosszú jellel válaszol.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "két hosszú és egy rövid jelzés",
		aka: ["2 hosszú és 1 rövid"],
		definition:
			"Előzés szűk csatornában: a hátul haladó jelzi, hogy az előtte haladó jobb oldalán szeretne elmenni.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "két hosszú és két rövid jelzés",
		aka: ["2 hosszú és 2 rövid"],
		definition:
			"Előzés szűk csatornában: a hátul haladó jelzi, hogy az előtte haladó bal oldalán szeretne elmenni.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-kratki-dugi-kratki-signal",
		area: "svjetla-znakovi",
		term: "hosszú, rövid, hosszú, rövid jelzés",
		aka: ["beleegyezés az előzésbe"],
		definition:
			"Az elöl haladó jármű válasza: beleegyezem az előzésbe. Szűk csatornában beleegyezés nélkül ne előzz.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		term: "hangjelzések ködben",
		aka: ["ködjelzések"],
		definition:
			"Jelzések arra az esetre, amikor a járművek nem látják egymást. Legfeljebb 2 perces időközönként ismétlik őket. A horgonyzó és a zátonyra futott járművek legalább percenként harangoznak.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-dugi-signal-u-magli",
		area: "svjetla-znakovi",
		term: "egy hosszú ködjelzés",
		definition:
			"A vízhez képest haladó gépi meghajtású jármű adja. Legfeljebb 2 perces időközönként ismétli.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dva-duga-signala-u-magli",
		area: "svjetla-znakovi",
		term: "két hosszú ködjelzés",
		definition:
			"A menetben lévő, de a vízhez képest álló gépi meghajtású jármű adja. Legfeljebb 2 perces időközönként ismétli.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dugi-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "egy hosszú és két rövid jelzés",
		definition:
			"Ködben a vitorlás, a halászhajó, a vontató, valamint a manőverezésre képtelen, a manőverezésében korlátozott és a merülése miatt korlátozott jármű adja.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "brza-zvonjava",
		area: "svjetla-znakovi",
		term: "gyors harangozás",
		definition:
			"Nagyjából 5 másodpercig tartó gyors harangozás percenként. Így jelez ködben a horgonyzó jármű. 100 m-es hossztól a farán gongot is megszólaltat.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "tri-udarca-zvona",
		area: "svjetla-znakovi",
		term: "három harangütés",
		definition:
			"Három külön harangütés a gyors harangozás előtt és után. Így jelez ködben a zátonyra futott jármű.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "sos",
		area: "svjetla-znakovi",
		term: "SOS",
		aka: ["három rövid, három hosszú, három rövid"],
		definition:
			"Vészjelzés fénnyel vagy hanggal: három rövid, három hosszú, három rövid (... --- ...). Csak súlyos életveszélyben használható.",
		lesson: "signali-pogibelji",
	},
	{
		id: "neprekidno-trubljenje",
		area: "svjetla-znakovi",
		term: "folyamatos kürtjelzés",
		definition:
			"Vészjelzés: a kürt vagy más hangjelző eszköz folyamatos hangja.",
		lesson: "signali-pogibelji",
	},
	{
		id: "pucnji-u-razmaku-od-minute",
		area: "svjetla-znakovi",
		term: "percenkénti lövések",
		definition: "Vészjelzés: nagyjából egyperces időközönként leadott lövések.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-padobranska-raketa",
		area: "svjetla-znakovi",
		term: "piros ejtőernyős rakéta",
		aka: ["piros ejtőernyős jelzőrakéta", "piros rakéta"],
		definition:
			"Vészjelzés: olyan rakéta, amely magasra emelkedik, majd ejtőernyőn lassan ereszkedik, piros fénnyel világítva.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-rucna-buktinja",
		area: "svjetla-znakovi",
		term: "piros kézi fáklya",
		aka: ["piros fáklya"],
		definition: "Vészjelzés: kézben tartott, erős piros fény.",
		lesson: "signali-pogibelji",
	},
	{
		id: "narancasti-dim",
		area: "svjetla-znakovi",
		term: "narancssárga füst",
		definition:
			"Vészjelzés: füstjelzőből felszálló narancssárga füst. Csak súlyos életveszélyben használható.",
		lesson: "signali-pogibelji",
	},
	{
		id: "dizanje-i-spustanje-rasirenih-ruku",
		area: "svjetla-znakovi",
		term: "kitárt karok emelése és leengedése",
		aka: ["karok fel és le"],
		definition:
			"Felszerelés nélküli vészjelzés: a kitárt karok lassú, ismételt emelése és leengedése.",
		lesson: "signali-pogibelji",
	},
	{
		id: "kvadratna-zastava-s-kuglom",
		area: "svjetla-znakovi",
		term: "négyszögletes lobogó gömbbel",
		definition:
			"A COLREG szerinti vészjelzés: négyszögletes lobogó, fölötte vagy alatta egy gömbbel vagy egy gömbhöz hasonló tárggyal.",
	},
	{
		id: "vatra-na-brodici",
		area: "svjetla-znakovi",
		term: "tűz a kishajón",
		aka: ["láng a vízi járművön"],
		definition:
			"Vészjelzés: sűrű füstöt adó tűz a kishajón. Benzint soha ne használj hozzá, mert felrobban.",
		lesson: "signali-pogibelji",
	},
];

export default translation;
