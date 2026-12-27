import type { IGlossaryTerm } from "@/content/types";

const terms: IGlossaryTerm[] = [
	{
		id: "navigacijsko-svjetlo",
		area: "svjetla-znakovi",
		term: "navigacijska luč",
		aka: ["luči plovila"],
		definition:
			"Luč, s katero plovilo ponoči pokaže, kaj je in kam gre. Prižge se od sončnega zahoda do vzhoda, podnevi pa pri slabi vidljivosti, na primer v megli.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "jarbolno-svjetlo",
		area: "svjetla-znakovi",
		term: "jamborna luč",
		definition:
			"Bela luč na jamboru, ki sveti naprej in na obe strani, do malo za prečnico (225°). Imajo jo motorna plovila, jadrnica pod jadri pa je nima.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bocno-svjetlo",
		area: "svjetla-znakovi",
		term: "bočna luč",
		definition:
			"Zelena luč na desni in rdeča na levi strani, vsaka 112,5° od premca do malo za prečnico. Če vidiš obe skupaj, plovilo gre naravnost proti tebi.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "krmeno-svjetlo",
		area: "svjetla-znakovi",
		term: "krmna luč",
		definition:
			"Bela luč, ki sveti nazaj (135°). Če vidiš samo njo, gledaš plovilo od zadaj: oddaljuje se ali pa ga ti dohitevaš.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "svjetlo-za-tegljenje",
		area: "svjetla-znakovi",
		term: "vlečna luč",
		definition:
			"Rumena luč nad krmno, ki sveti nazaj (135°). Pokaže, da plovilo nekaj vleče.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kruzno-svjetlo",
		area: "svjetla-znakovi",
		term: "okrogla luč",
		definition:
			"Luč, ki sveti na vse strani (360°), bela, rdeča, zelena ali rumena. Navpičen niz okroglih luči pokaže, kaj plovilo počne.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "bljeskajuce-svjetlo",
		area: "svjetla-znakovi",
		term: "bliskajoča luč",
		definition:
			"Luč, ki bliska 120-krat ali večkrat na minuto. Lebdeče plovilo nad vodo poleg luči motornega plovila prižge rumeno bliskajočo okroglo luč.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "trobojna-svjetiljka",
		area: "svjetla-znakovi",
		term: "tribarvna svetilka",
		definition:
			"Ena svetilka na vrhu jambora, ki združuje bočni in krmno luč. Sme jo imeti jadrnica, krajša od 20 m, dokler sveti, pa druga bočna in krmna ne smeta svetiti.",
		lesson: "svjetla-jedrilica-i-vesla",
	},
	{
		id: "svjetlo-sidrenja",
		area: "svjetla-znakovi",
		term: "sidrna luč",
		definition:
			"Bela okrogla luč plovila na sidru, spredaj. Od dolžine 50 m ima še eno belo zadaj, nižje. Nasedlo plovilo jo prižge skupaj z dvema rdečima lučema. Nasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "smanjena-vidljivost",
		area: "svjetla-znakovi",
		term: "zmanjšana vidljivost",
		aka: ["slaba vidljivost"],
		definition:
			"Stanje, ko se plovila slabo vidijo zaradi megle, močnega dežja ali snega. Prižgejo se luči in dajejo se zvočni signali za meglo. Dokler se plovila med seboj ne vidijo, nobeno nima prednosti.",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
	},
	{
		id: "u-plovidbi",
		area: "svjetla-znakovi",
		term: "na poti",
		definition:
			"Plovilo je na poti, kadar ni zasidrano, privezano ob obalo ali nasedlo. Lahko se premika ali miruje v vodi.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "kretanje-kroz-vodu",
		area: "svjetla-znakovi",
		term: "premikanje skozi vodo",
		definition:
			"Plovilo se dejansko premika skozi vodo. Tako plovilo poleg posebnih okroglih luči prižge tudi navadne (bočni, krmno), v megli pa da drug signal kot takrat, ko stoji.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "ribarsko-plovilo",
		area: "svjetla-znakovi",
		term: "ribiško plovilo",
		definition:
			"Plovilo pri ribolovu z orodjem, ki mu omejuje manevriranje (ne pa vlečne vrvi). Ponoči rdeča nad belo (plovilo z vlečno mrežo zelena nad belo), podnevi dva stožca, spojena s konicama. Motorna plovila in jadrnice se mu umikajo.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "kocar",
		area: "svjetla-znakovi",
		term: "plovilo z vlečno mrežo (koča)",
		definition:
			"Ribiško plovilo, ki vleče mrežo. Ponoči kaže zeleno nad belo okroglo lučjo.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "peljarski-brod",
		area: "svjetla-znakovi",
		term: "pilotska ladja",
		definition:
			"Ladja v službi pilotaže. Ponoči kaže belo nad rdečo okroglo lučjo, podnevi pa dviga zastavo H.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-nesposobno-za-manevar",
		area: "svjetla-znakovi",
		term: "plovilo, ki ne more manevrirati",
		aka: ["ni sposobno za manever"],
		definition:
			"Plovilo, ki zaradi okvare ali druge izredne okoliščine ne more manevrirati niti se umakniti s poti. Ponoči ima dve rdeči okrogli luči navpično, podnevi dve krogli. V megli da dolg in dva kratka signala.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-u-manevriranju",
		area: "svjetla-znakovi",
		term: "plovilo z omejeno sposobnostjo manevriranja",
		aka: ["omejena sposobnost manevriranja"],
		definition:
			"Plovilo, ki zaradi dela, ki ga opravlja, ne more zaviti, kakor želi. Ponoči ima rdečo, belo, rdečo okroglo luč, podnevi kroglo, dvojni stožec in kroglo.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-ograniceno-gazom",
		area: "svjetla-znakovi",
		term: "plovilo, omejeno z ugrezom",
		definition:
			"Plovilo, ki mu veliki ugrez (globina trupa pod vodo) omejuje zavijanje. Ponoči ima tri rdeče okrogle luči, podnevi valj. Ne smeš ga ovirati.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-koje-cisti-mine",
		area: "svjetla-znakovi",
		term: "plovilo, ki čisti mine",
		definition:
			"Plovilo, ki odstranjuje mine. Ponoči ima tri zelene luči, podnevi tri krogle (vrh jambora in dve ob straneh). Ne približuj se mu bliže od 1000 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "usidreno-plovilo",
		area: "svjetla-znakovi",
		term: "zasidrano plovilo",
		definition:
			"Plovilo, ki stoji na sidru. Ponoči ima belo okroglo luč, podnevi eno črno kroglo spredaj. V megli hitro zvoni z zvonom približno 5 sekund vsako minuto.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "nasukano-plovilo",
		area: "svjetla-znakovi",
		term: "nasedlo plovilo",
		definition:
			"Plovilo, ki je sedlo na dno. Ponoči ima sidrne luči in dve rdeči okrogli luči, podnevi tri krogle. V megli da tri udarce zvona, zvonjenje in spet tri udarce. Nasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "plovilo-s-roniocima",
		area: "svjetla-znakovi",
		term: "plovilo s potapljači",
		definition:
			"Plovilo, zaposleno s potapljaškimi deli. Kaže togo zastavo A, visoko vsaj 1 m, kar mora tudi, če je krajše od 12 m.",
		lesson: "svjetla-posebnih-plovila",
	},
	{
		id: "zastava-a",
		area: "svjetla-znakovi",
		term: "zastava A",
		aka: ["potapljaška zastavica"],
		definition:
			"Belo-modra signalna zastava, s katero plovilo, zaposleno s potapljaškimi deli, pokaže, da so potapljači v vodi. Od zastave A ali druge potapljaške oznake se drži najmanj 50 m.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "zastava-h",
		area: "svjetla-znakovi",
		term: "zastava H",
		definition:
			"Belo-rdeča signalna zastava, ki jo pilotska ladja podnevi dviga. V Mednarodnem signalnem kodeksu pomeni »Imam pilota na krovu«.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "ronilacki-balon",
		area: "svjetla-znakovi",
		term: "potapljaška boja",
		aka: ["potapljaška oznaka", "potapljaški plovec"],
		definition:
			"Rumena ali oranžna boja s premerom vsaj 30 cm, ki jo potapljač vleče po površini in ki kaže, kje je. Mesto potapljanja se označi z oranžno ali rdečo bojo. Ko ju vidiš, upočasni in ju obpluj v širokem loku, najmanj 50 m.",
		lesson: "plovidba-uz-obalu",
	},
	{
		id: "kugla",
		area: "svjetla-znakovi",
		term: "krogla",
		definition:
			"Črn okrogel dnevni znak. Ena krogla pomeni zasidrano, dve ne more manevrirati, tri nasedlo; tri krogle nosi tudi plovilo, ki čisti mine. Nasedlemu plovilu, krajšemu od 12 m, ni treba kazati dveh dodatnih rdečih luči in treh krogel.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-stozac",
		area: "svjetla-znakovi",
		term: "stožec (dnevni znak)",
		definition:
			"Črn dnevni znak v obliki stožca. S konico navzdol kaže jadrnico, ki pluje tudi z motorjem.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak-valjak",
		area: "svjetla-znakovi",
		term: "valj (dnevni znak)",
		definition:
			"Črn dnevni znak v obliki valja. Nosi ga plovilo, omejeno z ugrezom.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dvostruki-stozac",
		area: "svjetla-znakovi",
		term: "dvojni stožec",
		aka: ["dvojni stožec, spojen z osnovama"],
		definition:
			"Dva stožca, spojena z osnovama, črn dnevni znak. Plovilo z omejeno sposobnostjo manevriranja ga ima med dvema kroglama, vlečnik in vlek pa, kadar je vlek daljši od 200 m.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "pjescani-sat",
		area: "svjetla-znakovi",
		term: "peščena ura",
		aka: ["dva stožca, spojena s konicama"],
		definition:
			"Dva črna stožca, spojena s konicama, eden nad drugim. To je dnevni znak plovila, ki prav lovi ribe, ne glede na njegovo dolžino.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "dnevni-znak",
		area: "svjetla-znakovi",
		term: "dnevni znak",
		definition:
			"Črna oblika (krogla, stožec, valj, dvojni stožec), ki jo plovilo podnevi dviga, običajno na jamboru, namesto posebnih luči. Kaže, kaj plovilo počne.",
		lesson: "dnevni-znakovi",
	},
	{
		id: "lebdjelica",
		area: "svjetla-znakovi",
		term: "lebdeče plovilo",
		definition:
			"Plovilo na zračni blazini. Ko pluje nad vodo, ne da bi izpodrivalo vodo, poleg luči motornega plovila prižge še rumeno bliskajočo okroglo luč.",
		lesson: "svjetla-motornih-plovila",
	},
	{
		id: "najmanji-domet-svjetala",
		area: "svjetla-znakovi",
		term: "najmanjši domet luči",
		definition:
			"Najmanjša razdalja v navtičnih miljah, na kateri se mora luč videti. Večje plovilo ima večji domet: jamborna luč pod 12 m 2 NM, od 50 m 6 NM.",
		lesson: "vrste-i-sektori-svjetala",
	},
	{
		id: "kratki-signal",
		area: "svjetla-znakovi",
		term: "kratek signal",
		definition:
			"Zvok sirene ali piščali, ki traja približno 1 sekundo, medtem ko dolg signal traja 4 do 6 sekund.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-signal",
		area: "svjetla-znakovi",
		term: "dolg signal",
		aka: ["dolgi signal"],
		definition:
			"Zvok sirene ali piščali, ki traja 4 do 6 sekund. Enako dolgo traja pri manevru in v megli.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "brodska-zvizdaljka",
		area: "svjetla-znakovi",
		term: "ladijska piščal",
		aka: ["sirena"],
		definition:
			"Naprava, s katero plovilo daje zvočne signale. Plovilo 12 m in daljše jo mora imeti, 20 m in daljše tudi zvon, 100 m in daljše pa gong.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "zvono",
		area: "svjetla-znakovi",
		term: "zvon",
		definition:
			"Ladijski zvon za signale v megli. Plovilo 20 m in daljše ga mora imeti; zasidrano in nasedlo plovilo se z njim oglaša.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "gong",
		area: "svjetla-znakovi",
		term: "gong",
		definition:
			"Kovinska zvočna naprava ob zvonu. Plovilo 100 m in daljše ga mora imeti, zasidrano ga v megli oglaša zadaj na krmi.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "en kratek signal",
		definition:
			"Pomeni: spreminjam kurz v desno. Motorno plovilo ga da s sireno ali piščaljo, ko se plovila vidijo.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "dva kratka signala",
		definition:
			"Pomenita: spreminjam kurz v levo. Motorno plovilo ju da s sireno ali piščaljo, ko se plovila vidijo.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "tri-kratka-signala",
		area: "svjetla-znakovi",
		term: "trije kratki signali",
		definition:
			"Pomenijo: vozim vzvratno. Motorno plovilo jih da s sireno ali piščaljo, ko se plovila vidijo.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "pet-kratkih-signala",
		area: "svjetla-znakovi",
		term: "pet kratkih signalov",
		aka: ["5 kratkih", "pet kratkih in hitrih"],
		definition:
			"Opozorilo (pet ali več hitrih zvokov): ne razumem tvojega namena, pozor. Daješ jih tudi, ko se plovilo, ki se mora umakniti, ne umika.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "jedan-dugi-signal-pred-zavojem",
		area: "svjetla-znakovi",
		term: "en dolg signal pred ovinkom",
		aka: ["1 dolg"],
		definition:
			"Signal, ki ga daš, ko se približuješ ovinku ali rtu, za katerim ne vidiš drugih plovil. Plovilo z druge strani odgovori prav tako z enim dolgim signalom.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-jedan-kratki-signal",
		area: "svjetla-znakovi",
		term: "dva dolga in en kratek signal",
		aka: ["2 dolga in 1 kratek"],
		definition:
			"Prehitevanje v ozkem kanalu: plovilo zadaj sporoča, da želi mimo na desni strani plovila pred sabo.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dva-duga-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "dva dolga in dva kratka signala",
		aka: ["2 dolga in 2 kratka"],
		definition:
			"Prehitevanje v ozkem kanalu: plovilo zadaj sporoča, da želi mimo na levi strani plovila pred sabo.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "dugi-kratki-dugi-kratki-signal",
		area: "svjetla-znakovi",
		term: "dolg, kratek, dolg, kratek signal",
		aka: ["soglasje k prehitevanju"],
		definition:
			"Odgovor plovila spredaj: strinjam se s prehitevanjem. Brez tega soglasja v ozkem kanalu ne prehitevaš.",
		lesson: "zvucni-signali-u-manevru",
	},
	{
		id: "zvucni-signali-u-magli",
		area: "svjetla-znakovi",
		term: "zvočni signali v megli",
		aka: ["signali za meglo"],
		definition:
			"Signali, s katerimi se plovila oglašajo, ko se ne vidijo. Ponavljajo se v presledkih, ki niso daljši od 2 minut, zasidrana in nasedla plovila pa zvonijo vsaj enkrat na minuto.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "jedan-dugi-signal-u-magli",
		area: "svjetla-znakovi",
		term: "en dolg signal v megli",
		definition:
			"Daje ga motorno plovilo, ki se premika skozi vodo. Ponavlja se v presledkih, ki niso daljši od 2 minut.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dva-duga-signala-u-magli",
		area: "svjetla-znakovi",
		term: "dva dolga signala v megli",
		definition:
			"Daje ga motorno plovilo, ki je na poti, vendar stoji. Ponavlja se v presledkih, ki niso daljši od 2 minut.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "dugi-i-dva-kratka-signala",
		area: "svjetla-znakovi",
		term: "dolg in dva kratka signala",
		definition:
			"V megli ga dajejo jadrnica, ribič, vlečnik ter plovilo, ki ne more manevrirati, plovilo z omejeno sposobnostjo manevriranja ali plovilo, omejeno z ugrezom.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "brza-zvonjava",
		area: "svjetla-znakovi",
		term: "hitro zvonjenje",
		definition:
			"Hitro zvonjenje z zvonom približno 5 sekund, vsako minuto. Tako se v megli oglaša zasidrano plovilo; od 100 m še z gongom na krmi.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "tri-udarca-zvona",
		area: "svjetla-znakovi",
		term: "trije udarci zvona",
		definition:
			"Trije ločeni udarci zvona pred hitrim zvonjenjem in po njem. Tako se v megli oglaša nasedlo plovilo.",
		lesson: "zvucni-signali-u-magli",
	},
	{
		id: "sos",
		area: "svjetla-znakovi",
		term: "SOS",
		aka: ["trije kratki, trije dolgi, trije kratki"],
		definition:
			"Signal v sili s svetlobo ali zvokom: trije kratki, trije dolgi, trije kratki (... --- ...). Daje se samo, kadar so življenja v resni nevarnosti.",
		lesson: "signali-pogibelji",
	},
	{
		id: "neprekidno-trubljenje",
		area: "svjetla-znakovi",
		term: "neprekinjeno trobljenje",
		definition:
			"Signal v sili: neprekinjen zvok sirene ali katere koli druge zvočne naprave.",
		lesson: "signali-pogibelji",
	},
	{
		id: "pucnji-u-razmaku-od-minute",
		area: "svjetla-znakovi",
		term: "streli v razmiku ene minute",
		definition: "Signal v sili: streli v razmiku približno ene minute.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-padobranska-raketa",
		area: "svjetla-znakovi",
		term: "rdeča raketa s padalom",
		aka: ["rdeča padalska raketa", "rdeča raketa"],
		definition:
			"Signal v sili: raketa, ki se dvigne visoko in na padalu počasi pada, svetleč rdeče.",
		lesson: "signali-pogibelji",
	},
	{
		id: "crvena-rucna-buktinja",
		area: "svjetla-znakovi",
		term: "rdeča ročna bakla",
		definition: "Signal v sili: rdeča luč, ki jo držiš v roki in močno sveti.",
		lesson: "signali-pogibelji",
	},
	{
		id: "narancasti-dim",
		area: "svjetla-znakovi",
		term: "oranžni dim",
		definition:
			"Signal v sili: oranžni dim iz dimne škatle. Daje se samo, kadar so življenja v resni nevarnosti.",
		lesson: "signali-pogibelji",
	},
	{
		id: "dizanje-i-spustanje-rasirenih-ruku",
		area: "svjetla-znakovi",
		term: "dvigovanje in spuščanje razširjenih rok",
		definition:
			"Signal v sili brez kakršne koli opreme: počasno in ponavljajoče dvigovanje in spuščanje razširjenih rok.",
		lesson: "signali-pogibelji",
	},
	{
		id: "kvadratna-zastava-s-kuglom",
		area: "svjetla-znakovi",
		term: "kvadratna zastava s kroglo",
		definition:
			"Signal v sili iz COLREG: četverokotna zastava, nad njo ali pod njo pa krogla ali nekaj, kar je podobno krogli.",
	},
	{
		id: "vatra-na-brodici",
		area: "svjetla-znakovi",
		term: "požar na čolnu",
		aka: ["plamen na plovilu"],
		definition:
			"Signal v sili: ogenj na čolnu, ki daje gost dim. Zanj nikoli ne uporabljaj bencina, ker eksplodira.",
		lesson: "signali-pogibelji",
	},
];

export default terms;
