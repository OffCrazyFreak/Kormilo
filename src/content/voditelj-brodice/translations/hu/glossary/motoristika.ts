import type { IGlossaryTerm } from "@/content/types";

const translation: IGlossaryTerm[] = [
	{
		id: "ugradeni-motor",
		area: "motoristika",
		term: "beépített motor",
		definition:
			"A motor a csónak testében van. Ezzel szemben a külmotor a tatra van szerelve.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "vanbrodski-motor",
		area: "motoristika",
		term: "külmotor",
		aka: ["külső hajómotor"],
		definition:
			"A hajótesten kívül, a csónak tatjára szerelt motor. A kisebb külmotorokat berántózsinórral vagy elektromos indítómotorral indíthatod.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "benzinski-motor",
		area: "motoristika",
		term: "benzinmotor",
		aka: ["Otto-motor", "Ottó-motor"],
		definition:
			"A motor, amelyben a gyújtógyertya a felső holtpont közelében szikrával begyújtja a levegő és az üzemanyag keverékét. A keveréket a karburátor vagy a befecskendező rendszer állítja elő.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dizelski-motor",
		area: "motoristika",
		term: "dízelmotor",
		aka: ["dízel"],
		definition:
			"A motor dugattyúja összesűríti a tiszta levegőt, a befecskendezett üzemanyag pedig magától meggyullad. Nincs gyújtógyertyája és karburátora.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "cetverotaktni-motor",
		area: "motoristika",
		term: "négyütemű motor",
		definition:
			"Négy ütem alatt végzi el a ciklust: szívás, sűrítés, munkaütem és kipufogás. A főtengely közben két fordulatot tesz. A motor szelepekkel működik.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dvotaktni-motor",
		area: "motoristika",
		term: "kétütemű motor",
		definition:
			"Két ütem, vagyis egy fordulat alatt végzi el a ciklust. A szelepek helyett csatornák vannak a hengerben. A benzines változat kenését olaj és üzemanyag keveréke adja.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "takt",
		area: "motoristika",
		term: "ütem",
		definition:
			"A motor működési ciklusának egy szakasza. A négyütemű motor szívást, sűrítést, tágulást és kipufogást végez. A kétütemű motor mindezt két ütem alatt végzi el.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ekspanzija",
		area: "motoristika",
		term: "tágulás",
		aka: ["munkaütem"],
		definition:
			"A négyütemű motor harmadik üteme. A keverék elég, a gázok pedig lefelé nyomják a dugattyút. Csak ez az ütem ad le munkát.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "usis",
		area: "motoristika",
		term: "szívás",
		definition:
			"A négyütemű motor első üteme. A dugattyú lefelé halad, a szívószelep nyitva van, és beáramlik a keverék. Dízelmotornál csak levegő áramlik be.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "kompresija",
		area: "motoristika",
		term: "sűrítés",
		definition:
			"A négyütemű motor második üteme. Mindkét szelep zárva van, a dugattyú felfelé halad, és összenyomja a keveréket, dízelmotornál a tiszta levegőt.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ispuh",
		area: "motoristika",
		term: "kipufogás",
		definition:
			"A négyütemű motor negyedik üteme. A kipufogószelep kinyílik, és a felfelé haladó dugattyú kinyomja a gázokat.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "samozapaljenje",
		area: "motoristika",
		term: "öngyulladás",
		definition:
			"A dízelmotor gyújtásának módja. A befecskendezett üzemanyag magától meggyullad a sűrítéskor körülbelül 700 °C-ra hevülő levegőben. Ezért a dízelmotorhoz nem kell gyújtógyertya.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "svjecica",
		area: "motoristika",
		term: "gyújtógyertya",
		definition:
			"A benzinmotor alkatrésze, amely a felső holtpont közelében szikrával begyújtja a keveréket. Dízelmotorban nincs ilyen alkatrész. Ha a motor nem indul, ellenőrizd, nem lett-e olajos a gyertya.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasplinjac",
		area: "motoristika",
		term: "karburátor",
		aka: ["porlasztó"],
		definition:
			"A benzinmotor alkatrésze, amely összekeveri a levegőt és az üzemanyagot. Dízelmotorban nincs karburátor.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasprskac",
		area: "motoristika",
		term: "befecskendező",
		aka: ["befecskendező fúvóka"],
		definition:
			"A dízelmotor alkatrésze, amelyen keresztül a szivattyú finom permetként juttatja az üzemanyagot a hengerbe. A dízelmotorban nincs gyújtógyertya. Az üzemanyag a forró levegőben magától meggyullad.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "karter",
		area: "motoristika",
		term: "olajteknő",
		definition:
			"A négyütemű motor alján lévő rész, ahol az olaj összegyűlik. Az olajszivattyú innen juttatja az olajat a csatornákba. Az olajszintet nívópálcával ellenőrizd.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjerna-sipka",
		area: "motoristika",
		term: "nívópálca",
		definition:
			"Pálca, amellyel a négyütemű motor olajteknőjében ellenőrizheted az olajszintet. Indítás előtt ellenőrizd a szintet.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "podmazivanje",
		area: "motoristika",
		term: "kenés",
		definition:
			"Az olaj csökkenti a súrlódást a mozgó alkatrészek között, és elvezeti a hő egy részét. A kétütemű benzinmotor kenését a keverék, a négyütemű motorét az olajteknőből keringetett olaj biztosítja.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjesavina",
		area: "motoristika",
		term: "keverék",
		aka: ["olaj és üzemanyag keveréke"],
		definition:
			"Olajjal kevert üzemanyag, amely a kétütemű benzinmotor kenését adja. Az arány a motortól függ.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "hladenje",
		area: "motoristika",
		term: "hűtés",
		definition:
			"A motor hőjének elvezetése levegővel, közvetlenül tengervízzel, vagy édesvízzel hőcserélőn keresztül. Hűtés nélkül a motor túlmelegszik.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "zracno-hladenje",
		area: "motoristika",
		term: "léghűtés",
		definition:
			"A ventilátor és a motor hűtőbordái elvezetik a hőt. Ellenőrizd, hogy a ventilátor szabadon jár-e.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "izravno-vodeno-hladenje",
		area: "motoristika",
		term: "közvetlen vízhűtés",
		aka: ["közvetlen hűtővízkör"],
		definition:
			"A tengervíz átfolyik a motoron, majd távozik. Olcsóbb és gyakoribb a közvetett hűtésnél, de a motor nincs védve a sótól.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "neizravno-vodeno-hladenje",
		area: "motoristika",
		term: "közvetett vízhűtés",
		aka: ["közvetett hűtővízkör"],
		definition:
			"A motorban édesvíz kering, amelyet a hőcserélőben tengervíz hűt. A motor így védve van a sótól.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "usis-morske-vode",
		area: "motoristika",
		term: "tengervíz-beömlő",
		definition:
			"A hajótest nyílása, amelyen keresztül bejut a hűtéshez szükséges tengervíz. Ha eltömi egy zacskó vagy alga, a hőmérséklet emelkedik, és megszűnik az ellenőrző vízsugár.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "ventil-morske-vode",
		area: "motoristika",
		term: "tengervízszelep",
		definition:
			"Szelep a hajótesten, amelyen a hűtéshez használt tengervíz bejut. Indítás előtt nyisd ki, leállítás után érdemes elzárni.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "impeler",
		area: "motoristika",
		term: "járókerék",
		definition:
			"A hűtővíz-szivattyú gumilapátos kereke. Ha megkopik, a hőmérséklet emelkedik, és megszűnik az ellenőrző vízsugár. Állítsd le a motort, és ellenőrizd a beömlőt és a járókereket.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "hladnjak",
		area: "motoristika",
		term: "hűtő",
		aka: ["hőcserélő"],
		definition:
			"A közvetett hűtés része, amelyben a tengervíz lehűti a motorban keringő édesvizet.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "kontrolni-mlaz",
		area: "motoristika",
		term: "ellenőrző vízsugár",
		definition:
			"A külmotor oldalán kilépő vízsugár. Jelzi, hogy a szivattyú átjuttatja a vizet a motoron. Ha nincs sugár, vegyél vissza a gázból, és ellenőrizd a beömlőt. A hőmérsékletet is figyeld, mert vízsugár mellett is túlmelegedhet a motor.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "manometar",
		area: "motoristika",
		term: "nyomásmérő",
		aka: ["olajnyomásmérő"],
		definition:
			"A motor olajnyomását jelző műszer. Ha az olajnyomás hirtelen leesik, azonnal állítsd le a motort.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "termometar",
		area: "motoristika",
		term: "hőmérő",
		definition:
			"A hőmérsékletet mérő műszer. A motornál a hűtőfolyadék (és az olaj) hőmérsékletét mutatja, a meteorológiában a levegő hőmérsékletét °C-ban.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "brojac-okretaja",
		area: "motoristika",
		term: "fordulatszámmérő",
		definition:
			"A műszerfalon lévő műszer, amely a motor percenkénti fordulatszámát jelzi. Amíg a motor nem melegedett be, ne járasd nagy fordulatszámon.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "nivokaz-goriva",
		area: "motoristika",
		term: "üzemanyagszint-jelző",
		definition:
			"Azt jelzi, mennyi üzemanyag van a tartályban. Elegendő üzemanyaggal és tartalékkal fuss ki.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "voltmetar",
		area: "motoristika",
		term: "voltmérő",
		definition:
			"Az akkumulátor és a töltés feszültségét mutató műszer. Egy hatcellás akkumulátor 12 V-ot ad.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ampermetar",
		area: "motoristika",
		term: "árammérő",
		definition:
			"A töltőáram vagy az akkumulátorból felvett áram erősségét mutató műszer.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ler",
		area: "motoristika",
		term: "üres fokozat",
		aka: ["semleges állás"],
		definition:
			"A váltókar üres állása, amikor a motor nem hajtja a hajócsavart. Üresben indítsd a motort, és leállítás előtt rövid ideig járasd üresben.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "prazni-hod",
		area: "motoristika",
		term: "alapjárat",
		definition:
			"A motor lassú járása visszavett gáznál. Leállítás előtt vedd vissza a gázt alapjáratra, járasd így rövid ideig, majd állítsd le a motort.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "gas",
		area: "motoristika",
		term: "gázkar",
		definition:
			"A kar, amellyel növeled vagy csökkented a motor teljesítményét és fordulatszámát. Túlmelegedésnél először vedd vissza alapjáratra.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "mjenjac",
		area: "motoristika",
		term: "sebességváltó",
		definition:
			"A karjával választhatod ki a haladási irányt. A motor indítása előtt a váltókar üres állásban legyen.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "zamasnjak",
		area: "motoristika",
		term: "lendkerék",
		definition:
			"Nehéz kerék a motoron, amely a tömegével egyenletessé teszi a forgást. A kézzel indított kis dízelmotoron dekompresszorral együtt használják.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "dekompresor",
		area: "motoristika",
		term: "dekompresszor",
		definition:
			"Kar a kis dízelmotoron, amely csökkenti a hengerben a sűrítést, hogy indításkor könnyebb legyen kézzel forgatni a motort. A lendkerékkel együtt használják.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "elektropokretac",
		area: "motoristika",
		term: "elektromos indítómotor",
		aka: ["önindító"],
		definition:
			"Villanymotor, amely indításkor megforgatja a motort, és az akkumulátorról kap áramot. Nagyobb motorok és egyes kisebb külmotorok használják.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pokretanje-povlacenjem-uzeta",
		area: "motoristika",
		term: "indítás berántózsinórral",
		aka: ["berántás"],
		definition:
			"Kisebb külmotorok indítási módja. A zsinór meghúzásával megforgatod a motort. Másik lehetőség az elektromos indítómotor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "sigurnosna-vrpca",
		area: "motoristika",
		term: "biztonsági zsinór",
		aka: ["vészleállító kapcsoló"],
		definition:
			"Zsinór, amellyel a külmotor kapcsolóját magadhoz rögzítheted. Ha leesel, a motor leáll. Indítás előtt rögzítsd magadhoz.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ventilator",
		area: "motoristika",
		term: "ventilátor",
		aka: ["szellőzőventilátor"],
		definition:
			"Kiszellőzteti a benzingőzt a zárt térben lévő benzinmotor indítása előtt. Léghűtéses motornál a ventilátor a motort hűti.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "benzinske-pare",
		area: "motoristika",
		term: "benzingőz",
		aka: ["üzemanyaggőz"],
		definition:
			"A benzingőz nehezebb a levegőnél, ezért lent gyűlik össze, és egy szikra meggyújthatja. Zárt térben lévő benzinmotor indítása előtt szellőztesd ki a teret.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pregrijavanje",
		area: "motoristika",
		term: "túlmelegedés",
		definition:
			"A motor hőmérséklete a gáz visszavétele után is emelkedik. Állítsd le a motort, és keresd meg az okát, például a kopott járókereket vagy az eltömődött beömlőt.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "akumulator",
		area: "motoristika",
		term: "akkumulátor",
		aka: ["telep"],
		definition:
			"Egyenáramot ad a motor indításához, illetve a VHF-rádió és a világítás működtetéséhez. Egy cella 2 V-ot, hat cella 12 V-ot ad.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "elektrolit",
		area: "motoristika",
		term: "elektrolit",
		definition:
			"Az akkumulátorban lévő folyadék, ólomakkumulátornál hígított kénsav. Körülbelül 1 cm-rel érjen a lemezek fölé. Megmarhatja a bőrt, a ruhát és a hajótestet.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "istosmjerna-struja",
		area: "motoristika",
		term: "egyenáram",
		aka: ["egyenirányú áram", "DC"],
		definition:
			"Mindig azonos irányban folyó elektromos áram, mint amilyet az akkumulátor ad. A csónakon ez indítja a motort, és erről működik a VHF-rádió és a világítás.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "serijski-spoj",
		area: "motoristika",
		term: "soros kapcsolás",
		definition:
			"Akkumulátorok kapcsolása pozitív pólustól negatív pólusig. A feszültségek összeadódnak. Két 12 V-os, 100 Ah-s akkumulátor így 24 V-ot és 100 Ah-t ad.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "paralelni-spoj",
		area: "motoristika",
		term: "párhuzamos kapcsolás",
		definition:
			"Akkumulátorok kapcsolása pozitív pólustól pozitívig és negatívtól negatívig. A kapacitás és az áram összeadódik. Két 12 V-os, 100 Ah-s akkumulátor így 12 V-ot és 200 Ah-t ad.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "minus-pol",
		area: "motoristika",
		term: "mínuszpólus",
		aka: ["negatív pólus"],
		definition:
			"Az akkumulátor negatív pólusa. Lekötéskor először ezt válaszd le, visszakötéskor pedig utoljára csatlakoztasd, hogy ne okozz rövidzárlatot a kulccsal.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "brodske-instalacije",
		area: "motoristika",
		term: "fedélzeti rendszerek",
		definition:
			"A csónak összes csöve és vezetéke: elektromos vezetékek, üzemanyag- és olajvezetékek, hűtővíz-, ivóvíz- és háztartásivíz-vezetékek, valamint a szennyvíztartályok és a fenékvíz csővezetékei.",
		lesson: "akumulator-i-instalacije",
	},
];

export default translation;
