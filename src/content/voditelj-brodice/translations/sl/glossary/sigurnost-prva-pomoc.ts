import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "obavezna-oprema",
		area: "sigurnost-prva-pomoc",
		term: "obvezna oprema",
		aka: ["predpisana oprema", "oprema čolna"],
		definition:
			"Seznam opreme, ki jo mora imeti čoln. Kaj točno, je odvisno od namena čolna in območja plovbe: dlje ko pluješ od obale, daljši je seznam.",
		lesson: "oprema-brodice",
	},
	{
		id: "prsluk-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "reševalni jopič",
		aka: ["jopiči"],
		definition:
			"Osebno reševalno sredstvo, ki te drži na površju. Biti mora odobrenega tipa in prave velikosti, v območjih II in I pa mora imeti piščalko in luč.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "prsluk-na-napuhavanje",
		area: "sigurnost-prva-pomoc",
		term: "napihljiv jopič",
		aka: ["samonapihljivi jopič"],
		definition:
			"Jopič, ki se napolni s plinom (CO2), ko potegneš ročico; mnogi se v vodi napolnijo tudi sami. Če izgubi zrak, ga dopolni s pihanjem skozi cevko.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "kolut-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "rešilni obroč",
		aka: ["obroč", "rešilni pas"],
		definition:
			"Osebno reševalno sredstvo, ki ga vržeš osebi v morju. Vrzi ga tako, da pade blizu nje, ne nanjo; če je na vrvi, drži prosti konec.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "odijelo-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "reševalna obleka",
		aka: ["obleka za preživetje"],
		definition:
			"Osebno reševalno sredstvo, ki ti pomaga preživeti v morju, kjer se telo ohlaja veliko hitreje kot na zraku.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "termozastitna-sredstva",
		area: "sigurnost-prva-pomoc",
		term: "termozaščitna sredstva",
		aka: ["termozaščita", "termo folija"],
		definition:
			"Osebna sredstva, ki varujejo telo pred ohlajanjem, na primer termo folija. Podhlajeno osebo zavij vanjo ali v odeje in ji pokrij glavo.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "zvizdaljka",
		area: "sigurnost-prva-pomoc",
		term: "piščalka",
		aka: ["žvižgalka"],
		definition:
			"Majhna piščalka na jopiču, s katero opozoriš nase. V območjih II in I mora imeti jopič piščalko in luč, ki se vžge sama.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "splav-za-spasavanje",
		area: "sigurnost-prva-pomoc",
		term: "splav za reševanje",
		aka: ["splav"],
		definition:
			"Skupno reševalno sredstvo; lahko je trdo ali napihljivo. Čoln za osebne potrebe potrebuje splav ali pomožni čoln v območjih II in I.",
		lesson: "sredstva-za-spasavanje",
	},
	{
		id: "napustanje-brodice",
		area: "sigurnost-prva-pomoc",
		term: "zapustitev čolna",
		aka: ["zapustiti čoln"],
		definition:
			"Zadnji korak, šele ko je vse drugo poskušeno; ukaže ga voditelj. Prej vsi oblečejo jopiče, daš signal v sili in vzameš vse, kar plava.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pogibelj",
		area: "sigurnost-prva-pomoc",
		term: "nevarnost",
		aka: ["smrtna nevarnost"],
		definition:
			"Stanje, v katerem so človeška življenja v resni nevarnosti: čoln tone, gori, je nasedel ali je nekdo padel v morje. Tedaj se da signal v sili.",
		lesson: "signali-pogibelji",
	},
	{
		id: "signali-pogibelji",
		area: "sigurnost-prva-pomoc",
		term: "signali v sili",
		aka: ["signal v sili", "znaki v sili"],
		definition:
			"Znaki, s katerimi sporočaš, da so življenja v nevarnosti: MAYDAY na kanalu 16, rdeča raketa ali bakla, oranžni dim, SOS in dvigovanje rok. Ne dajejo se za šalo.",
		lesson: "signali-pogibelji",
	},
	{
		id: "sar",
		area: "sigurnost-prva-pomoc",
		term: "SAR",
		aka: [
			"iskanje in reševanje",
			"služba iskanja in reševanja",
			"Search and Rescue",
		],
		definition:
			"Služba iskanja in reševanja na morju. Na Hrvaškem jo vodi MRCC Rijeka, pod njim pa delujejo pristaniške kapitanije in druge reševalne enote.",
		lesson: "sar-sluzba",
	},
	{
		id: "mrcc-rijeka",
		area: "sigurnost-prva-pomoc",
		term: "MRCC Rijeka",
		aka: ["MRCC", "središče za reševanje na morju"],
		definition:
			"Nacionalno središče, ki vodi in usklajuje vse akcije iskanja in reševanja na morju. Pokličeš ga na 195; poleg tega delujeta 112 in VHF kanal 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "195",
		area: "sigurnost-prva-pomoc",
		term: "195",
		aka: ["telefon za reševanje na morju"],
		definition:
			"Telefonska številka MRCC Rijeka, središča za reševanje na morju. Pokliči jo, kadar si na morju v stiski; poleg nje delujeta 112 in VHF kanal 16.",
		lesson: "sar-sluzba",
	},
	{
		id: "112",
		area: "sigurnost-prva-pomoc",
		term: "112",
		aka: ["številka za nujne primere"],
		definition:
			"Splošna številka za nujne primere. Pokliči jo, kadar se nekdo ne odziva ali ne diha; na morju poleg nje pokliči še MRCC na 195.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "kutija-prve-pomoci",
		area: "sigurnost-prva-pomoc",
		term: "komplet prve pomoči",
		aka: ["omarica prve pomoči"],
		definition:
			"Škatla z materialom za prvo pomoč, obvezna od območja IIIc naprej; v I in II je to omarica. Hrani jo na suhem, na mestu, ki ga vsi poznajo, in preverjaj roke uporabe.",
		lesson: "prva-pomoc-osnove",
	},
	{
		id: "aparat-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "gasilni aparat",
		aka: ["gasilnik"],
		definition:
			"Prenosna naprava za gašenje požara, najprej posezi po njej. Na aparatu piše, za katero vrsto požara je in do kdaj velja; ko rok poteče, ga nesi na servis.",
		lesson: "pozar",
	},
	{
		id: "sredstva-za-gasenje",
		area: "sigurnost-prva-pomoc",
		term: "sredstva za gašenje",
		aka: ["prah", "pena", "CO2"],
		definition:
			"Tipska sredstva so prah, pena in CO2 (za majhen čoln je najpogosteje najboljši prah), priročna pa pesek in odeja. Gorečega goriva in olja ne gasi z vodo.",
		lesson: "pozar",
	},
	{
		id: "prodor-vode",
		area: "sigurnost-prva-pomoc",
		term: "vdor vode",
		aka: ["vstop vode"],
		definition:
			"Voda, ki vstopa v čoln. Izmetavaj jo s črpalko ali vedrom, luknjo začasno zamaši s čepom, krpo ali blazino in preveri ventile in odprtine.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "nasukavanje",
		area: "sigurnost-prva-pomoc",
		term: "nasedanje",
		aka: ["nasesti"],
		definition:
			"Ko čoln sede na dno. Ne poskušaj takoj vzvratno s polnim plinom; najprej ugotovi, kakšno je dno, kolikšna je škoda in ali vdira voda.",
		lesson: "prodor-nasukavanje-sudar",
	},
	{
		id: "pomorska-nesreca",
		area: "sigurnost-prva-pomoc",
		term: "pomorska nesreča",
		aka: ["nesreča na morju"],
		definition:
			"Težji dogodek na morju, na primer požar, eksplozija, trčenje ali nasedanje. Prijavi jo pristaniški kapitaniji takoj; pred nadaljnjo plovbo je potreben izredni pregled.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pomorska-nezgoda",
		area: "sigurnost-prva-pomoc",
		term: "pomorska nezgoda",
		aka: ["nezgoda na morju"],
		definition:
			"Lažji dogodek na morju, na primer poškodovan vijak, kadar čoln sam priplove v pristanišče. Prijavi jo kapitaniji najpozneje 12 ur po dogodku ali po tem, ko zanj izveš.",
		lesson: "nezgode-i-nadzor",
	},
	{
		id: "pothladenost",
		area: "sigurnost-prva-pomoc",
		term: "podhladitev",
		aka: ["hipotermija", "podhlajanje"],
		definition:
			"Nevarno izgubljanje telesne toplote, zlasti v morju: tresenje, nato zmedenost in zaspanost. V vodi takoj obleci jopič, ne slači oblačil in pokrij glavo.",
		lesson: "prezivljavanje-u-moru",
	},
	{
		id: "ozivljavanje",
		area: "sigurnost-prva-pomoc",
		term: "oživljanje",
		aka: ["reanimacija", "CPR", "RCP"],
		definition:
			"Postopek, kadar se oseba ne odziva in ne diha normalno: pokliči 112, nato 30 pritiskov na prsni koš in 2 vpiha, ponavljaj, dokler ne prispe pomoč. Pri utopitvi začni s 5 vpihi.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "aed",
		area: "sigurnost-prva-pomoc",
		term: "AED",
		aka: ["defibrilator", "avtomatski zunanji defibrilator"],
		definition:
			"Avtomatski zunanji defibrilator, naprava, ki pomaga pri oživljanju. Če je blizu, ga vklopi in sledi njegovim glasovnim navodilom.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "bocni-polozaj",
		area: "sigurnost-prva-pomoc",
		term: "bočni položaj",
		aka: ["stabilni položaj", "stabilni bočni položaj"],
		definition:
			"Položaj, v katerega obrneš osebo, ki se ne odziva, a diha normalno. Nato jo ves čas opazuj; če preneha normalno dihati, začni z oživljanjem.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "toplinski-udar",
		area: "sigurnost-prva-pomoc",
		term: "toplotni udar",
		aka: ["sončarica"],
		definition:
			"Nevarno pregrevanje telesa v vročini. Takoj pokliči 112 (na morju tudi 195), osebo prestavi v senco in jo hladi z mokrimi brisačami ali morsko vodo, dokler ne prispe pomoč.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "opekline",
		area: "sigurnost-prva-pomoc",
		term: "opekline",
		aka: ["opeklina"],
		definition:
			"Poškodba od vročine, na primer od izpušnega kolena motorja. Hladi jih dolgo z mlačno ali hladno vodo, ne z ledom, in pokrij s čisto gazo.",
		lesson: "prva-pomoc-postupci",
	},
	{
		id: "marpol",
		area: "sigurnost-prva-pomoc",
		term: "MARPOL",
		aka: ["konvencija o onesnaževanju morja"],
		definition:
			"Mednarodna konvencija o preprečevanju onesnaževanja morja s plovil. Osnovno pravilo: olje, gorivo in smeti ne sodijo v morje.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadno-ulje",
		area: "sigurnost-prva-pomoc",
		term: "odpadno olje",
		aka: ["izrabljeno olje"],
		definition:
			"Izrabljeno olje iz motorja, skupaj s filtri. Zbiraš ga v posodo za odpadno olje, ki jo mora imeti čoln z vgrajenim motorjem, in oddaš na obali.",
		lesson: "zastita-mora",
	},
	{
		id: "otpadne-vode",
		area: "sigurnost-prva-pomoc",
		term: "odpadne vode",
		aka: ["črne vode", "sanitarne odpadne vode"],
		definition:
			"Sanitarne odpadne vode s čolna, na primer iz stranišča. Ne spuščajo se v morje, ampak se zbirajo v tanku in praznijo na napravi v pristanišču ali marini.",
		lesson: "zastita-mora",
	},
	{
		id: "izljev-ulja",
		area: "sigurnost-prva-pomoc",
		term: "razlitje olja",
		definition:
			"Olje ali gorivo, ki steče v morje. Ustavi vir, ogradi madež, poberi ga z vpojnimi sredstvi in takoj sporoči pristaniški kapitaniji ali pokliči 195.",
		lesson: "zastita-mora",
	},
	{
		id: "alkohol-u-krvi",
		area: "sigurnost-prva-pomoc",
		term: "alkohol v krvi",
		aka: ["alkoholiziranost", "promili"],
		definition:
			"Voditelj čolna, poveljnik in posadka smejo imeti največ 0,5 g/kg alkohola v krvi (Pomorski zakonik, čl. 134.). Voditelja se lahko odstrani z upravljanja do 8 dni.",
		lesson: "nezgode-i-nadzor",
	},
];

export default terms;
