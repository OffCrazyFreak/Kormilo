import type { ILesson } from "@/content/types";

const translation: ILesson[] = [
	{
		slug: "vrste-motora-i-taktovi",
		area: "motoristika",
		order: 1,
		title: "Vrste motorjev in takti",
		summary:
			"Bencinski in dizelski, dvotaktni in štiritaktni, vgrajeni in izvenkrmni motorji: kako se razlikujejo in kako delujejo.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Motorje na čolnih delimo na več načinov:\n\n- po namestitvi: **vgrajeni** (v trupu) in **izvenkrmni** (nameščeni na krmi)\n- po gorivu: **bencinski** (Ottovi) in **dizelski**\n- po delovanju: **dvotaktni** in **štiritaktni**\n- po številu valjev: enovaljni in večvaljni\n\nVse pogosteje boš videl tudi električne motorje, na izpitu pa so vprašanja o motorjih z notranjim zgorevanjem.",
			},
			{
				type: "table",
				level: "B",
				caption: "Bencinski in dizelski motor",
				columns: ["", "Bencinski (Ottov)", "Dizelski"],
				rows: [
					[
						"Gorivo",
						"Bencin (dvotaktni: mešanica bencina in olja)",
						"Dizelsko gorivo (plinsko olje)",
					],
					[
						"Kako nastane zmes",
						"Zrak in gorivo se zmešata v uplinjaču ali pri vbrizgavanju",
						"Motor vsesa samo zrak in gorivo vbrizga pozneje",
					],
					[
						"Vžig",
						"Iskra vžigalne svečke blizu zgornje mrtve točke",
						"Samovžig v močno segretem stisnjenem zraku",
					],
					[
						"Glavni deli",
						"Vžigalna svečka, uplinjač ali vbrizgalne šobe",
						"Visokotlačna črpalka in vbrizgalna šoba, brez vžigalne svečke",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"V dizelskem motorju bat toliko stisne čist zrak, da se ta segreje na več sto stopinj (okoli 700 °C). Črpalka nato skozi vbrizgalno šobo vbrizga gorivo kot drobno meglico in gorivo se vžge samo. Zato dizelski motor ne potrebuje vžigalne svečke.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Zaženi animacijo in opazuj ventile in bat skozi štiri takte.",
				props: {
					mode: "four-stroke",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Štiritaktni motor** ima štiri takte:\n\n1. **Sesanje:** bat se pomika navzdol, sesalni ventil je odprt in vstopi zmes (pri dizelskem motorju zrak).\n2. **Kompresija:** oba ventila sta zaprta, bat se pomika navzgor in stisne zmes oziroma zrak.\n3. **Ekspanzija (delovni takt):** zmes zgori in plini potisnejo bat navzdol. Samo ta takt daje moč.\n4. **Izpuh:** izpušni ventil se odpre, bat se pomakne navzgor in izrine pline.\n\nV celotnem ciklu ročična gred opravi dva vrtljaja.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Preklopi na dvotaktni motor in primerjaj.",
				props: {
					mode: "two-stroke",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Dvotaktni motor** opravi celoten cikel v dveh taktih oziroma enem vrtljaju:\n\n1. **Izmenjava plinov in kompresija:** sveža zmes vstopi, izpušni plini izstopijo, bat stisne zmes.\n2. **Zgorevanje in ekspanzija:** delovni takt.\n\nVentilov nima. Zmes vstopa in izstopa skozi **kanale** v steni valja, ki jih odpira in zapira bat.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Štirje takti: sesanje, kompresija, ekspanzija, izpuh.",
					"Dvotaktni motor: izmenjava plinov in kompresija, nato zgorevanje in ekspanzija. Namesto ventilov ima kanale.",
					"Pri bencinskem motorju zmes vžge svečka, pri dizelskem se gorivo vžge samo v vročem stisnjenem zraku.",
					"Moč daje samo ekspanzija (delovni takt).",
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
			"Štiritaktni: sesanje, kompresija, ekspanzija, izpuh (dva vrtljaja gredi).",
			"Dvotaktni: dva takta, en vrtljaj, kanali namesto ventilov.",
			"Ottov: svečka in iskra. Dizelski: vbrizgalna šoba in samovžig.",
			"Dizelski motor nima uplinjača ali svečke.",
		],
		source: "original",
	},
	{
		slug: "podmazivanje-i-hladenje",
		area: "motoristika",
		order: 2,
		title: "Mazanje in hlajenje",
		summary:
			"Kako olje in voda varujeta motor in zakaj je ventil morske vode tako pomemben.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Olje zmanjšuje trenje med gibljivimi deli in odvaja del toplote. Brez olja se motor hitro zariba.\n\n- **Dvotaktni bencinski motor:** olje dovajaš skupaj z gorivom v obliki **mešanice**. Razmerje je odvisno od motorja. Novejši motorji imajo ločen rezervoar za olje in ga sami odmerjajo.\n- **Štiritaktni motor:** olje je v **oljnem koritu** na dnu motorja. Oljna črpalka ga potiska skozi kanale. Raven preveriš z **merilno palico**.\n\nOlje zamenjaj po številu ur delovanja, ki ga predpiše proizvajalec.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Če tlak olja nenadoma pade, **takoj ugasni motor**. Motor se brez mazanja hitro poškoduje, iztekajoče olje pa lahko konča v morju.",
			},
			{
				type: "table",
				level: "B",
				caption: "Načini hlajenja",
				columns: ["Vrsta", "Kako deluje", "Opomba"],
				rows: [
					[
						"Zračno hlajenje",
						"Ventilator in rebra na motorju odvajajo toploto",
						"Preveri, ali je ventilator prost",
					],
					[
						"Neposredno vodno hlajenje",
						"Morska voda teče skozi motor in odteče ven",
						"Cenejše in pogostejše",
					],
					[
						"Posredno vodno hlajenje",
						"Skozi motor kroži sladka voda, ki jo v hladilniku hladi morska voda",
						"Motor je zaščiten pred soljo",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "cooling-circuit",
				caption:
					"Preklopi med neposrednim in posrednim hlajenjem in opazuj, kje teče posamezen tok vode.",
				props: {
					mode: "direct",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Pri vodnem hlajenju morska voda vstopa skozi **ventil morske vode** na trupu. Pred zagonom ga **odpri**, sicer se motor ne hladi. Po izklopu ga je priporočljivo **zapreti**, ker lahko tesnila popustijo in voda zalije čoln.\n\nPri izvenkrmnem motorju preveri **kontrolni curek** vode ob strani ohišja. Če curka ni, hlajenje ne deluje.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Dvotaktni bencinski motor se maže z mešanico olja in goriva.",
					"Štiritaktni motor ima oljno korito in oljno črpalko. Raven olja izmeriš s palico.",
					"Ventil morske vode: odpri ga pred zagonom, zapri po izklopu.",
					"Če pri izvenkrmnem motorju ni kontrolnega curka, hlajenje ne deluje.",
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
			"Dvotaktni: olje v gorivu (mešanica). Štiritaktni: oljno korito, črpalka, merilna palica.",
			"Nenaden padec tlaka olja: takoj ugasni motor.",
			"Hlajenje: zračno, neposredno vodno (morska voda), posredno vodno (sladka voda in hladilnik).",
			"Ventil morske vode odpri pred zagonom in ga zapri po izklopu.",
		],
		source: "original",
	},
	{
		slug: "priprema-upucivanje-i-nadzor",
		area: "motoristika",
		order: 3,
		title: "Priprava, zagon in nadzor motorja",
		summary:
			"Kaj preveriš pred zagonom, kako zaženeš in ustaviš motor ter kaj ti kažejo merilniki.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "remember",
				level: "B",
				title: "Pred zagonom preveri",
				items: [
					"Ali imaš dovolj goriva, vključno z rezervo.",
					"Ali je dovod goriva od rezervoarja do motorja odprt in nepoškodovan.",
					"Raven olja (z merilno palico) ali mešanico pri dvotaktnem motorju.",
					"Hlajenje: odprt ventil morske vode ali prost ventilator.",
					"Akumulator, če ima motor električni zaganjalnik.",
					"Ali je propeler prost (brez ovite vrvi ali mreže).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Bencinski motor v zaprtem prostoru smeš zagnati šele, ko prostor **prezračiš z ventilatorjem** (puhalom). Bencinski hlapi so težji od zraka, zbirajo se na dnu in iskra jih lahko vžge. Motor mora biti vgrajen tako, da ga pred prezračevanjem ni mogoče zagnati.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bilge-ventilation",
				caption: "Opravi korake pred zagonom in poglej, kam odhajajo hlapi.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Kako zaženeš motor:**\n\n- mali izvenkrmni motor: s potegom vrvice ali električnim zaganjalnikom\n- mali dizelski motor: ročno, z dekompresorjem in vztrajnikom\n- večji motorji: z električnim zaganjalnikom (iz akumulatorja)\n- zelo veliki motorji: s stisnjenim zrakom\n\nPred zagonom mora biti ročica menjalnika **v nevtralnem položaju (v prostem teku)**. Pri izvenkrmnem motorju nase pripni **varnostno vrvico** (izklopno stikalo). Če padeš, se motor ugasne.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Dokler motor ne doseže delovne temperature, pluj počasi, brez visokih vrtljajev in polne obremenitve. Pred izklopom zmanjšaj plin, pusti motor kratek čas teči v prostem teku in ga nato ugasni.",
			},
			{
				type: "table",
				level: "B",
				caption: "Merilniki za nadzor motorja",
				columns: ["Merilnik", "Kaj kaže"],
				rows: [
					["Manometer", "Tlak olja"],
					["Termometer", "Temperaturo hladilne tekočine (in olja)"],
					["Merilnik vrtljajev", "Število vrtljajev motorja na minuto"],
					["Voltmeter", "Napetost akumulatorja in polnjenja"],
					["Ampermeter", "Jakost polnilnega toka ali porabe"],
					["Merilnik ravni goriva", "Koliko goriva je v rezervoarju"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption:
					"Oglej si ploščo z merilniki in preveri, kateri odčitki so običajni.",
				props: {
					mode: "instruments",
				},
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Motor lahko spremljaš tudi brez merilnikov: **poslušaj** spremembe zvoka, **opazuj** dim in kontrolni curek ter **preveri z dotikom** temperaturo iztekajoče vode (ne sme biti vroča).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Običajna temperatura je približno 60 do 80 °C, tlak olja pa okoli 3 bare, odvisno od motorja. Za izpit je dobro vedeti, kaj kaže posamezen merilnik in kaj pomeni nenadna sprememba.",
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
			"Pred zagonom: gorivo, dovod, olje, hlajenje, akumulator, prost propeler.",
			"Bencinski motor v zaprtem prostoru: najprej prezrači z ventilatorjem.",
			"Motor zaženi v prostem teku s pripeto varnostno vrvico.",
			"Manometer: tlak olja. Termometer: temperatura. Voltmeter: napetost.",
			"Do delovne temperature vozi počasi.",
		],
		source: "original",
	},
	{
		slug: "kvarovi-i-dijagnostika",
		area: "motoristika",
		order: 4,
		title: "Okvare in ugotavljanje vzrokov",
		summary:
			"Kako prepoznaš znake okvare, kaj lahko narediš na morju in kako ukrepaš ob pregrevanju ali požaru.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Okvaro običajno napovedujejo opozorilni znaki. Pozoren bodi na:\n\n- padec napetosti, vrtljajev ali **tlaka olja**\n- dvig **temperature**\n- izginotje kontrolnega curka vode\n- spremembo zvoka, močne tresljaje ali nenavaden dim",
			},
			{
				type: "table",
				level: "B",
				caption: "Znak, možen vzrok in ukrep",
				columns: ["Znak", "Možen vzrok", "Kaj storiš"],
				rows: [
					[
						"Bencinski motor ne vžge",
						"Ni goriva, dovod je zaprt, svečka je zamaščena ali je izklopna vrvica izvlečena",
						"Preveri gorivo in dovod, očisti ali zamenjaj svečko in ponovno namesti vrvico",
					],
					[
						"Dizelski motor ne vžge ali ugaša",
						"Umazan filter za gorivo ali zrak, zrak v gorivu, šibek akumulator",
						"Očisti ali zamenjaj filtre, preveri akumulator",
					],
					[
						"Temperatura narašča, curka ni",
						"Obrabljen rotor črpalke (gumijasto kolo), zamašen dovod (vrečka, alge), zaprt ventil",
						"Zmanjšaj plin na prosti tek. Če curka ni, ugasni motor in preveri dovod ter rotor črpalke",
					],
					[
						"Tlak olja nenadoma pade",
						"Premalo olja ali okvara črpalke",
						"Takoj ugasni motor",
					],
					[
						"Močni tresljaji",
						"Nekaj je ovito okoli propelerja ali je propeler poškodovan",
						"Ugasni motor in preglej propeler",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Pregrevanje:** če temperatura kljub zmanjšanemu plinu še narašča, ugasni motor in poišči vzrok.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Preden se z roko dotakneš propelerja ali motorja, **ugasni motor** in izvleci ključ ali varnostno vrvico. Nenameren zagon propelerja lahko povzroči hude poškodbe.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Motor ugasne in ga ne moreš zagnati:** najprej pazi, da te veter ali tok ne odnese na obalo ali na čer. Če je dovolj plitvo, se **zasidraj**. Nato v miru poišči okvaro. Če potrebuješ pomoč, po radiu VHF oddaj **PAN PAN** (nujnost). Če so ljudje v neposredni življenjski nevarnosti, oddaj **MAYDAY**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Rezervni deli in orodje",
				items: [
					"Bencinski motor: svečke, varovalni zatič propelerja in orodje.",
					"Dizelski motor: vbrizgalne šobe, filtri za zrak, olje in gorivo ter orodje.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Požar v motornem prostoru:** ugasni motor, zapri dovod goriva in pokrova ne odpiraj na stežaj. Drugi koraki in sredstva za gašenje so v lekciji Požar na čolnu.",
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
			"Znaki okvare: padec tlaka olja, napetosti ali vrtljajev, dvig temperature, izginotje curka.",
			"Pregrevanje: zmanjšaj plin, spremljaj temperaturo in preveri dovod morske vode.",
			"Padec tlaka olja: takoj ugasni motor.",
			"Motor se ustavi: prepreči, da bi te odneslo na obalo, zasidraj se in po potrebi oddaj PAN PAN.",
			"Gorečega goriva ne gasi z vodo.",
		],
		source: "original",
	},
	{
		slug: "akumulator-i-instalacije",
		area: "motoristika",
		order: 5,
		title: "Akumulator in napeljave na čolnu",
		summary:
			"Vrste akumulatorjev, zaporedna in vzporedna vezava, vzdrževanje, nevarnosti in napeljave na čolnu.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Akumulator daje samo **enosmerni tok**. Na čolnu zažene motor in napaja radio VHF, luči in druge naprave. Celica ima napetost **2 V**: šest celic daje **12 V**, dvanajst celic pa **24 V**.",
			},
			{
				type: "table",
				level: "B",
				caption: "Vrste akumulatorjev",
				columns: ["Vrsta", "Elektrolit", "Vzdrževanje"],
				rows: [
					[
						"Svinčeni (najpogostejši)",
						"Razredčena žveplova kislina",
						"Preverjanje ravni elektrolita in dolivanje destilirane vode",
					],
					[
						"Jekleni (dražji)",
						"Razredčena kalijeva lužina",
						"Podobno kot pri svinčenem",
					],
					[
						"Suhi zaprti in gelski",
						"Vezan, ne more izteči",
						"Samo čiščenje priključkov",
					],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Primer: dva akumulatorja po 12 V in 100 Ah",
				columns: ["Vezava", "Kaj se sešteva", "Rezultat"],
				rows: [
					["Zaporedna (plus na minus)", "Napetost", "24 V, 100 Ah"],
					[
						"Vzporedna (plus na plus, minus na minus)",
						"Kapaciteta in tok",
						"12 V, 200 Ah",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "battery-wiring",
				caption: "Preklopi med zaporedno in vzporedno vezavo.",
			},
			{
				type: "remember",
				level: "B",
				title: "Vzdrževanje",
				items: [
					"Elektrolit naj sega približno 1 cm nad plošče. Če raven pade, dolij destilirano vodo.",
					"Priključne sponke naj bodo čiste. Namaži jih z zaščitno mastjo.",
					"Akumulator trdno pritrdi, da se na valovih ne premika.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Svinčeni akumulator med polnjenjem oddaja **eksploziven plin** (vodik). Hrani ga v prezračenem prostoru, brez isker in plamena. Elektrolit razjeda kožo, oblačila in trup. Pri odklopu najprej odklopi **minus**, pri priklopu pa ga priklopi zadnjega, da s ključem ne povzročiš kratkega stika.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Napeljava na čolnu** zajema vse cevi in vode:\n\n- električne vode\n- dovod goriva\n- oljne vode (npr. hidravlično krmiljenje)\n- hladilno vodo motorja\n- pitno in sanitarno vodo\n- cevi zbiralnikov črne odpadne vode in kaluže\n\nTla v motornem prostoru naj bodo iz nedrseče pločevine. Vsak madež olja ali goriva takoj obriši.",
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
			"Akumulator daje enosmerni tok. Celica ima 2 V, šest celic pa 12 V.",
			"Zaporedna vezava sešteva napetost, vzporedna pa kapaciteto (tok).",
			"Elektrolit naj bo približno 1 cm nad ploščami. Dolivaš destilirano vodo.",
			"Med polnjenjem nastaja eksploziven plin: prezračuj in prepreči iskrenje.",
		],
		source: "original",
	},
	{
		slug: "tocenje-goriva",
		area: "motoristika",
		order: 6,
		title: "Varno točenje goriva",
		summary: "Vrstni red na črpalki za čolne in ukrepi ob razlitju goriva.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Točenje goriva je eno najnevarnejših opravil na čolnu. Hlapi goriva, statična elektrika in ena sama iskra lahko povzročijo požar ali eksplozijo. Zato sledi predpisanemu vrstnemu redu.",
			},
			{
				type: "example",
				level: "B",
				title: "Vrstni red na črpalki",
				markdown:
					"1. Pristani in čoln **trdno priveži**.\n2. **Ugasni motor** in izključi vse naprave, ki lahko iskrijo.\n3. **Izkrcaj potnike**, na čolnu ostane samo posadka.\n4. **Prepovedana sta kajenje** in odprt plamen.\n5. Pripravi **gasilnik**.\n6. **Zapri odprtine** na palubi, da hlapi ne pridejo v notranjost.\n7. Odvedi **statično elektriko** (z ozemljitvenimi kleščami ali tako, da se pištola ves čas dotika grla rezervoarja).\n8. Natoči gorivo. Voditelj je ves čas **ob mestu točenja**.\n9. Po točenju z ventilatorjem **prezrači** motorni prostor in prostor z rezervoarjem.\n10. Šele nato **zaženi motor** in **vkrcaj potnike**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fuelling-order",
				caption:
					"Sestavi vrstni red točenja na črpalki. Motor in potniki spremenijo stanje šele pri ustreznem koraku.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Razlitega goriva **nikoli ne spiraj z vodo** v morje. Pobriši ga s suho krpo ali vpojnim sredstvom (npr. žagovino) in odloži na označeno mesto.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Vedno izpluj z **dovolj goriva in rezervo** v rezervoarju odobrenega tipa. Praktično pravilo številnih navtikov: tretjina goriva za pot do cilja, tretjina za vrnitev in tretjina v rezervi.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Potniki se izkrcajo pred točenjem in se vkrcajo šele, ko po prezračevanju zaženeš motor.",
					"Motor je ugasnjen, kajenje prepovedano, gasilnik pripravljen, odprtine zaprte.",
					"Voditelj je ves čas ob mestu točenja.",
					"Razlito gorivo pobriši. Ne spiraj ga z vodo.",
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
			"Priveži čoln, ugasni motor, izkrcaj potnike, prepreči kajenje, pripravi gasilnik in zapri odprtine.",
			"Statično elektriko odvedi pred točenjem in med njim.",
			"Po točenju prezrači, zaženi motor in šele nato vkrcaj potnike.",
			"Razlito gorivo: suha krpa ali vpojno sredstvo, nikoli voda.",
		],
		source: "original",
	},
	{
		slug: "zastita-mora",
		area: "motoristika",
		order: 7,
		title: "Varovanje morja pred onesnaženjem",
		summary:
			"Kaj sme v morje, kam z oljem, odpadki in odpadno vodo ter kako ukrepaš ob razlitju.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					'Pravila o onesnaževanju s plovil izhajajo iz mednarodne konvencije **MARPOL** in hrvaških predpisov. Osnovno pravilo je **brez olja, goriva in odpadkov v morju**. "Olje" je skupno poimenovanje za nafto in vse njene derivate, tudi gorivo.',
			},
			{
				type: "table",
				level: "B",
				caption: "Kam z odpadki",
				columns: ["Odpadek", "Kako ga odložiš"],
				rows: [
					[
						"Odpadno olje, filtri",
						"Zberi v posodo za odpadno olje in oddaj na kopnem",
					],
					[
						"Zaoljena kalužna voda",
						"Ne črpaj v morje. Olje vpij z vpojnim sredstvom in ga oddaj v pristanišču",
					],
					[
						"Odpadna črna voda",
						"Zbira se v zbiralniku, ki se izprazni na črpalni postaji v pristanišču ali marini",
					],
					[
						"Odpadki, plastika, steklo",
						"Zberi v vrečo ali posodo in odloži na kopnem",
					],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Na čolnu mora biti posoda za odpadno olje.",
					"Zaloge olja hrani tako, da se ne more izliti v morje, tudi če se embalaža poškoduje.",
					"Plastika in steklo se v morju razkrajata več sto let.",
					"Vsako opaženo onesnaženje prijavi pristaniški kapitaniji.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Razlitje olja s tvojega čolna:** ustavi iztekanje, omeji madež (npr. z vrvjo ali plavajočo pregrado) in z vpojnimi sredstvi poberi čim več olja. Takoj obvesti najbližjo **pristaniško kapitanijo** oziroma njeno izpostavo ali pokliči **195**. Sledi prekrškovni postopek, globe pa so visoke.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Balastni rezervoarji** velikih ladij sprejmejo morsko vodo v enem pristanišču in jo izpustijo v drugem. S to vodo potujejo tudi tujerodni organizmi, zato sta menjava in izpust balastne vode dovoljena le po pravilih. Na čolnu si zapomni, da imajo **zbiralniki odpadne vode** svoj ventil, ki ga na morju ne odpiraš.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Za čolne velja: Pravilnik o brodicama (NN 13/20, 4.1.15, 4.1.16 in 4.1.18) prepoveduje izpust olja, sanitarne odpadne vode in odpadkov v morje pri kateri koli oddaljenosti od obale. Priloga V konvencije MARPOL (Sredozemsko morje je posebno območje) dovoljuje samo zmlete odpadke hrane pri oddaljenosti 12 NM ali več.",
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
			"Olje, gorivo in odpadki ne sodijo v morje (MARPOL).",
			"Posoda za odpadno olje je obvezna.",
			"Odpadna voda se zbira v zbiralniku, ki ga izprazniš v pristanišču.",
			"Razlitje: ustavi iztekanje, omeji madež, vpij olje in prijavi kapitaniji ali na 195.",
		],
		source: "original",
	},
];

export default translation;
