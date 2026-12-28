import type { IStudyCard } from "@/content/types";

const translation: IStudyCard[] = [
	{
		id: "qa-062",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Katere luči kaže ladja ponoči?",
		reworded: true,
		answer:
			"Jamborna luč je bela in sveti v loku 225°, krmna je bela in sveti v loku 135°, bočni pa svetita vsaka v loku 112,5°: desna zeleno, leva rdeče.\nOd spredaj vidiš jamborno, rdečo in zeleno. Z desnega boka jamborno in zeleno, z levega jamborno in rdečo, od zadaj pa samo krmno.\nČe vidiš obe bočni luči, plovilo pluje naravnost proti tebi. Če vidiš samo belo krmno luč, ga gledaš od zadaj.\nMotorni čoln, krajši od 7 m, z največjo hitrostjo do 7 vozlov sme imeti samo belo krožno luč (bočni, če je mogoče). Motorno plovilo pod 12 m sme imeti bočni in belo krožno, od 12 do manj kot 50 m jamborno, bočni in krmno, od 50 m naprej pa dve jamborni (zadnja višje).\nJadrnica na jadra ima bočni in krmno, brez jamborne. Pod 20 m sme imeti tribarvno svetilko na vrhu jambora.\nRumena luč nad krmno pomeni, da plovilo nekaj vleče.\nKrožne luči druga nad drugo, od zgoraj navzdol: dve rdeči pomeni plovilo, ki ne more manevrirati, rdeča-bela-rdeča omejeno manevriranje, tri rdeče plovilo, omejeno z ugrezom, zelena-bela plovilo z vlečno mrežo, rdeča-bela ribiško plovilo, bela-rdeča pilotsko plovilo. Zasidrano plovilo ima belo krožno luč spredaj, od 50 m še eno zadaj in nižje. Nasedlo plovilo ima sidrne luči in dve rdeči krožni v navpičnici.\nVlačilec ima dve jamborni luči v navpičnici (tri, če je vleka daljša od 200 m), bočni, krmno in rumeno luč nad krmno.\nNasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		ref: "Ustni izpit 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-063",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Kako se izogneš trčenju na morju in kdo ima prednost: jadrnica, ladja ali vlačilec?",
		reworded: true,
		answer:
			"Vrstni red prednosti: plovilo, ki ne more manevrirati, in plovilo z omejeno sposobnostjo manevriranja, nato ribiško plovilo med ribolovom, jadrnica pod jadri in motorno plovilo. Motorno plovilo se umakne vsem pred sabo na seznamu.\nVlačilec ima dve jamborni luči v navpičnici in rumeno luč nad krmno. Ko zaradi vleke ne more manevrirati, kaže rdečo, belo in rdečo luč (omejeno manevriranje). Takrat se mu umaknejo ribiško plovilo, jadrnica in motorno plovilo.\nMotorno plovilo se umakne jadrnici pod jadri, razen če jadrnica prehiteva.\nPlovila, omejenega z ugrezom (tri rdeče luči ali valj), ne smeš ovirati.\nKrižanje dveh motornih plovil: umakne se plovilo, ki ima drugo na desni. Nasprotna kurza: obe zavijeta desno. Prehitevanje: umakne se plovilo, ki prehiteva.\nDve jadrnici: če imata veter v različna boka, se umakne tista, ki ima veter z leve. Če imata veter v isti bok, se umakne tista v privetrju.\nPlovilo, ki izpluje iz pristanišča, ima prednost pred tistim, ki vpluje. V območju 1 NM od vhoda v pristanišče pa se plovila do 20 m umikajo večjim.",
		ref: "Ustni izpit 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-064",
		area: "propisi",
		level: "B",
		prompt: "Kako blizu se smeš približati obali?",
		answer:
			"Pri običajni plovbi ohranjaj od obale vsaj 50 m s plovilom, krajšim od 15 m, 150 m s plovilom od 15 do manj kot 30 m in 300 m s plovilom dolžine 30 m ali več.\nGlisiranje je dovoljeno samo več kot 300 m od obale. Ob ogradi urejenega kopališča plovilo, krajše od 15 m, ohranja 50 m razdalje. Sidranje manj kot 150 m od naravnega kopališča je prepovedano.\nObali se smeš približati pri vplutju v pristanišče ali izplutju iz njega, pri sidranju ali pristajanju ob obali ali če to zahteva potek plovne poti. Upočasni toliko, da lahko hitro in brez težav zaviješ in se ustaviš. Do 300 m od obale je največja hitrost 8 vozlov.",
		correction:
			"Danes velja NN 52/25. Oddaljenost od obale je odvisna od dolžine plovila. Do 300 m od obale je največja hitrost 8 vozlov.",
		ref: "Ustni izpit 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-065",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kaj pomeni oznaka s sidrom, narisanim na glavo?",
		answer:
			"Na obali stoji bela tabla s črnim sidrom, obrnjenim na glavo, na vsakem koncu podmorske napeljave (kabla ali cevovoda). Označuje prepoved sidranja.\nNa karti isto pomenita vijugasta črta v barvi magenta (kabel) in črtkana črta v tej barvi z napisom (cevovod). Nad njima sta prepovedana sidranje in ribolov z vlečno mrežo.\nDrugi znaki s sidrom na karti: črno pokončno sidro pomeni sidrišče, prečrtano sidro prepoved sidranja, sidro v črtkanem okvirju pa sidrišče za ladje z nevarnim tovorom.",
		ref: "Ustni izpit 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-066",
		area: "propisi",
		level: "B",
		prompt: "Kaj označuje oranžna ali rumena boja v morju?",
		answer:
			"Pod njo je potapljač, ki na gladini vleče rumeno ali oranžno bojo velikosti najmanj 30 cm (NN 72/21, 51. člen). Rekreativni potapljač mesto potopa označi z oranžno ali rdečo bojo velikosti najmanj 30 cm ali s potapljaško zastavo (oranžni pravokotnik z belo diagonalo ali zastava A, NN 47/99, 4. člen). Ponoči ima boja bliskavico, vidno najmanj 300 m daleč.\nUpočasni in ohrani najmanj 50 m razdalje od oznake. Potapljač je pod vodo in je lahko tudi stran od boje.",
		ref: "Ustni izpit 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-067",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Kako prebereš zapis svetilnika: barvo luči, domet in višino nad morjem?",
		answer:
			"Vrstni red v zapisu je barva, ritem, perioda (s), višina (m) in domet (M). Barve: B bela, C rdeča, Z zelena, Ž rumena.\nRitmi: F stalna luč, Fl (Bl) blisk, Oc (Pk) zatemnitvena luč, Iso (Izo) enako trajanje svetlobe in teme, LFl (DBl) dolg blisk najmanj 2 s, Q (K) hitri in VQ (VK) zelo hitri bliski.\nPrimer: B C Bl(4) 10s 21m 15-10M. Luč je bela in rdeča (v različnih sektorjih). Bliska v skupinah po štiri, skupina se ponovi vsakih 10 s, luč je 21 m nad morjem, bela pa je vidna 15 milj in rdeča 10 milj daleč.\nDrugi primer: B Izo 4s 12m 6M je bela luč z enakim trajanjem svetlobe in teme, periodo 4 s, višino 12 m nad morjem in dometom 6 milj.\nBeli sektor pogosto označuje varen dostop, vendar ne zagotavlja varne plovbe po vsej dolžini. Pred spremembo kurza na karti preveri svoj položaj, meje sektorjev in nevarnosti. Pot označuje sektor zatemnitve, v katerem se luč ne vidi.",
		ref: "Ustni izpit 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-068",
		area: "meteorologija",
		level: "common",
		prompt: "Kateri veter na roži vetrov piha iz katere smeri?",
		reworded: true,
		answer:
			"N tramontana, NE burja, E levanat, SE jugo, S oštro, SW lebič, W ponente, NW maestral.\nVeter dobi ime po smeri, iz katere piha.\nBurja je hladna in suha ter piha s kopnega, jugo je topel in vlažen ter piha z morja. Maestral je poletni veter z morja in znak lepega vremena.\nRoža na karti je namenjena odčitavanju kurza in azimuta. V smeri urnega kazalca je 0° sever, 90° vzhod, 180° jug, 270° zahod.",
		ref: "Ustni izpit 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-069",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Katera vrsta morskega dna je najprimernejša za sidranje in katero sidro uporabiš?",
		answer:
			"Blato in pesek sta najboljše dno, ker se sidro dobro zarije (v pesku dobro drži le v mirnem vremenu). Prod drži slabše in je primeren samo v mirnem vremenu. Najslabši je kamen, kjer sidro ne drži ali se zatakne. Vrsto dna na karti vidiš po črkah M, P, Š in K.\nDanforth je ploščato sidro z dvema širokima krakoma, primerno za pesek in blato. Hall ima premična kraka in se uporablja na večjih ladjah. Mačje sidro ima štiri krake in se uporablja na manjših čolnih.\nV lepem vremenu spusti dolžino verige ali vrvi za 3- do 4-kratnik navpične razdalje od dna do premčnega valja. Ob vetru jo spusti več.",
		ref: "Ustni izpit 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-070",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Koliko vrvi moraš imeti na plovilu?",
		answer:
			"Na vseh območjih plovbe najmanj 3 privezne vrvi (vsaka v dolžini čolna in najmanj 5 m) in vlečno vrv, dolgo 4 dolžine čolna, ter sidro s sidrno vrvjo ali verigo.\nZa privez z bokom uporabiš premčno vrv, krmno vrv in špring.",
		correction: "Danes mora biti vrv dolga toliko kot čoln, najmanj pa 5 m.",
		ref: "Ustni izpit 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-071",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Katera oprema je obvezna na čolnu in kaj je še priporočljivo imeti?",
		answer:
			"Povsod obvezno: sidro s sidrno vrvjo ali verigo, rezervna vrv ali veriga, bitva na premcu (pri dolžini nad 6 m tudi na krmi), 3 privezne vrvi v dolžini čolna in najmanj 5 m, vlečna vrv v dolžini 4 dolžin čolna, vodoodporna svetilka, 2 škatlici vžigalic ali vžigalnik, vedro z zajemalko, posoda za smeti in navigacijske luči ponoči. Pri vgrajenem motorju posoda za odpadno olje in vpojno sredstvo, na območju IV pri čolnu brez motorja 2 vesli. Rešilni jopič za vsako osebo.\nKomplet prve pomoči od IIIc do III. Čoln z največjo hitrostjo nad 20 vozlov potrebuje radarski reflektor na območjih od IIIc do I. Zaradi varnosti ga imej na čolnu na vsakem območju, kadar pluješ ponoči ali ob zmanjšani vidljivosti. Od IIIb rezervno sidro in zvočna naprava. Od IIIa krmiljenje v sili (jadrnica ali en vgrajen motor). Od III rešilni obroč, GNSS, osvetljen kompas, daljnogled, posodobljene karte, pribor za delo s kartami, Peljar za male brodove in popis luči in signalov za meglo.\nRešilni splav: na osebnem čolnu v II in I, na gospodarskem v III, II in I.\nŠele v II in I: VHF DSC (čoln, zgrajen pred 1. julijem 2006, ima lahko navadno postajo VHF, dokler ne vgradi nove), rešilni jopič s piščalko in lučjo, 3 rakete s padalom, 3 ročne bakle in plavajoči dimni signali (1 v II, 2 v I). Samo v I: EPIRB.\nNovi in obstoječi čolni s pogonsko napravo, vgrajeno pod palubo, morajo imeti na območjih I in II do 31. 12. 2026 vir električne energije v sili. Ta mora šest ur hkrati napajati predpisane vgrajene sisteme, na primer navigacijske luči in radijsko opremo.\nVsak čoln s prostorom pod palubo za bivanje potnikov ali posadke ali z zaprto kuhinjo pod palubo s plinsko napeljavo, pomivalnim koritom ali obojim potrebuje sistem za zaznavanje ogljikovega monoksida (CO). Sistem namestiš v spalne kabine, kuhinje s plinsko napeljavo ali pomivalnim koritom in ločene zaprte sanitarne prostore, dostopne z glavne palube. Čoln s kabino potrebuje gasilnik z najmanj 1 kg prahu, 3 kg CO2 ali 1,8 l pene. Odprt čoln z izvenkrmnim bencinskim motorjem, močnejšim od 25 kW, na krmnem zrcalu in s prenosnim rezervoarjem na odprtem pa potrebuje gasilnik z najmanj 2 kg prahu, 5 kg CO2 ali 1,8 l pene, na vseh območjih. Vodni skuter potrebuje varnostno zapestnico, vsi na njem pa jopič in čelado. Odprti čolni in napihljivi čolni, hitrejši od 20 vozlov, prav tako potrebujejo zapestnico.\nPriporočljiva dodatna oprema: rezervno sidro tudi v IV in IIIc, 2 vesli ali pomožni motor, čolnarski kavelj (mezomarinero), posoda z rezervnim gorivom, dovolj pitne vode, čelada in piščalka.",
		correction:
			"Danes opremo določa območje plovbe (NN 13/20 in NN 52/20). Dolžina čolna ni merilo.",
		ref: "Ustni izpit 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-072",
		area: "vhf-radio",
		level: "B",
		prompt: "Kateri so delovni kanali za radiotelefonijo?",
		answer:
			"Kanali so od 1 do 26 in od 60 do 88 ter med drugim 1027 in 1028. Kanal 70 je samo za DSC.\nKanal 16 (156,8 MHz): stiska, varnost in klicanje. Obalne postaje ga poslušajo neprekinjeno.\nPristaniška kapitanija 10, marine 17 (moč do 1 W), pristaniške uprave 09, piloti 12.\nZa delovni kanal se dogovoriš ob klicu na kanalu 16. Klic na 16 lahko traja največ eno minuto.",
		ref: "Ustni izpit 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-073",
		area: "vhf-radio",
		level: "B",
		prompt: "Kako pravilno sporočiš stisko po radiu?",
		answer:
			"MAYDAY oddaš samo, kadar so ljudje ali plovilo neposredno življenjsko ogroženi, na primer ko oseba pade v morje in je ne moreš takoj dvigniti. Kanal 16, moč 25 W, odloči voditelj.\nVrstni red: 1. Trikrat MAYDAY. 2. Tukaj in trikrat ime čolna, nato klicni znak. 3. MAYDAY in enkrat ime in klicni znak. 4. Položaj. 5. Vrsta nevarnosti. 6. Vrsta pomoči, ki jo potrebuješ. 7. Število oseb in druge pomembne informacije. 8. Prijem (OVER).\nPo telefonu lahko pokličeš MRCC Rijeka 195 ali 112. Če imaš DSC, najprej pritisni rdečo tipko DISTRESS in takoj zatem oddaj glasovni MAYDAY na kanalu 16.\nMAYDAY RELAY oddaš, ko opaziš stisko drugega plovila, ki se ne more oglasiti. Med reševanjem postaja, ki ga vodi, zahteva radijsko tišino s SEELONCE MAYDAY in jo prekliče s SEELONCE FEENEE.\nPrimer: MAYDAY, MAYDAY, MAYDAY. Tukaj čoln Galeb, Galeb, Galeb, klicni znak Novenine Alfa Bissotwo Oktoeight Unaone Setteseven. MAYDAY, čoln Galeb, 9A2817. Položaj 43 stopinj 20 minut severno, 016 stopinj 18 minut vzhodno. Požar v motornem prostoru, ne moremo ga pogasiti. Potrebujemo nujno pomoč. Na čolnu so štiri osebe. Prijem.",
		correction:
			"Človek v morju: če osebo izgubiš izpred oči ali je ne moreš dvigniti, takoj oddaj MAYDAY na kanalu 16 ali pokliči 195 (MRCC Rijeka).",
		ref: "Ustni izpit 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-074",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kako določiš kurz s karte s trikotnikoma?",
		reworded: true,
		answer:
			"Kurz je kot med severom in premcem, azimut pa kot med severom in smerjo proti objektu. Oba merimo od 0° do 360° v smeri urnega kazalca.\nKurz s karte: en trikotnik položi na črto kurza od začetne do ciljne točke. Pomikaj ga ob drugem, ne da ga obrneš, dokler rob ne gre skozi središče najbližje rože, in odčitaj kot ob robu rože. Da se ne zmotiš za 180°, si v središču rože predstavljaj premec, obrnjen v smer plovbe.\nPovratni kurz je kurz plus ali minus 180° (45° da 225°).",
		ref: "Ustni izpit 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-075",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kako izračunaš razdaljo na navtični karti?",
		reworded: true,
		answer:
			"En krak šestila postavi na začetno točko, drugega na ciljno. Razmika ne spreminjaj in šestilo prenesi na skalo širine ob levem ali desnem robu karte, približno v višini poti. Odčitaj milje in kable.\nNikoli ne meri na skali dolžine, ker je minuta dolžine krajša od milje.\n1 NM meri 1852 m in je enaka 1 minuti širine, 1 kabel pa je desetina milje. Pot je hitrost krat čas, vozel pa je ena milja na uro.",
		ref: "Ustni izpit 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-076",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Ali moraš na izpitu zavezati vozel in kateri?",
		reworded: true,
		answer:
			"Izpraševalci te lahko prosijo, da zavežeš vozel. Navadno zavežeš enega ali dva, najpogosteje pašnjak. Najpogostejši so moški vozel, zastavni vozel, vrzni vozel, pašnjak, osmica in sidrni vozel.\nPašnjak je čvrsta zanka na koncu vrvi, ki se ne zategne. Uporabljaš jo za privez na bitvo ali za reševanje osebe.\nZavežeš ga tako: na stoječem delu vrvi naredi majhno zanko, prosti konec napelji skoznjo od spodaj, z njim obidi stoječi del z zadnje strani, ga vrni skozi isto zanko in zategni. Pomagaj si s prispodobo: zajec prileze iz luknje, obide drevo in se vrne v luknjo.",
		ref: "Ustni izpit 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-077",
		area: "karte-navigacija",
		level: "common",
		prompt: "Kaj je azimut?",
		answer:
			"Azimut je kot med smerjo severa in smerjo proti objektu, na primer svetilniku. Merimo ga od 0° do 360° v smeri urnega kazalca.\nKurz je kot med severom in premcem čolna.",
		ref: "Ustni izpit 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-078",
		area: "karte-navigacija",
		level: "B",
		prompt: "Kako določiš azimut?",
		reworded: true,
		answer:
			"Azimut je kot od severa proti objektu. Na karti ga odčitaš po istem postopku kot kurz: z dvema trikotnikoma prenesi črto do središča najbližje kompasne rože in odčitaj kot na robu rože.\nKompasni azimut najprej popravi za deviacijo in variacijo ter ga nato vriši kot črto od objekta. Dva sočasna azimuta do dveh objektov dasta položaj v presečišču črt, najbolje pa je, če se črti sekata pod kotom blizu pravega.\nDrugi način uporablja premčni kot: objekt izmeriš pod kotom 45° od premca in nato še, ko je ob boku (90°). Prepluta pot med meritvama je enaka razdalji do objekta ob boku.",
		ref: "Ustni izpit 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-079",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "V čoln vdira voda in zunaj je neurje. Kaj narediš?",
		answer:
			"Vsi si takoj nadenejo rešilne jopiče. Odstranjuj vodo s črpalko ali vedrom, zamaši luknjo (s čepom, krpo ali blazino) in preveri odprte ventile.\nNa kanalu VHF 16 oddaj MAYDAY. Sporoči položaj, nevarnost, potrebno pomoč in število oseb. Če imaš DSC, pritisni DISTRESS. Pokličeš lahko tudi MRCC Rijeka na 195 ali 112.\nČe čolna ne moreš rešiti, ga umakni s plovne poti in ga nasadi na primerno dno. Zapustitev čolna odredi voditelj. S sabo vzemi vse, kar plava.",
		ref: "Ustni izpit 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-080",
		area: "motoristika",
		level: "B",
		prompt: "Motor se pokvari in ugasne. Kaj narediš?",
		answer:
			"Najprej pazi, da te veter ali tok ne odnese na obalo ali čer. Če je dovolj plitvo, se zasidraj. Nato mirno poišči okvaro: po vrsti preveri gorivo, dovod goriva, olje, hlajenje, akumulator in ali je propeler prost.\nČe motorja ne moreš zagnati in ljudje niso neposredno ogroženi, na kanalu 16 oddaj PAN PAN. Sporoči položaj, okvaro, potrebno pomoč (na primer vleko) in število oseb.\nČe je za sidranje pregloboko in te nosijo valovi, plavajoče sidro drži premec proti valovom in upočasnjuje zanašanje.",
		ref: "Ustni izpit 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-081",
		area: "vhf-radio",
		level: "B",
		prompt: "Črkuj ime otoka po mednarodni črkovalni abecedi",
		answer:
			"Uporabi mednarodno abecedo: A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nOtok Vis: Victor, India, Sierra.\nČrk Č, Ć, Đ, Š in Ž v tej abecedi ni. Črkuj osnovno črko in po potrebi povej, da ima strešico.",
		ref: "Ustni izpit 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-082",
		area: "motoristika",
		level: "B",
		prompt: "Kaj narediš z odpadnim motornim oljem? Kam ga oddaš?",
		answer:
			"Odpadno olje in filtre zberi v posodi za odpadno olje na čolnu ter jih oddaj na obali. Posoda za odpadno olje je pri vgrajenem motorju obvezna.\nOljnate vode iz kaluže ne črpaj v morje. Olje vpij in ga oddaj v pristanišču.\nČe se olje izlije v morje, ustavi vir, omeji madež, poberi ga z vpojnimi sredstvi in takoj obvesti pristaniško kapitanijo ali pokliči 195.",
		ref: "Ustni izpit 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-083",
		area: "motoristika",
		level: "B",
		prompt: "Kako poteka točenje goriva?",
		answer:
			"1. Pristani in trdno priveži čoln. 2. Ugasni motor in vse, kar lahko povzroči iskre. 3. Izkrcaj potnike. Na čolnu ostane samo posadka. 4. Prepovej kajenje in odprt ogenj. 5. Pripravi gasilnik. 6. Zapri odprtine na krovu. 7. Odvedi statično elektriko. 8. Med točenjem naj bo voditelj ves čas ob mestu točenja. 9. Po točenju prezrači prostor motorja in rezervoarja. 10. Šele nato zaženi motor in vkrcaj potnike.\nRazlitega goriva nikoli ne spiraj z vodo. Obriši ga s suho krpo ali vpojnim sredstvom.",
		ref: "Ustni izpit 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-084",
		area: "motoristika",
		level: "B",
		prompt: "Kaj je ob krmilu na čolnu?",
		answer:
			"Pri krmilu so krmilo, prestavna ročica (pred zagonom v prostem teku), varnostna vrvica za zaustavitev v sili na izvenkrmnem motorju, motorni instrumenti in postaja VHF na dosegu roke z mesta upravljanja.\nInstrumenti: manometer za oljni tlak, termometer, merilnik vrtljajev, voltmeter, ampermeter in merilnik ravni goriva. Običajen oljni tlak je približno 3 bare, temperatura pa od 60 do 80 °C, odvisno od motorja.\nOd območja IIIa mora imeti jadrnica ali čoln z enim vgrajenim motorjem tudi napravo za krmiljenje v sili.\nMed opremo je tudi magnetni kompas z nemagnetnim ohišjem, kardanskim vpetjem, premčno črto in osvetlitvijo. Telefon in železo drži stran od kompasa.",
		ref: "Ustni izpit 23",
		source: "qa-doc-question",
	},
];

export default translation;
