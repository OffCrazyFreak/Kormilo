import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-085",
		area: "motoristika",
		level: "B",
		prompt:
			"Vrste motorjev (pojasni razlike med dvotaktnim in štiritaktnim ter med bencinskim in dizelskim)",
		answer:
			"Po namestitvi ločimo vgrajene in izvenkrmne, po delovanju pa dvotaktne in štiritaktne motorje.\nPri bencinskem (Ottovem) motorju zmes zraka in goriva nastane v uplinjaču ali pri vbrizgavanju, vžge pa jo iskra svečke. Dizelski motor vsesa samo zrak in ga stisne, da se segreje. Vbrizgalna šoba vbrizga gorivo, ki se vžge samo. Dizelski motor nima svečke ali uplinjača.\nŠtiritaktni motor ima ventile. En cikel traja štiri takte in dva vrtljaja gredi. Dvotaktni motor ima kanale v valju namesto ventilov. En cikel traja dva takta in en vrtljaj.",
		ref: "Vaja 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-086",
		area: "motoristika",
		level: "B",
		prompt: "Kateri so takti štiritaktnega motorja?",
		reworded: true,
		answer:
			"1. Sesanje: bat se pomakne navzdol, sesalni ventil je odprt in vstopi zmes (pri dizelskem motorju zrak).\n2. Kompresija: oba ventila sta zaprta, bat se pomika navzgor in stiska zmes oziroma zrak.\n3. Ekspanzija (delovni takt): zmes zgori in plini potisnejo bat navzdol. Samo ta takt daje moč.\n4. Izpuh: izpušni ventil se odpre, bat se pomika navzgor in izrine pline.",
		ref: "Vaja 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "Kako se maže motor?",
		reworded: true,
		answer:
			"Dvotaktni bencinski motor: olje je v mešanici z gorivom. Razmerje je v navodilih proizvajalca.\nŠtiritaktni motor: olje je v oljnem koritu. Oljna črpalka ga potiska skozi kanale, raven pa preveriš z merilno palico.\nČe tlak olja nenadoma pade, takoj ugasni motor.",
		ref: "Vaja 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-088",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Kdo se komu umakne ob srečanju jadrnice in vlačilca, na privetrni in zavetrni strani ter pri plovilu na desnem boku?",
		reworded: true,
		answer:
			"Vlačilec, ki je omejen pri manevriranju (luči rdeča, bela, rdeča), ima prednost pred jadrnico. Jadrnica se zato umakne.\nDve jadrnici: če dobivata veter na različna boka, se umakne tista, ki dobiva veter z leve. Če dobivata veter na isti bok, se umakne tista na privetrni strani (bliže vetru). Stran vetra določiš po glavnem jadru: veter prihaja z nasprotne strani od tiste, na kateri je glavno jadro.\nKrižanje smeri dveh motornih plovil: umakne se plovilo, ki drugo vidi na desni strani. Nasprotna smer: obe plovili zavijeta v desno.\nPlovilo, ki izpluje iz pristanišča, ima prednost pred plovilom, ki vpluje. V območju 1 NM od vhoda v pristanišče pa se plovila do 20 m vseeno umikajo večjim plovilom.",
		ref: "Vaja 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Kako gasiš različne vrste požarov?",
		reworded: true,
		answer:
			"Gasi takoj, najprej s prenosnim gasilnikom. Gasilniki uporabljajo prah, peno ali CO2. Za majhen čoln je najpogosteje najprimernejši prah. Priročna sredstva so pesek, odeja ali mokra tkanina, s katero prekriješ plamen. Na gasilniku piše, za katere vrste požarov je primeren in do kdaj velja.\nGorečega goriva ali olja ne gasi z vodo, saj ju voda raznese. Z vodo ne gasi električne napeljave pod napetostjo.\nCurek usmeri v vznožje plamenov. Če gori motorni prostor, pokrova ne odpiraj na stežaj, ker s tem dovajaš zrak.",
		ref: "Vaja 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Katero opremo moraš imeti na čolnu, dolgem 7 m ali več?",
		reworded: true,
		answer:
			"Veljavni pravilnik (NN 13/20 in NN 52/20) določa opremo po območju plovbe. Čoln dolžine 7 m nosi enako opremo kot krajši čoln na istem območju. Od dolžine so odvisni masa sidra (pri 7 m: glavno 9 kg, pomožno 4 kg), dolžina vlečne vrvi (4 dolžine čolna) in bitve (pri dolžini nad 6 m tudi na krmi).\nPovsod: sidro z vrvjo ali verigo, 3 privezne vrvi v dolžini čolna in vsaj 5 m, vlečna vrv, vodotesna svetilka, vžigalice ali vžigalnik, vedro z zajemalko, posoda za odpadke, navigacijske luči ponoči in rešilni jopič za vsako osebo. Pri vgrajenem motorju tudi posoda za odpadno olje in vpojno sredstvo. Čoln z bivalnim prostorom potrebuje prenosni gasilnik z najmanj 1 kg prahu, 3 kg CO2 ali 1,8 l pene. Odprt čoln z izvenkrmnim bencinskim motorjem nad 25 kW na krmnem zrcalu in s prenosnim rezervoarjem na prostem potrebuje na vseh območjih gasilnik z najmanj 2 kg prahu, 5 kg CO2 ali 1,8 l pene.\nZa območje III (do 12 NM, tvoja kategorija B) še: komplet prve pomoči, rezervno sidro, sredstvo za zvočno signalizacijo, krmiljenje v sili (jadrnica ali en vgrajen motor), rešilni obroč, GNSS, osvetljen kompas, daljnogled, posodobljene karte, pribor za delo na karti, Peljar za male brodove in seznam luči in signalov v megli. Čoln z največjo hitrostjo nad 20 vozlov potrebuje radarski reflektor na območjih od IIIc do I. Zaradi varnosti ga imej na čolnu na vsakem območju, kadar pluješ ponoči ali ob zmanjšani vidljivosti.\nPri meji 7 m se spremeni še to: kategorija A dovoljuje samo čolne do 7 m in 15 kW. Čoln za osebno uporabo, daljši od 7 m ali močnejši od 15 kW, ima redni pregled vsakih 5 let, če ima vsaj eno od naslednjega: stranišče, zaprto kuhinjo z vgrajeno plinsko napravo, izvedbo za večdnevno bivanje na morju, motor v podpalubju ali vgrajen rezervoar za bencin.",
		ref: "Vaja 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt: "Katere merilnike imaš na armaturni plošči in kaj kažejo?",
		reworded: true,
		answer:
			"Manometer kaže tlak olja, termometer temperaturo hladilne tekočine (in olja), merilnik vrtljajev število vrtljajev na minuto, voltmeter napetost akumulatorja in polnjenja, ampermeter jakost polnilnega toka ali porabe, merilnik ravni goriva pa količino goriva.\nMotor spremljaš tudi po zvoku (spremembe zvoka), z opazovanjem (dim in kontrolni curek) in z dotikom vode na iztoku.\nObičajna temperatura je približno 60 do 80 °C, tlak olja pa okoli 3 bare, odvisno od motorja.",
		ref: "Vaja 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt: "Kaj storiš, ko se motor pregreva?",
		answer:
			"Zmanjšaj plin na prosti tek, spremljaj temperaturo in preveri dovod morske vode. Preveri, ali je ventil morske vode odprt, pri izvenkrmnem motorju pa, ali s strani ohišja teče kontrolni curek.\nČe voda ne izteka (curka ni), temperatura še vedno narašča ali opozorilo o pregrevanju ne preneha, motor ugasni in poišči vzrok. Pogosto je kriv obrabljen rotor črpalke ali zamašen dovod morske vode (vrečka, alge).\nMotor se lahko pregreva tudi ob stalnem kontrolnem curku. Če tlak olja nenadoma pade, motor takoj ugasni.",
		ref: "Vaja 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Kako vidiš luči čolna od spredaj in od strani v različnih kombinacijah?",
		reworded: true,
		answer:
			"Jamborna luč je bela in sveti v loku 225°, krmna je bela in sveti v loku 135°, bočni pa svetita vsaka v loku 112,5°: desna zeleno, leva rdeče.\nOd spredaj vidiš jamborno, rdečo in zeleno luč. Z desnega boka vidiš jamborno in zeleno, z levega jamborno in rdečo, od zadaj pa samo krmno.\nČe vidiš obe bočni luči, plovilo pluje naravnost proti tebi. Če vidiš samo belo krmno luč, ga gledaš od zadaj.\nMotorni čoln, krajši od 7 m, katerega največja hitrost je do 7 vozlov, sme kazati samo belo krožno luč (in bočni, če je mogoče). Motorno plovilo, krajše od 12 m, sme kazati bočni in belo krožno luč. Plovilo od 12 do manj kot 50 m kaže jamborno, bočni in krmno luč. Od 50 m naprej kaže dve jamborni luči (zadnja je višje).\nJadrnica na jadra kaže bočni in krmno luč brez jamborne. Če je krajša od 20 m, sme uporabiti tribarvno luč na vrhu jambora. Na vrhu jambora sme dodati rdečo krožno luč nad zeleno, vendar ju ne sme uporabljati skupaj s tribarvno.\nRumena luč nad krmno pomeni, da plovilo nekaj vleče.\nKrožne luči v navpični vrsti, od zgoraj navzdol: dve rdeči pomeni plovilo, nesposobno za manevriranje, rdeča-bela-rdeča plovilo z omejeno sposobnostjo manevriranja, tri rdeče plovilo, omejeno zaradi ugreza, zelena-bela kočarico, rdeča-bela ribiško plovilo in bela-rdeča pilotsko plovilo. Zasidrano plovilo kaže spredaj belo krožno luč, od 50 m naprej pa tudi drugo, nižjo belo luč zadaj. Nasedlo plovilo kaže sidrne luči in dve rdeči krožni luči v navpični vrsti.\nVlačilec kaže dve jamborni luči v navpični vrsti (tri, če je vleka daljša od 200 m), bočni, krmno in rumeno luč nad krmno.\nNasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		ref: "Vaja 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Odčitaj položaj plovila.",
		answer:
			"Položaj zapišeš z dvema vrednostma: najprej geografsko širino (N), nato dolžino (E), na primer 43° 25,6' N, 16° 38,7' E. Stopinja ima 60 minut, minute pa zapišeš z eno decimalko.\nLestvica širine je ob levem in desnem robu karte, lestvica dolžine pa ob zgornjem in spodnjem robu.",
		ref: "Vaja 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Odčitaj kurz plovila.",
		answer:
			"Kurz je kot med severom in premcem, azimut pa kot med severom in objektom. Oba meriš od 0° do 360° v smeri urnega kazalca.\nKurz s karte: en trikotnik položi na črto kurza od izhodišča do cilja. Ob drugem ga brez vrtenja pomakni, dokler njegov rob ne gre skozi središče najbližje kompasne rože. Nato na robu rože odčitaj kot. Da se ne zmotiš za 180°, si v središču rože predstavljaj premec, obrnjen v smer plovbe.\nPovratni kurz je kurz plus ali minus 180° (45° da 225°).",
		ref: "Vaja 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-096",
		area: "karte-navigacija",
		level: "common",
		prompt: "Izmeri razdaljo.",
		answer:
			"En krak šestila postavi na izhodišče, drugega na cilj. Razmika ne spreminjaj. Šestilo prenesi na lestvico širine ob levem ali desnem robu karte, približno v višini poti. Odčitaj milje in kable.\nNa lestvici dolžine nikoli ne meri, ker je minuta dolžine krajša od milje.\n1 NM meri 1852 m in je enaka 1 minuti širine, 1 kabel pa je desetina milje. Pot je hitrost krat čas. Vozel je ena navtična milja na uro.",
		ref: "Vaja 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-097",
		area: "plovne-oznake",
		level: "B",
		prompt: "Preberi oznako luči.",
		answer:
			"Vrstni red zapisa: barva, ritem, perioda (s), višina (m) in doseg (M). Barve: B bela, C rdeča, Z zelena, Ž rumena.\nFl (Bl) pomeni blisk, Oc (Pk) prekinjajočo se luč, Iso (Izo) enako trajanje svetlobe in teme, LFl (DBl) dolg blisk z najmanj 2 s, Q (K) hitre in VQ (VK) zelo hitre bliske.\nPrimer: B C Bl(4) 10s 21m 15-10M pomeni belo in rdečo luč, skupine štirih bliskov vsakih 10 s, višino 21 m nad morjem, doseg bele luči 15 milj in rdeče 10 milj.\nBeli sektor pogosto označuje varen dostop, vendar ne zagotavlja varne plovbe po vsej dolžini. Pred spremembo kurza na karti preveri svoj položaj, meje sektorjev in nevarnosti. Pot je zatemnjen sektor, kjer luči ne vidiš.",
		ref: "Vaja 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Kje smejo sidrati ladje z nevarnim tovorom in kako je to označeno?",
		reworded: true,
		answer:
			"Sidrišče za ladje z nevarnim tovorom je na karti označeno s sidrom v črtkanem okvirju. Pokončno črno sidro označuje sidrišče za vse druge ladje, prečrtano sidro pa prepoved sidranja.\nNa obali na obeh koncih podmorskega kabla ali cevovoda stoji bela tabla z obrnjenim črnim sidrom, ki pomeni prepoved sidranja. Ne sidraj nad kabli in cevovodi ali na plovnih poteh.\nSidrišča za ladje z nevarnim tovorom navaja tudi Peljar. Predpis za čolne v bližini takega sidrišča ne določa posebnih pravil. Sidraj kot običajno: v lepem vremenu spusti verigo, dolgo 3- do 4-kratnik navpične razdalje od dna do premčnega valja.",
		ref: "Vaja 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt: "Kako so videti kardinalne oznake in katere bliske oddajajo?",
		reworded: true,
		answer:
			"Kardinalna oznaka stoji ob nevarnosti in pove, na kateri strani je varna voda. Ime pove stran prehoda: severno oznako obpluješ po severni strani.\nSever: oba stožca z vrhom navzgor, črna nad rumeno; neprekinjen niz belih bliskov (Q ali VQ).\nVzhod: stožca se stikata z osnovama, rumeni pas med črnima; 3 bliski (VQ(3) 5s ali Q(3) 10s).\nJug: oba stožca z vrhom navzdol, rumena nad črno; 6 bliskov in dolg blisk (VQ(6)+LFl 10s ali Q(6)+LFl 15s).\nZahod: stožca se stikata z vrhovoma, črni pas med rumenima; 9 bliskov (VQ(9) 10s ali Q(9) 15s).\nVrhovi stožcev kažejo proti črni barvi. Število bliskov si zapomni po uri: 3, 6, 9, sever pa je na 12.",
		ref: "Vaja 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt: "Kakšni so jugo, burja in maestral ter kako jih prepoznaš?",
		reworded: true,
		answer:
			"Burja (NE): hladna in suha. Piha s kopnega, hitro in v sunkih (refule). Lahko doseže orkansko moč in je najnevarnejši veter na Jadranu. Napovedujejo jo bela oblačna kapa na obalnih gorah, suh in jasen zrak ter naraščanje tlaka. Ob teh znakih takoj poišči najbližje zavetje.\nJugo (SE): topel in vlažen. Piha z morja enakomerno, postopoma se krepi in dviga visoke, dolge valove, ob tem pa prinaša oblake in dež. Napovedujejo ga padanje tlaka, meglica na jugovzhodu in več oblakov.\nMaestral (NW): prijeten poletni veter. Začne pihati pred poldnevom, najmočnejši je zgodaj popoldne in proti sončnemu zahodu oslabi. Reden maestral pomeni ustaljeno lepo vreme. Ponoči ga nadomesti šibek burin s kopnega.\nGladina morja: pri burji je nižja (oseka), pri jugu višja (plima).",
		ref: "Vaja 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Kako se spopadeš z bočnimi valovi pri vplutju v pristanišče ali marino?",
		reworded: true,
		answer:
			"Tudi pri vplutju v pristanišče prepreči, da bi veter in valovi udarjali v bok. Bočni val namreč majhen čoln najlažje nagne in prevrne. Sprejemaj ju poševno v premec, nikoli naravnost.\nČe je vhod obrnjen bočno na valove, ne pluj naravnost, ampak cikcak (bordižanje), da valove ves čas sprejemaš poševno.\nV pristanišče vpluj in iz njega izpluj z najmanjšo varno hitrostjo. Pazi na plavajoče vrvi, ki se lahko ovijejo okoli propelerja. Če motor odpove, plavajoče sidro drži premec proti valovom.\nPraktični nasvet zunaj izpitne snovi: pripravi bokobrane in vrvi pred vhodom, počakaj na zatišje med nizi večjih valov in ohranjaj hitrost, pri kateri čoln uboga krmilo.",
		ref: "Vaja 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Zaveži bowline (pašnjak) in sidrni vozel.",
		answer:
			"Bowline (pašnjak) je trdna zanka na koncu vrvi, ki se ne zategne. Uporablja se za privez na bitvo in reševanje osebe.\nNa stoječem delu naredi majhno zanko. Prosti konec potegni skozi zanko od spodaj, okoli stoječega dela zadaj in nazaj skozi isto zanko ter zategni. Za pomnjenje: zajec pride iz luknje, obkroži drevo in se vrne v luknjo.\nS sidrnim vozlom privežeš vrv na obroč sidra ali škopec sidrne verige:\n1. Prosti konec dvakrat potegni skozi obroč sidra ali škopec verige. Drugi ovoj pusti malo ohlapen.\n2. Konec položi čez stoječi del in ga potegni pod oba ovoja. To je prvi polvozel.\n3. Konec znova ovij okoli stoječega dela in ga potegni skozi pravkar narejeno zanko. To je drugi polvozel.\n4. Zategni in konec priveži k stoječemu delu s tanko vrvjo, saj sidra ne odvezuješ vsak dan.\nOba vozla vadi s pravo vrvjo, da ti postanejo gibi domači.",
		ref: "Vaja 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Črkuj svoje ime.",
		answer:
			"Kadar je zveza slaba ali je beseda težko razumljiva, vsako črko nadomestiš z besedo iz mednarodne preglednice. Ne uporabljaj izmišljenih besed.\nA Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nČrk Č, Ć, Đ, Š in Ž v preglednici ni. Črkuj osnovno črko in po potrebi povej, da ima diakritično znamenje. Številke: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (v vprašanjih pogosto piše samo prvi del, na primer nada, una, biso).\nPrimer: Galeb je Golf, Alfa, Lima, Echo, Bravo. Govori počasi in razločno.",
		ref: "Vaja 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Oddaj sporočilo SECURITE.",
		answer:
			"SECURITE je varnostno opozorilo pred nevarnostjo za plovbo, na primer pred plavajočim deblom ali ugaslo lučjo.\nNapoved oddaš na kanalu 16: trikrat SECURITE, trikrat vsem postajam, tukaj in trikrat ime čolna, nato poveš, na katerem delovnem kanalu oddaš obvestilo.\nNa tem delovnem kanalu poveš, kaj si opazil, kje (položaj) in kdaj, ter zaključiš z besedo Konec.",
		ref: "Vaja 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "Kateri so deli radijske postaje?",
		reworded: true,
		answer:
			"Ladijska postaja VHF ima štiri dele: oddajnik in sprejemnik (oddaja in sprejema), mikrotelefon (slušalka, mikrofon in tipka za govor), anteno in vir napajanja (enosmerni tok, običajno 12 V akumulator).\nGlavni upravljalni elementi: Volume (vklopi napravo in nastavlja glasnost), Squelch (duši šum, obrni ga le toliko, da šum izgine), Dual watch (poslušaš kanal 16 in še enega), rdeča tipka 16, tipka 1/25 W za moč in PTT na mikrofonu.\nPaličasta antena oddaja in sprejema v vseh smereh. Namesti jo čim višje, postajo pa na dosegu roke z mesta krmarjenja. Delovanja nikoli ne preverjaj na kanalu 16.\nZa postajo potrebuješ dovoljenje za radijsko postajo na plovilu (izda ga HAKOM) in radijski dnevnik, ki ga pred prvo uporabo overi pristaniška kapitanija.",
		ref: "Vaja 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Katere kanale uporabljajo obalne radijske postaje (ORP), marine in pristaniške kapitanije ter kdaj dežurajo?",
		reworded: true,
		answer:
			"Obalne radijske postaje (Rijeka radio, Split radio, Dubrovnik radio) neprekinjeno poslušajo kanal 16. Split radio oddaja radijske oglase in napoved na kanalih 07, 21, 23, 28, 81 in 84 štirikrat na dan, ob 05:45, 12:45, 19:45 in 00:45 UTC (krajevni čas je pozimi eno uro, poleti pa dve uri pozneje). Posneto poročilo za srednji Jadran se neprekinjeno ponavlja na kanalu 67 v hrvaščini, angleščini, nemščini in italijanščini. Starejši priročniki navajajo ponovitev na približno deset minut.\nPristaniška kapitanija: kanal 10, neprekinjeno (24 h). Izpostava kapitanije: kanal 10, med delovnim časom.\nMarine in manjša pristanišča: kanal 17, neprekinjeno, moč do 1 W.\nPristaniške uprave (pristaniški operativni center): kanal 09, neprekinjeno. Pomorski piloti: kanal 12, med dežurstvom.",
		ref: "Vaja 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "Kaj je DSC in kako ga uporabljaš?",
		reworded: true,
		answer:
			"GMDSS je svetovni pomorski sistem za stisko in varnost. Hrvaško morje je v območju A1, zato zadostuje VHF.\nDSC (digitalno selektivno klicanje) pošlje kratko digitalno sporočilo na kanalu 70. Vsaka postaja ima svojo devetmestno številko MMSI. Prve tri števke označujejo državo (238 za Hrvaško). Vrste klicev: Distress, Urgency, Safety, Routine in Ship's business.\nV sili dvigni pokrov tipke DISTRESS in po potrebi izberi vrsto nevarnosti. Tipko drži nekaj sekund, nato na kanalu 16 takoj z glasom oddaj MAYDAY.\nLažni alarm takoj prekliči na kanalu 16: sporoči ime, klicni znak in MMSI.\nOb sprejemu klica DSC se oglasi alarm. Poglej zaslon: redni posamični klic potrdi prek DSC in preklopi na predlagani kanal. Na klic DSC v sili se oglasi na kanalu 16. V obalnem morju se na klic DSC v sili prve odzovejo obalne postaje.",
		ref: "Vaja 23",
		source: "qa-doc-question",
	},
];

export default translation;
