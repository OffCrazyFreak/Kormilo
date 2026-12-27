import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-042",
		area: "propisi",
		level: "common",
		prompt: "Kaj sta kategoriji A in B in kaj ti dovoljujeta?",
		reworded: true,
		answer:
			"Kategorija A (od 15 let): čoln za osebno uporabo, dolg do 7 m, z motorjem do 15 kW, na območjih IIIa, IIIb, IIIc in IV, torej največ 6 NM od obale.\nKategorija B (od 16 let): območji III in IV, torej do 12 NM od obale, in jahta do 18 m za osebno uporabo ali najem brez posadke. B vključuje vse, kar dovoljuje A.\nČoln z motorjem, močnejšim od 15 kW, lahko upravljaš šele pri 18 letih.",
		ref: "Teme 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-043",
		area: "propisi",
		level: "common",
		prompt: "Katere so meje območij plovbe in kako daleč so od obale?",
		reworded: true,
		answer:
			"I: vsa morja. II: do 20 NM od najbližje obale. III: do 12 NM. IIIa: do 6 NM. IIIb: do 3 NM. IIIc: do 1 NM. IV: pristanišča, zalivi, rečna ustja in reke, dokler so plovne z morja.\nRazdaljo merimo od najbližje obale kopnega ali otoka. 1 NM je 1852 m.",
		correction:
			"Danes se območja delijo po oddaljenosti od obale (NN 13/20, 37. člen).",
		ref: "Teme 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-044",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Katere vozle (pašnjak, moški vozel, zastavni vozel, osmica, vrzni vozel) moraš poznati in čemu so namenjeni?",
		reworded: true,
		answer:
			"Pašnjak: čvrsta zanka na koncu vrvi, ki se ne zategne. Uporabljaš jo za privez na bitvo in reševanje osebe.\nMoški vozel: poveže dve enako debeli vrvi.\nZastavni vozel: poveže dve različno debeli vrvi.\nOsmica: odebelitev na koncu, da vrv ne zdrsne skozi škripec ali luknjo.\nVrzni vozel: za hiter privez na steber, ograjo ali bitvo in za obešanje bokobranov. Za daljši privez ga zavaruj s še enim polvozlom.\nNa izpitu najpogosteje vežeš pašnjak.",
		ref: "Teme 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-045",
		area: "karte-navigacija",
		level: "common",
		prompt:
			"Kaj moraš znati na karti: položaj, kurz, azimut, razdalja in oznake?",
		reworded: true,
		answer:
			"Položaj: najprej širina (N), nato dolžina (E), na primer 43° 25,6' N, 16° 38,7' E. Dva načina: 1. Dva sočasna azimuta do dveh objektov. Položaj je v presečišču črt. 2. Premčni kot: objekt izmeriš pod kotom 45° od premca in nato še, ko je naravnost ob boku (90°). Prepluta pot med meritvama (pot = hitrost x čas) je enaka razdalji do objekta ob boku. Z radarjem dajeta položaj tudi azimut in razdalja do enega objekta.\nKurz je kot med severom in premcem, azimut pa kot med severom in objektom. Oba merimo od 0° do 360° v smeri urnega kazalca.\nKurz s karte: en trikotnik položi na črto kurza od začetne do ciljne točke. Pomikaj ga ob drugem, ne da ga obrneš, dokler rob ne gre skozi središče najbližje rože, in odčitaj kot ob robu rože. Da se ne zmotiš za 180°, si v središču rože predstavljaj premec, obrnjen v smer plovbe.\nPovratni kurz je kurz plus ali minus 180° (45° da 225°).\nEn krak šestila postavi na začetno točko, drugega na ciljno. Razmika ne spreminjaj in šestilo prenesi na skalo širine ob levem ali desnem robu karte, približno v višini poti. Odčitaj milje in kable.\nNikoli ne meri na skali dolžine, ker je minuta dolžine krajša od milje.\n1 NM meri 1852 m in je enaka 1 minuti širine, 1 kabel pa je desetina milje. Pot je hitrost krat čas, vozel pa je ena milja na uro.\nSvetilnik: zapis vsebuje barvo, ritem, periodo, višino in domet, na primer B C Bl(4) 10s 21m 15-10M. Pred spremembo kurza na karti preveri svoj položaj, meje sektorjev in nevarnosti.\nZnaki: vijugasta škrlatno rdeča (magenta) črta označuje kabel, črtkana črta v isti barvi z napisom (npr. Oil, Gas) cevovod. Nad njima je sidranje prepovedano. Črno pokončno sidro označuje sidrišče, prečrtano sidro prepoved sidranja, sidro in plamen v črtkanem okvirju v barvi magenta pa sidrišče za ladje z nevarnim tovorom. Dno označujejo črke M (blato), P (pesek), Š (prod), K (kamen), Šk (školjke), Hr (čer).\nSektor, v katerem se luč ne vidi, je označen s Pot (zatemnitev). Rdeči sektorji pokrivajo plitvine in čeri.\nMarina je jadrnica v krogu, pilotska postaja pa krog z navpično črto. Na kartah so tudi znaki za pristaniško kapitanijo, carinarnico, črpalko za gorivo in privezno bojo.",
		ref: "Teme 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-046",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Katere elektronske naprave (GPS, radar) uporabljaš in čemu so namenjene?",
		reworded: true,
		answer:
			"Radar meri azimut in razdaljo do objekta ter deluje v megli in temi.\nGlobinomer uporablja odmev ultrazvočnega impulza, ki se odbije od dna.\nMerilnik hitrosti meri hitrost skozi vodo, GPS pa hitrost čez dno.\nGPS (GNSS) ti neposredno poda položaj. Če odpove, moraš znati izračunati sešteti položaj iz kurza, hitrosti in časa od zadnje zanesljive točke.\nElektronske karte (ENC) posodabljaš tako kot papirnate.",
		ref: "Teme 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-047",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"Kaj moraš vedeti o sistemu IALA A: lateralne in kardinalne oznake, osamljena nevarnost, varne vode in posebne oznake?",
		reworded: true,
		answer:
			"Regija IALA A (Jadran): rdeče je levo, zeleno desno, gledano z morja proti pristanišču.\nLateralne: levo rdeča, valj in rdeča luč. Desno zelena, stožec s konico navzgor in zelena luč.\nKardinalne: črno-rumene z dvema črnima stožcema. N konici navzgor, S navzdol, E osnovi skupaj, W konici skupaj. Pluješ mimo po strani, po kateri ima oznaka ime. Bela luč hitro bliska, število bliskov pa sledi številčnici: E 3, S 6 in dolg, W 9, N neprekinjeno.\nOsamljena nevarnost: črno-rdeča, dve črni krogli, bela luč Fl(2).\nVarne vode: rdeče-bele navpične proge, rdeča krogla.\nPosebne oznake: rumene, rumeni X, rumena luč.\nNova nevarnost: modro-rumene proge, rumeni križ.",
		ref: "Teme 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-048",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Kako čoln prepoznaš po lučeh, ugotoviš, ali pluje, in s katere strani ga vidiš?",
		reworded: true,
		answer:
			"Luči beri v tem vrstnem redu: 1. Se plovilo premika? Zasidrano kaže samo belo krožno luč (od 50 m dve). 2. Kako ga vidiš: katere luči vidiš in iz katere smeri. 3. Kakšno plovilo je.\nJamborna luč je bela in sveti v loku 225°, krmna je bela in sveti v loku 135°, bočni svetita vsaka v loku 112,5°: desna zeleno, leva rdeče.\nOd spredaj vidiš jamborno, rdečo in zeleno. Z desnega boka jamborno in zeleno, z levega jamborno in rdečo, od zadaj pa samo krmno.\nČe vidiš obe bočni luči, plovilo pluje naravnost proti tebi. Če vidiš samo belo krmno luč, ga gledaš od zadaj.\nMotorni čoln, krajši od 7 m, z največjo hitrostjo do 7 vozlov sme imeti samo belo krožno luč (bočni, če je mogoče). Motorno plovilo pod 12 m sme imeti bočni in belo krožno, od 12 do manj kot 50 m jamborno, bočni in krmno, od 50 m naprej pa dve jamborni (zadnja višje).\nJadrnica na jadra ima bočni in krmno, brez jamborne. Pod 20 m sme imeti tribarvno svetilko na vrhu jambora. Po želji sme na vrh jambora dodati rdečo krožno nad zeleno krožno, toda brez tribarvne svetilke.\nRumena luč nad krmno pomeni, da plovilo nekaj vleče.\nKrožne luči druga nad drugo, od zgoraj navzdol: dve rdeči pomeni plovilo, ki ne more manevrirati, rdeča-bela-rdeča omejeno manevriranje, tri rdeče plovilo, omejeno z ugrezom, zelena-bela plovilo z vlečno mrežo, rdeča-bela ribiško plovilo, bela-rdeča pilotsko plovilo. Zasidrano plovilo ima belo krožno luč spredaj, od 50 m še eno zadaj in nižje. Nasedlo ima sidrne luči in dve rdeči krožni v navpičnici.\nVlačilec ima dve jamborni luči v navpičnici (tri, če je vleka daljša od 200 m), bočni, krmno in rumeno luč nad krmno.\nNasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		ref: "Teme 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-049",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Kaj pomenijo dnevni znaki (krogle in stožci)?",
		reworded: true,
		answer:
			"Vsi dnevni znaki so črni.\nEna krogla pomeni zasidrano plovilo, dve v navpičnici plovilo, ki ne more manevrirati, tri krogle pa nasedlo plovilo.\nKrogla, dvojni stožec, staknjen z osnovama, in krogla: omejena sposobnost manevriranja. Valj: omejeno z ugrezom.\nDva stožca, staknjena s konicama: ribolov. Stožec s konico navzdol: jadrnica na motor.\nDvojni stožec, staknjen z osnovama, na vlačilcu in vlečenem objektu: vleka, daljša od 200 m. Tri krogle (ena na vrhu jambora in dve ob straneh): ladja odstranjuje mine. Pilotsko plovilo podnevi izobesi zastavo H (belo-rdečo) po hrvaškem pravilniku o pilotaži. COLREG te zahteve nima.\nNasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		ref: "Teme 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-050",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Katere zvočne signale daješ in kateri veljajo ob zmanjšani vidljivosti?",
		reworded: true,
		answer:
			"Kratek signal traja približno 1 s, dolg 4 do 6 s.\nKo se plovila vidijo, 1 kratek signal pomeni, da spreminjam kurz v desno, 2 kratka v levo, 3 kratki, da uporabljam vzvratni pogon, 5 ali več kratkih pa, da ne razumem tvoje namere in bodi pozoren. En dolg naznanja prihod izza ovinka ali rta.\nOb zmanjšani vidljivosti se signali ponavljajo vsaj vsaki 2 minuti: motorno plovilo, ki se premika, da 1 dolg signal, motorno plovilo, ki stoji, 2 dolga. Jadrnica, ribiško plovilo, vlačilec, plovilo, ki ne more manevrirati, plovilo z omejenim manevriranjem ali ugrezom da dolg in 2 kratka signala.\nZasidrano plovilo zvoni približno 5 s vsaj enkrat na minuto. Nasedlo plovilo da 3 udarce zvona, zvoni in nato da še 3 udarce. Plovilo, krajše od 12 m, lahko izpusti te signale, vendar mora dati drug učinkovit zvočni signal v presledkih največ 2 minut.\nPrehitevanje v ozkem kanalu: 2 dolga in 1 kratek signal pomenijo, da želim mimo po tvoji desni, 2 dolga in 2 kratka pa po tvoji levi. Soglasje je dolg, kratek, dolg, kratek. Prehitevaj samo s soglasjem.\nPilotsko plovilo sme poleg svojega signala dati še 4 kratke.",
		ref: "Teme 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-051",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Kdo se komu umakne, ko se ladje srečajo, križajo ali prehitevajo?",
		reworded: true,
		answer:
			"Nasprotna kurza: obe motorni plovili zavijeta desno.\nKrižanje kurzov dveh motornih plovil: umakne se plovilo, ki ima drugo na desni. Zavije desno in gre za krmo drugega plovila. Plovilo s prednostjo ohrani kurz in hitrost.\nPrehitevanje: prehitevaš, ko se približuješ več kot 22,5° za prečnico, in takrat se vedno umikaš ti. Mimo lahko pluješ po kateri koli strani, vendar mu ne sekaj kurza pred premcem.\nPlovilo, ki izpluje iz pristanišča, ima prednost pred tistim, ki vpluje. V območju 1 NM od vhoda v pristanišče pa se plovila do 20 m umikajo večjim.\nVrstni red prednosti: plovilo, ki ne more manevrirati, in plovilo z omejeno sposobnostjo manevriranja, nato ribiško plovilo, jadrnica pod jadri in motorno plovilo. Motorno se umakne vsem pred sabo na seznamu.\nJadrnice: če imata veter v različna boka, se umakne tista, ki ima veter z leve. Če imata veter v isti bok, se umakne tista v privetrju.\nČe se plovilo, ki bi se moralo umakniti, ne umakne, plovilo s prednostjo da pet kratkih signalov. Če drugo še vedno ne ukrepa, lahko manevrira tudi samo. Ko drugo plovilo samo ne more preprečiti trčenja, mora ukrepati. Takrat ne zavije levo proti plovilu na svoji levi.",
		correction:
			"Velikost sama po sebi ne daje prednosti. Velja vrstni red iz odgovora. V ozkem kanalu ne oviraj velike ladje, ki lahko pluje samo po kanalu.",
		ref: "Teme 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-052",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt:
			"Kako pokličeš na pomoč in katere so službe za iskanje in reševanje (SAR)?",
		answer:
			"Vidni in zvočni signali: rdeča raketa s padalom ali bakla, oranžni dim, ogenj na čolnu, ki daje gost dim, počasno dvigovanje in spuščanje razširjenih rok, SOS s svetlobo ali zvokom, neprekinjeno trobljenje in streli vsako minuto.\nRadio: trikrat MAYDAY na kanalu 16. Z napravo DSC najprej pritisni tipko DISTRESS.\nTelefon: MRCC Rijeka 195, poleg tega 112 in kanal VHF 16.\nMRCC Rijeka vodi iskanje in reševanje na morju. Podcentri so pristaniške kapitanije v Puli, Reki, Senju, Zadru, Šibeniku, Splitu, Pločah in Dubrovniku. Nevarnost in onesnaženje sporoči z natančnim položajem in počakaj na navodila.",
		ref: "Teme 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-053",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Katero reševalno opremo imaš na čolnu?",
		reworded: true,
		answer:
			"Osebna sredstva: rešilni jopič, rešilni obroč, obleka in toplotna zaščita. Skupna sredstva: rešilni čoln in splav.\nZa vsako osebo na čolnu potrebuješ odobren rešilni jopič prave velikosti. Na območjih II in I mora imeti tudi piščalko in luč, enako pa velja za čoln, hitrejši od 20 vozlov, ki pluje ponoči.\nRešilni obroč je potreben od območja III naprej.",
		ref: "Teme 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-054",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Kaj narediš ob požaru, vdoru vode, nasedanju in človeku v morju (MOB)?",
		reworded: true,
		answer:
			"Požar: takoj gasi s prenosnim gasilnikom, ugasni motor ter zapri dovod goriva in plina. Čoln obrni tako, da veter nosi plamen in dim stran od ljudi. Curek usmeri v vznožje plamena. Goriva in elektrike ne gasi z vodo. Če ti ne uspe, nadeni rešilne jopiče, daj signal v sili in zapusti čoln po navodilu voditelja.\nVdor vode: odstranjuj vodo s črpalko ali vedrom in zamaši luknjo (s čepom, krpo ali blazino). Če čolna ne moreš rešiti, ga umakni s plovne poti in ga nasadi na primerno dno. Najprej poskrbi za ljudi.\nNasedanje: ne zapelji takoj s polnim plinom vzvratno. Najprej preveri dno, poškodbe in ali vdira voda.\nČlovek v morju (MOB): takoj obrni krmilo na stran padca, pokliči druge in vrzi rešilni obroč. Ena oseba ves čas kaže, kje je oseba v morju. Označi položaj, upočasni in se vrni v krogu. Približaj se počasi s premcem v veter in valove. Pred dvigom osebe daj motor v prosti tek ali ga ugasni. Če osebo izgubiš izpred oči, oddaj MAYDAY na kanalu 16 ali pokliči 195.",
		correction:
			"Človek v morju: če osebo izgubiš izpred oči ali je ne moreš dvigniti, takoj oddaj MAYDAY na kanalu 16 ali pokliči 195 (MRCC Rijeka).",
		ref: "Teme 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-055",
		area: "meteorologija",
		level: "common",
		prompt:
			"Kaj moraš vedeti o vetrovih in vremenskih pojavih: ciklonu, anticiklonu, kumulonimbusu, burji, jugu in tramontani?",
		reworded: true,
		answer:
			"N tramontana, NE burja, E levanat, SE jugo, S oštro, SW lebič, W ponente, NW maestral.\nVeter dobi ime po smeri, iz katere piha.\nBurja (NE): hladna in suha, s kopnega zapiha nenadoma in v sunkih (refulih), lahko doseže orkansko moč in je najnevarnejši veter na Jadranu. Napovedujejo jo bela kapa iz oblakov na obalnih gorah, suh in prozoren zrak ter naraščanje tlaka. Ob burji je gladina morja nižja (oseka). Takoj ko vidiš znake, se umakni v najbližje zavetje.\nJugo (SE): topel in vlažen, z morja piha enakomerno, postopoma se krepi in dviga velike dolge valove, ob njem pa pridejo oblaki in dež. Napovedujejo ga padanje tlaka, meglica na jugovzhodu in vse več oblakov. Ob jugu je gladina morja višja (plima).\nMaestral (NW): prijeten poletni veter, ki zapiha pred poldnevom, je najmočnejši zgodaj popoldne in slabi proti sončnemu zahodu. Redni maestral pomeni ustaljeno lepo vreme. Ponoči ga zamenja šibek burin s kopnega.\nNevera je kratka in močna poletna nevihta z zahoda z grmenjem. Prinese jo kumulonimbus. Ko na zahodu zagledaš visoke temne oblake, se umakni v najbližje pristanišče ali zaliv. Lebič (SW) razburka morje v pristaniščih, odprtih proti jugozahodu.\nAnticiklon pomeni visok tlak in lepo vreme. Ciklon pomeni nizek tlak in slabo vreme, veter pa kroži v nasprotni smeri urnega kazalca. Nenaden padec tlaka pomeni neurje.\nMegla je ob vidljivosti pod 1 km, meglica pa od 1 do 10 km.\nPlima in oseka nastajata zaradi privlačnosti Lune in Sonca. Na Jadranu je razlika do približno 1 m.\nNapoved: DHMZ in PMC Split. Pred izplutjem jo preveri pri pristaniški kapitaniji ali na meteo.hr, na morju pa poslušaj Rijeka, Split in Dubrovnik radio na VHF. Posneto poročilo za srednji Jadran se neprekinjeno ponavlja še na kanalu 67 (starejši priročniki navajajo približno vsakih deset minut).",
		ref: "Teme 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-056",
		area: "propisi",
		level: "B",
		prompt:
			"Katera pravila veljajo v pristaniščih in kakšna je pravna ureditev?",
		reworded: true,
		answer:
			"Red v pristanišču izvaja organ, ki upravlja pristanišče (pristaniška uprava, koncesionar). Nadzor izvaja pristaniška kapitanija.\nV pristanišču je prepovedano kopanje, plavanje in potapljanje (brez izjeme, tudi na pristopih do pristanišč in v kanalih, po katerih poteka plovba). Prepovedani so tudi varjenje, kurjenje ognja, privez na objekte za varnost plovbe in naprave, ki niso namenjene privezu, ter vrtenje propelerja zunaj potrebnega manevra (NN 72/21, 45. in 49. člen).\nGlisiranje je dovoljeno samo več kot 300 m od obale (NN 52/25, 50. člen).\nDobra praksa: gorivo natoči, ko se potniki izkrcajo. Ponovno jih vkrcaj, ko končaš.\nPlovila do 20 m se umikajo večjim v pristanišču in v območju do 1 NM od vhoda.\nDo 300 m od obale in v ozkih kanalih je največja hitrost 8 vozlov (NN 52/25).\nPravna ureditev (slika) se najverjetneje nanaša na morska območja iz Pomorskega zakonika. V uradnem izpitnem programu B jih ni, vendar jih je dobro poznati:\nNotranje morske vode zajemajo pristanišča, zalive in morje med črto nizke vode in ravno temeljno črto. Teritorialno morje je pas, širok 12 NM od temeljne črte. Hrvaška ima v njih suverenost.\nTuje plovilo sme neškodljivo prečkati teritorialno morje po najkrajši običajni poti, brez prekinitve in zamude. Ustavi se ali zasidra lahko samo zaradi redne plovbe, višje sile, stiske na morju ali pomoči drugim.\nGospodarski pas je morje od zunanje meje teritorialnega morja proti odprtemu morju, epikontinentalni pas pa morsko dno in podzemlje zunaj teritorialnega morja. Hrvaška ima v njih suverene pravice in jurisdikcijo.",
		ref: "Teme 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-057",
		area: "propisi",
		level: "B",
		prompt:
			"Katera pravila veljajo za plovbo ob obali ter v bližini plavalcev, potapljačev in vodnih skuterjev?",
		reworded: true,
		answer:
			"Najmanjša oddaljenost od obale: za plovilo, krajše od 15 m, 50 m, od 15 m do manj kot 30 m 150 m, 30 m in več pa 300 m. Obali se smeš približati pri vplutju v pristanišče ali izplutju iz njega, pri sidranju ali pristajanju ob obali ali če to zahteva potek plovne poti. Upočasni toliko, da lahko hitro in brez težav zaviješ in se ustaviš.\nGlisiranje je dovoljeno samo več kot 300 m od obale. Do 300 m od obale je največja hitrost 8 vozlov.\nNa urejenem kopališču plavaj znotraj ograde iz boj in vrvi. Na naravnem kopališču je splošna meja 100 m od obale. Dlje lahko plavaš, če značilnosti kopališča, na primer plitvine ali grebeni, onemogočajo plovbo. Luška kapitanija lahko zunaj te meje odobri tudi organizirano športno dejavnost. Če greš v vodo s plovila, se lahko kopaš tik ob njem, če je varno zasidrano, je propeler izključen in kopanje ne ogroža plovbe ali kopalcev (NN 72/21, 53. člen). Ne sidraj bliže kot 150 m od obale naravnega kopališča. Ob urejenem kopališču izberi sidrišče tako, da plovilo med obračanjem okoli sidra ves čas ostane vsaj 50 m od ograje. Od ograje urejenega kopališča med plovbo: 50 m za plovila pod 15 m, 100 m za plovila od 15 m do manj kot 30 m in hidroplane ter 300 m za plovila dolžine 30 m ali več. V pristaniščih, na pristopih do pristanišč in v plovnih kanalih so kopanje, plavanje in potapljanje prepovedani (NN 72/21, 49. člen).\nPotapljač na gladini vleče rumeno ali oranžno bojo velikosti najmanj 30 cm (NN 72/21, 51. člen). Mesto potapljanja označuje oranžna ali rdeča boja velikosti najmanj 30 cm ali potapljaška zastava (oranžna z belo diagonalo ali zastava A, NN 47/99, 4. člen). Upočasni in ohrani najmanj 50 m razdalje od oznake, ker je potapljač nekje pod vodo.\nVodni skuter je dovoljen samo na območju IIIc. Vsi na njem nosijo jopič in čelado ter varnostno zapestnico.",
		correction:
			"Danes velja NN 52/25: oddaljenost od obale je odvisna od dolžine plovila.",
		ref: "Teme 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-058",
		area: "propisi",
		level: "B",
		prompt:
			"Kaj moraš vedeti o državni zastavi, vpisu plovila, registraciji, pregledih, oznakah in imenu ter opremi?",
		reworded: true,
		answer:
			"Vpis je obvezen za čoln, daljši od 2,5 m, ali za čoln z motorjem, močnejšim od 5 kW. Kapitanija izda vpisni list. Vpisni list in potrdilo voditelja morata biti vedno na čolnu.\nOznaka: ST 123456 za osebni čoln, 123456 ST za gospodarski in RH 123456 ST za javni. Motor, močnejši od 15 kW, zahteva polico obveznega zavarovanja.\nPregledi: osnovni pred vpisom, redni (gospodarski in javni čolni vsaki 2 leti in na suhem vsaka 4 leta, osebni nad 7 m ali nad 15 kW vsakih 5 let, če imajo vsaj eno od naslednjega: stranišče, zaprto kuhinjo z vgrajeno plinsko napravo, izvedbo za večdnevno bivanje na morju, motor v podpalubju ali vgrajen rezervoar za bencin), izredni po nesreči, večjem popravilu ali predelavi, pri prehodu z osebne na gospodarsko uporabo, pri spremembi območja plovbe, ob utemeljenem dvomu o sposobnosti za plovbo in ob preloženem rednem pregledu. Čolni, starejši od 20 let, opravijo redni pregled na suhem.\nOprema je odvisna od namena in območja plovbe: sidro z vrvjo ali verigo, 3 privezne vrvi v dolžini čolna in najmanj 5 m, vlečna vrv v dolžini 4 dolžin čolna, vodoodporna svetilka in jopič za vsako osebo.\nDrugi odstavek 1003. člena Pomorskega zakonika določa globo, če hrvaški čoln zastave ne izobesi na predpisani način. Iz tega izhaja splošna obveznost izobešanja hrvaške zastave. Pravilnik za ladje in jahte opisuje krmni drog, gafelj pri jadrnicah in primere, ko mora biti zastava izobešena podnevi. V kolikšni meri pravila o mestu in urah veljajo za čolne, ni izrecno določeno.\nTuj čoln v hrvaških vodah izobesi zastavo svoje države in hrvaško, razen pri neškodljivem prehodu. Običaj je lastna zastava na krmi in hrvaška spredaj na dvignjenem mestu.\nSignalne zastave: toga zastava A (najmanj 1 m) na plovilu, ki opravlja potapljaška dela, in zastava H na pilotskem plovilu. Ob slovesnih priložnostih lahko čoln okrasiš z zastavami signalnega kodeksa.",
		correction:
			"Danes osnovni pregled velja samo pred vpisom v vpisnik. Prehod z osebne na gospodarsko uporabo ali sprememba območja plovbe sta razloga za izredni pregled (NN 13/20, Dodatek 12, točki 4.1 in 4.3).",
		ref: "Teme 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-059",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Kaj moraš vedeti o vrstah čolnov, stabilnosti, ugrezu, manevriranju in sidranju?",
		reworded: true,
		answer:
			"Vrste: pasara ima krmno zrcalo, gajeta je široka s koničastim premcem in krmo, guc je ožja gajeta, leut ima poudarjen kljun na premcu, batana pa ravno dno in ravno krmo.\nMere so dolžina, širina, višina in ugrez. Čoln je stabilen, če se sam vrne v raven položaj. Tovor zloži nizko, enakomerno in ga pritrdi.\nManevriranje: desnosučni propeler pri vzvratnem pogonu zanese krmo v levo, zato je lažje pristati z levim bokom. Pri vzvratni plovbi krmilo skoraj ne deluje. Približuj se počasi s premcem proti vetru ali toku. Za privez z bokom uporabi premčno in krmno vrv ter špring.\nSidranje: v lepem vremenu spusti verigo ali vrv v dolžini 3- do 4-kratnika navpične razdalje od dna do premčnega valja. Spusti več, če piha ali ostaneš čez noč. Najboljše dno sta blato in pesek.\nMasa glavnega in pomožnega sidra po pravilniku: 5 m 7 kg in 4 kg, 6 m 8 kg in 4 kg, 7 m 9 kg in 4 kg, 8 m 10 kg in 5 kg, 10 m 13 kg in 6 kg. Tradicionalno sidro mora biti 25 % težje.\nNeurje: vsi naj si nadenejo rešilne jopiče. Pritrdi tovor, zapri odprtine in upočasni. Valove sprejemaj poševno v premec, nikoli pravokotno. Izogibaj se valovom v bok. Ob znakih burje se takoj umakni v zavetje.",
		correction:
			"Maso sidra določa tabela v pravilniku (NN 13/20). Za čoln dolžine 7 m predpisuje glavno sidro mase 9 kg. Pravilo 1 kg na meter dolžine ne velja.",
		ref: "Teme 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-060",
		area: "motoristika",
		level: "B",
		prompt:
			"Kaj moraš vedeti o motorjih, napeljavi in akumulatorjih na plovilu?",
		reworded: true,
		answer:
			"Motorji: vgrajeni ali izvenkrmni, bencinski (Otto) ali dizelski, dvotaktni ali štiritaktni.\nAkumulator daje enosmerni tok. Celica ima 2 V, šest celic da 12 V. Zaporedna vezava sešteva napetost, vzporedna kapaciteto. Elektrolit je približno 1 cm nad ploščami in doliva se destilirana voda. Pri polnjenju nastaja eksploziven plin, zato zrači in se izogibaj iskram. Poleg svinčenih obstajajo jekleni, suhi zaprti in gelski akumulatorji.\nLadijska napeljava vključuje vse cevi in električne vode: električne vode, dovod goriva, oljne vode, hladilno vodo motorja, pitno in sanitarno vodo ter cevovode za odpadne rezervoarje in kalužo. Tla v motornem prostoru naj bodo iz protizdrsne pločevine. Vsak madež olja ali goriva takoj obriši.\nVarstvo morja: olja, goriva in smeti ne odlagaj v morje (MARPOL). Obvezna je posoda za odpadno olje. Odpadna voda teče v rezervoar, ki ga izprazniš v pristanišču.",
		correction:
			"Za čolne pravilnik (NN 13/20) prepoveduje izpuščanje olja, sanitarnih odpadnih vod in smeti na kateri koli razdalji. MARPOL dovoljuje samo zdrobljene ostanke hrane na razdalji 12 NM ali več.",
		ref: "Teme 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-061",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Kako uporabljaš napravo VHF in DSC: identifikacija, oddajna moč ter kanala 16 in 70?",
		reworded: true,
		answer:
			"Postaja ima oddajnik in sprejemnik, mikrofon s slušalko, anteno in enosmerno napajanje. Največja moč je 25 W, naprava pa mora omogočati preklop na 1 W. Ročne naprave imajo 1 do 5 W.\nFrekvenčno območje je od 156 do 174 MHz, kanali od 1 do 26 in od 60 do 88 ter med drugim 1027 in 1028. Kanal 16 je za stisko, varnost in klicanje. Kanal 70 je samo za DSC, brez govora. Hrvaška je v območju GMDSS A1: v dosegu obalne postaje VHF, s katero je mogoče stalno alarmiranje DSC. Klic DSC nosi devetmestni MMSI. Prve tri števke pomenijo državo (238 za Hrvaško). Klicni znak čolna je 9A in štiri števke, na primer 9A2817.\nKlic na kanalu 16 traja največ eno minuto, nato preidi na delovni kanal. Kapitanijo poslušaj na 10, marine na 17, pristaniške uprave na 09 in pilote na 12.\nSimpleks: oddajanje in sprejem na isti frekvenci. Govorita izmenično, besedo predaš s Prijem (OVER). Zveza med plovili je vedno simpleksna. Dupleks: dve frekvenci, pogovor kot po telefonu za zvezo z obalno postajo (na primer kanal 23 Split radio).\nIzbira klica: MAYDAY, ko so ljudje ali plovilo neposredno življenjsko ogroženi. PAN PAN, ko je težava resna, brez neposredne življenjske nevarnosti (okvara motorja, poškodba). SECURITE za opozorilo pred nevarnostjo za plovbo. MAYDAY RELAY, ko sporočaš stisko drugega plovila, ki se samo ne more oglasiti. Rutinski klic za vse drugo.\nČrke črkuj po mednarodni tabeli (Alfa, Bravo, Charlie ...).",
		ref: "Teme 21",
		source: "qa-doc-question",
	},
];

export default translation;
