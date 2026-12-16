import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "ugradeni-motor",
		area: "motoristika",
		term: "vgrajeni motor",
		definition:
			"Motor, nameščen znotraj trupa čolna, za razliko od izvenkrmnega motorja, ki visi na krmi.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "vanbrodski-motor",
		area: "motoristika",
		term: "izvenkrmni motor",
		definition:
			"Motor, ki visi na krmi čolna, zunaj trupa. Majhni se zaženejo z vlečenjem vrvice ali z elektrozaganjalnikom.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "benzinski-motor",
		area: "motoristika",
		term: "bencinski motor",
		aka: ["Ottov motor", "otomotor"],
		definition:
			"Motor, ki zmes zraka in goriva vname z iskro svečke blizu zgornje mrtve lege. Zmes meša uplinjač ali vbrizgavanje.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dizelski-motor",
		area: "motoristika",
		term: "dizelski motor",
		aka: ["dizel"],
		definition:
			"Motor, v katerem bat stisne čist zrak, vbrizgano gorivo pa se samo vname. Nima svečke ne uplinjača.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "cetverotaktni-motor",
		area: "motoristika",
		term: "štiritaktni motor",
		definition:
			"Motor, ki cikel opravi v štirih taktih: sesanje, kompresija, ekspanzija in izpuh. Ročična gred pri tem naredi dva vrtljaja, motor pa ima ventile.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "dvotaktni-motor",
		area: "motoristika",
		term: "dvotaktni motor",
		definition:
			"Motor, ki vse opravi v dveh taktih, torej v enem vrtljaju. Namesto ventilov ima kanale v valju, bencinski pa se maže z mešanico olja in goriva.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "takt",
		area: "motoristika",
		term: "takt",
		definition:
			"Ena stopnja v ciklu motorja. Štiritaktni motor ima sesanje, kompresijo, ekspanzijo in izpuh, dvotaktni pa vse to opravi v dveh taktih.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ekspanzija",
		area: "motoristika",
		term: "ekspanzija",
		aka: ["delovni takt"],
		definition:
			"Tretji takt štiritaktnega motorja: zmes zgoreva, plini pa potiskajo bat navzdol. Samo ta takt daje moč.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "usis",
		area: "motoristika",
		term: "sesanje",
		definition:
			"Prvi takt štiritaktnega motorja: bat gre navzdol, sesalni ventil je odprt in vstopa zmes, pri dizlu pa samo zrak.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "kompresija",
		area: "motoristika",
		term: "kompresija",
		definition:
			"Drugi takt štiritaktnega motorja: oba ventila sta zaprta, bat pa gre navzgor in stisne zmes, pri dizlu čist zrak.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "ispuh",
		area: "motoristika",
		term: "izpuh",
		definition:
			"Četrti takt štiritaktnega motorja: izpušni ventil se odpre, bat pa gre navzgor in izrine pline.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "samozapaljenje",
		area: "motoristika",
		term: "samovžig",
		aka: ["samovžig goriva"],
		definition:
			"Način vžiga dizla: vbrizgano gorivo se samo vname v zraku, ki je s kompresijo močno segret, okoli 700 °C. Zato dizel ne potrebuje svečke.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "svjecica",
		area: "motoristika",
		term: "svečka",
		definition:
			"Del bencinskega motorja, ki z iskro vname zmes blizu zgornje mrtve lege. Dizel je nima. Če motor ne vžge, preveri, ali ni zamaščena.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasplinjac",
		area: "motoristika",
		term: "uplinjač",
		definition:
			"Del bencinskega motorja, ki meša zrak in gorivo v zmes. Dizelski motor ga nima.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "rasprskac",
		area: "motoristika",
		term: "šoba",
		aka: ["vbrizgalna šoba"],
		definition:
			"Del dizla, skozi katerega črpalka vbrizgava gorivo v valj kot drobno meglico. Dizel nima svečke, gorivo se samo vname v vročem zraku.",
		lesson: "vrste-motora-i-taktovi",
	},
	{
		id: "karter",
		area: "motoristika",
		term: "ohišje motorja (karter)",
		definition:
			"Prostor na dnu štiritaktnega motorja, v katerem stoji olje, oljna črpalka pa ga žene skozi kanale. Nivo olja preverjaš z merilno palčko.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjerna-sipka",
		area: "motoristika",
		term: "merilna palčka",
		definition:
			"Palčka, s katero preverjaš nivo olja v ohišju štiritaktnega motorja. Nivo olja preveri pred zagonom.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "podmazivanje",
		area: "motoristika",
		term: "mazanje",
		definition:
			"Olje zmanjšuje trenje med gibljivimi deli in odvaja del toplote. Dvotaktni bencinski se maže z mešanico, štiritaktni pa z oljem iz ohišja.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "mjesavina",
		area: "motoristika",
		term: "mešanica",
		aka: ["mešanica olja in goriva"],
		definition:
			"Gorivo, pomešano z oljem, s katerim se maže dvotaktni bencinski motor. Razmerje je odvisno od motorja.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "hladenje",
		area: "motoristika",
		term: "hlajenje",
		definition:
			"Odvajanje toplote iz motorja na tri načine: z zrakom, z morsko vodo neposredno ali s sladko vodo prek hladilnika. Brez hlajenja se motor pregreje.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "zracno-hladenje",
		area: "motoristika",
		term: "zračno hlajenje",
		definition:
			"Hlajenje, pri katerem ventilator in rebra na motorju odvajajo toploto. Preveri, da je ventilator prost.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "izravno-vodeno-hladenje",
		area: "motoristika",
		term: "neposredno vodno hlajenje",
		definition:
			"Morska voda teče skozi motor in izteče ven. Je ceneje in pogosteje kot posredno, vendar motor ni zaščiten pred soljo.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "neizravno-vodeno-hladenje",
		area: "motoristika",
		term: "posredno vodno hlajenje",
		definition:
			"Sladka voda kroži skozi motor, njo pa v hladilniku hladi morska voda. Motor je zaščiten pred soljo.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "usis-morske-vode",
		area: "motoristika",
		term: "sesalnik morske vode",
		definition:
			"Odprtina v trupu, skozi katero vstopa morska voda za hlajenje. Če se zamaši z vrečko ali algami, temperatura raste in kontrolnega curka ni.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "ventil-morske-vode",
		area: "motoristika",
		term: "ventil za morsko vodo",
		definition:
			"Ventil na trupu, skozi katerega vstopa morska voda za hlajenje. Odpri ga pred zagonom, po ugasnitvi pa ga je priporočljivo zapreti.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "impeler",
		area: "motoristika",
		term: "impeler",
		definition:
			"Gumijasto kolo črpalke za hladilno vodo. Ko se izrabi, temperatura raste in kontrolnega curka ni, zato ugasni motor in preveri sesalnik in impeler.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "hladnjak",
		area: "motoristika",
		term: "hladilnik",
		aka: ["toplotni izmenjevalnik"],
		definition:
			"Del posrednega hlajenja, v katerem morska voda hladi sladko vodo, ki kroži skozi motor.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "kontrolni-mlaz",
		area: "motoristika",
		term: "kontrolni curek",
		aka: ["curek hladilne vode"],
		definition:
			"Curek vode s strani izvenkrmnega motorja, ki kaže, da črpalka žene vodo skozi motor. Če ga ni, zmanjšaj plin in preveri sesalnik. Spremljaj tudi temperaturo, ker se motor lahko pregreje tudi s curkom.",
		lesson: "podmazivanje-i-hladenje",
	},
	{
		id: "manometar",
		area: "motoristika",
		term: "manometer",
		aka: ["merilnik tlaka olja"],
		definition:
			"Instrument, ki kaže tlak olja v motorju. Če tlak olja nenadoma pade, takoj ugasni motor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "termometar",
		area: "motoristika",
		term: "termometer",
		aka: ["merilnik temperature"],
		definition:
			"Instrument, ki meri temperaturo. Na motorju kaže temperaturo hladilne tekočine (in olja), v meteorologiji pa temperaturo zraka v °C.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "brojac-okretaja",
		area: "motoristika",
		term: "števec vrtljajev",
		aka: ["vrtljajmer"],
		definition:
			"Instrument na plošči, ki kaže število vrtljajev motorja na minuto. Dokler se motor ne segreje, ne vozi z visokim številom vrtljajev.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "nivokaz-goriva",
		area: "motoristika",
		term: "kazalnik goriva",
		definition:
			"Instrument, ki kaže, koliko goriva je v rezervoarju. Izplutij z dovolj goriva in rezervo.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "voltmetar",
		area: "motoristika",
		term: "voltmeter",
		definition:
			"Instrument, ki kaže napetost akumulatorja in polnjenja. Akumulator s šestimi celicami daje 12 V.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ampermetar",
		area: "motoristika",
		term: "ampermeter",
		definition:
			"Instrument, ki kaže jakost toka polnjenja ali porabe akumulatorja.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ler",
		area: "motoristika",
		term: "prosti tek (ler)",
		aka: ["nevtralni položaj"],
		definition:
			"Nevtralni položaj ročice menjalnika, v katerem motor ne poganja vijaka. Motor zaganjaš v prostem teku, pred ugasnitvijo pa ga za kratek čas pustiš delovati v prostem teku.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "prazni-hod",
		area: "motoristika",
		term: "prazni tek",
		aka: ["mirovanje motorja"],
		definition:
			"Počasno delovanje motorja z zmanjšanim plinom. Pri ugašanju zmanjšaj plin na prazni tek, motor za kratek čas pusti v prostem teku, nato ga ugasni.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "gas",
		area: "motoristika",
		term: "plin",
		definition:
			"Ročica, s katero povečaš ali zmanjšaš moč in število vrtljajev motorja. Pri pregrevanju ga najprej zmanjšaj na prazni tek.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "mjenjac",
		area: "motoristika",
		term: "menjalnik",
		definition:
			"Naprava, s čigar ročico izbereš smer vožnje. Pred zagonom motorja mora biti ročica v nevtralnem položaju, v prostem teku.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "zamasnjak",
		area: "motoristika",
		term: "vztrajnik",
		definition:
			"Težko kolo na motorju, ki z maso enakomerno vzdržuje vrtenje. Pri majhnem dizlu, ki se zaganja ročno, se uporablja skupaj z dekompresorjem.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "dekompresor",
		area: "motoristika",
		term: "dekompresor",
		aka: ["ročica za razbremenitev kompresije"],
		definition:
			"Ročica na majhnem dizlu, ki zmanjša kompresijo v valju, zato se motor ob zagonu laže vrti z roko. Uporablja se skupaj z vztrajnikom.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "elektropokretac",
		area: "motoristika",
		term: "elektrozaganjalnik",
		aka: ["starter"],
		definition:
			"Elektromotor, ki ob zagonu vrti motor, tok pa jemlje iz akumulatorja. Uporabljajo ga večji motorji in nekateri majhni izvenkrmni.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pokretanje-povlacenjem-uzeta",
		area: "motoristika",
		term: "zagon z vlečenjem vrvice",
		aka: ["vlečenje vrvice"],
		definition:
			"Način zagona majhnih izvenkrmnih motorjev: potegneš vrvico in motor se zavrti. Druga možnost je elektrozaganjalnik.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "sigurnosna-vrpca",
		area: "motoristika",
		term: "varnostna vrvica",
		aka: ["prekinjalo"],
		definition:
			"Vrvica, s katero se izvenkrmni motor prek prekinjala veže nate. Če padeš, se motor ugasne. Pripni jo nase pred zagonom.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "ventilator",
		area: "motoristika",
		term: "ventilator",
		aka: ["puhalo"],
		definition:
			"Puhalo, s katerim pred zagonom bencinskega motorja v zaprtem prostoru izpihaš bencinske pare. Pri zračnem hlajenju ventilator hladi motor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "benzinske-pare",
		area: "motoristika",
		term: "bencinske pare",
		aka: ["hlapi goriva"],
		definition:
			"Bencinske pare so težje od zraka, zbirajo se na dnu, iskra pa jih lahko vname. Zato pred zagonom bencinskega motorja v zaprtem prostoru najprej prezrači prostor.",
		lesson: "priprema-upucivanje-i-nadzor",
	},
	{
		id: "pregrijavanje",
		area: "motoristika",
		term: "pregrevanje",
		definition:
			"Stanje, v katerem temperatura motorja narašča tudi potem, ko zmanjšaš plin. Ugasni motor in poišči vzrok, na primer izrabljen impeler ali zamašen sesalnik.",
		lesson: "kvarovi-i-dijagnostika",
	},
	{
		id: "akumulator",
		area: "motoristika",
		term: "akumulator",
		aka: ["baterija"],
		definition:
			"Naprava, ki daje enosmerni tok za zagon motorja ter za VHF radio in luči. Celica ima 2 V, šest celic daje 12 V.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "elektrolit",
		area: "motoristika",
		term: "elektrolit",
		definition:
			"Tekočina v akumulatorju, pri svinčenem razredčena žveplova kislina. Stati mora približno 1 cm nad ploščami, razjeda pa kožo, oblačila in trup.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "istosmjerna-struja",
		area: "motoristika",
		term: "enosmerni tok",
		aka: ["istosmerni tok", "DC"],
		definition:
			"Električni tok, ki teče vedno v isti smeri, kakršnega daje akumulator. Na čolnu zaganja motor ter napaja VHF radio in luči.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "serijski-spoj",
		area: "motoristika",
		term: "zaporedna vezava",
		definition:
			"Vezava akumulatorjev plus na minus, pri kateri se napetost sešteva. Dva akumulatorja po 12 V in 100 Ah tako dasta 24 V in 100 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "paralelni-spoj",
		area: "motoristika",
		term: "vzporedna vezava",
		definition:
			"Vezava akumulatorjev plus na plus in minus na minus, pri kateri se seštevata kapaciteta in tok. Dva akumulatorja po 12 V in 100 Ah dasta 12 V in 200 Ah.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "minus-pol",
		area: "motoristika",
		term: "minus pol",
		aka: ["negativni pol"],
		definition:
			"Negativni pol akumulatorja. Pri odklapljanju ga odklopi prvega, pri priklapljanju zadnjega, da s ključem ne narediš kratkega stika.",
		lesson: "akumulator-i-instalacije",
	},
	{
		id: "brodske-instalacije",
		area: "motoristika",
		term: "ladijske inštalacije",
		definition:
			"Vse cevi in vodi na čolnu: električni vodi, dovod goriva, oljni vodi, hladilna voda, pitna in sanitarna voda ter cevovodi tankov za odpadke in kaljuže.",
		lesson: "akumulator-i-instalacije",
	},
];

export default terms;
