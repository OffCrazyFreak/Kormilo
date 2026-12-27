import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Cosa sono le carte nautiche e quali tipi esistono?",
		reworded: true,
		answer:
			"La carta nautica (pomorska karta) è un'immagine del mare vista dall'alto, con la costa, le profondità, i pericoli, i fari e i segnali. In Croazia la pubblica l'Istituto idrografico croato di Spalato, in proiezione di Mercatore, per cui una rotta costante si traccia come una linea retta.\nPer scala, dalla più piccola alla più grande, le carte sono:\n1. carte generali\n2. carte di rotta\n3. carte costiere\n4. piani dei porti\nPiù è piccolo il numero della scala, più piccola è la zona coperta, ma con più dettagli. Esistono anche le carte elettroniche, visualizzate su uno schermo.",
		ref: "I.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Cosa fai su una carta nautica?",
		reworded: true,
		answer:
			"Sulla carta preparo e seguo la navigazione:\n1. leggo profondità, tipo di fondale, fari, segnali, pericoli e divieti di ancoraggio\n2. segno la posizione della barca, dalle coordinate o dai rilevamenti di oggetti a terra\n3. traccio la rotta dal punto di partenza a quello di arrivo e la leggo con due squadrette sulla rosa dei venti\n4. misuro la distanza con il compasso e la riporto sulla scala delle latitudini\n5. da distanza e velocità calcolo il tempo di navigazione\n6. leggo e traccio rilevamenti e rilevamenti polari, e le coordinate, prima la latitudine (N) poi la longitudine (E)\nInoltre correggo la carta con gli Avvisi ai naviganti (Oglasi za pomorce), perché una carta non corretta non è affidabile.",
		ref: "I.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "Come determini e riporti sulla carta il punto nave?",
		reworded: true,
		answer:
			"Posso determinare il punto nave in diversi modi:\n1. Con due o tre rilevamenti contemporanei di oggetti riportati sulla carta. I rilevamenti bussola li correggo prima per deviazione e declinazione. La barca è nel punto in cui le linee si incrociano, con tre rilevamenti dentro il piccolo triangolo.\n2. Con il radar, da rilevamento e distanza di un solo oggetto.\n3. Con la regola dei 45° e 90°: osservo l'oggetto a 45° dalla prua e di nuovo quando è al traverso (90°). La distanza percorsa tra le due osservazioni è uguale alla distanza dall'oggetto quando è al traverso.\n4. Con il GPS.\n5. Con il punto stimato (zbrojena pozicija), da rotta, velocità e tempo.\nSe ho le coordinate, cerco la latitudine sulla scala laterale e la longitudine su quella in alto o in basso. Il punto è dove le due linee si incrociano.",
		ref: "I.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Quali manuali di navigazione devi conoscere?",
		reworded: true,
		answer:
			"Le pubblicazioni sono edite dall'Istituto idrografico croato:\n1. Portolano (Peljar): porti, baie, canali e ancoraggi, con istruzioni per l'entrata, venti, correnti e rifornimenti.\n2. Elenco dei fari e dei segnali da nebbia (Popis svjetala): per ogni faro posizione, altezza, colore, periodo, portata, settori e segnale da nebbia.\n3. Radioservizi (Radio-služba): stazioni radio costiere, canali e istruzioni per il traffico VHF.\n4. Tavole di marea (Tablice morskih mijena): orari e altezze dell'alta e della bassa marea.\n5. Avvisi ai naviganti (Oglasi za pomorce): correzioni mensili di carte e pubblicazioni.\nLa carta della mia zona la scelgo nel Catalogo delle carte nautiche.",
		ref: "I.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Cos'è la bussola e quali tipi esistono?",
		reworded: true,
		answer:
			"La bussola è uno strumento che indica la direzione, così puoi mantenere la rotta e prendere rilevamenti. Distinguo la bussola magnetica e la girobussola (zvrčni kompas). Su una barca c'è quella magnetica.\nNel mortaio di materiale non magnetico una rosa con aghi magnetici galleggia in un liquido. Il mortaio è sospeso a sospensione cardanica, la rotta si legge alla linea di fede e di notte è illuminato.\nLa bussola magnetica ha due errori: la declinazione, dovuta al magnetismo terrestre, e la deviazione, dovuta al ferro e agli impianti elettrici di bordo. Per questo vicino non lascio telefono, attrezzi o altoparlanti.",
		ref: "I.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt: "Quali strumenti elettronici usi sulla barca e a cosa servono?",
		reworded: true,
		answer:
			"1. Radar: emette onde radio e ne riceve l'eco. Dà rilevamento e distanza della costa e delle unità, anche nella nebbia e di notte.\n2. Ecoscandaglio: misura con un impulso a ultrasuoni la profondità sotto il trasduttore.\n3. Solcometro (log): misura la velocità rispetto all'acqua.\n4. GPS: dai segnali dei satelliti ricava posizione, ora e velocità rispetto al fondo.\n5. Carta elettronica: mostra la mia posizione sulla carta in tempo reale e va tenuta aggiornata.\nL'elettronica può guastarsi, perciò ho sempre la carta di carta e so determinare la posizione senza GPS.",
		ref: "I.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Cosa sono il canale navigabile e il segnalamento (balisaža), e come funziona il sistema IALA?",
		reworded: true,
		answer:
			"Le vie navigabili (plovni putovi) sono i canali, i passaggi e gli accessi ai porti che si percorrono. Il segnalamento (balisaža) è il sistema dei segnali su di esse: boe, mede, fanali e fari. In Croazia li installa Plovput e le regole le coordina la IALA. La IALA ha due regioni che si distinguono per i colori dei segnali laterali: nella regione A (Europa, Adriatico) il rosso è a sinistra e il verde a dritta, nella regione B (Americhe, Giappone, Corea, Filippine) è il contrario.\n1. Segnali laterali: dal mare verso il porto, rosso a sinistra e verde a dritta.\n2. Segnali cardinali (neri e gialli): il nome N, E, S o W dice da quale lato passare.\n3. Pericolo isolato: nero con una fascia rossa e due sfere nere.\n4. Acque sicure: strisce verticali rosse e bianche e una sfera rossa.\n5. Segnale speciale: giallo, con una X gialla.\n6. Nuovo pericolo: strisce blu e gialle e una croce gialla diritta.",
		correction:
			"La Croazia è nella regione IALA A: entrando in un porto il segnale rosso sta a sinistra e quello verde a dritta.",
		ref: "I.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Come si classificano i propulsori meccanici?",
		reworded: true,
		answer:
			"I motori a combustione interna di una barca si dividono:\n1. per posizione in entrobordo (nello scafo) e fuoribordo (a poppa)\n2. per carburante in motori a benzina (Otto) e diesel\n3. per ciclo di lavoro in due tempi e quattro tempi\n4. per numero di cilindri in monocilindrici e pluricilindrici\nLa potenza si trasmette di solito con un'elica, mentre la moto d'acqua ha un idrogetto. Sono sempre più diffusi anche i motori elettrici.",
		ref: "II.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"Come funzionano il motore Diesel e il motore Otto e come avviene l'accensione?",
		reworded: true,
		answer:
			"Motore Otto: il carburatore o l'iniezione preparano una miscela di benzina e aria, il pistone la comprime e la accende la scintilla della candela vicino al punto morto superiore.\nIl motore diesel aspira solo aria e la comprime tanto da scaldarla molto. Poi la pompa ad alta pressione inietta il carburante attraverso l'iniettore e questo si accende da solo, quindi non serve la candela.\nIl quattro tempi lavora in quattro fasi: aspirazione, compressione, espansione e scarico, in due giri dell'albero. Il due tempi fa tutto in un giro (ricambio della carica e compressione, poi combustione ed espansione) e ha le luci al posto delle valvole. Dà potenza solo l'espansione.",
		ref: "II.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"Come si avvia un motore e come funzionano la lubrificazione e il raffreddamento?",
		reworded: true,
		answer:
			"Prima di avviare controllo carburante e alimentazione, olio, raffreddamento, batteria e che l'elica sia libera. Un motore a benzina in un locale chiuso lo avvio solo dopo averlo arieggiato con il ventilatore, perché i vapori di benzina sono più pesanti dell'aria e una scintilla può incendiarli.\nAvviamento: un piccolo fuoribordo con la cordicella o con il motorino elettrico, un piccolo diesel anche a mano con il decompressore, i motori più grandi con il motorino alimentato dalla batteria e quelli molto grandi con aria compressa. La leva del cambio deve essere in folle.\nLubrificazione: il due tempi riceve l'olio miscelato al carburante o lo dosa da un serbatoio. Il quattro tempi ha l'olio nella coppa e una pompa lo spinge nei condotti.\nRaffreddamento:\n1. ad aria, con ventola e alette\n2. ad acqua diretto, con acqua di mare che attraversa il motore\n3. ad acqua indiretto, con acqua dolce che uno scambiatore raffredda con l'acqua di mare",
		ref: "II.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"Come controlli il funzionamento del motore e quali strumenti ti aiutano?",
		reworded: true,
		answer:
			"Controllo il motore con gli strumenti e con i miei sensi.\n1. Manometro: pressione dell'olio.\n2. Termometro: temperatura del liquido di raffreddamento.\n3. Contagiri: giri al minuto.\n4. Voltmetro: tensione della batteria e della ricarica.\n5. Amperometro: corrente di carica o di consumo.\n6. Indicatore di livello: quantità di carburante.\nAscolto se il rumore cambia, guardo il fumo e il getto spia e tocco con la mano l'acqua di scarico, che non deve essere calda. Se la pressione dell'olio cala di colpo, spengo subito il motore.",
		ref: "II.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Come riconosci e risolvi i guasti al motore?",
		reworded: true,
		answer:
			"Un guasto si annuncia con un calo della pressione dell'olio, della tensione o dei giri, l'aumento della temperatura, la mancanza del getto d'acqua, rumori insoliti, vibrazioni o fumo.\n1. Il motore a benzina non parte: controllo carburante, alimentazione, candele e stacco di sicurezza.\n2. Il diesel non parte o si spegne: pulisco o cambio i filtri e controllo la batteria.\n3. Surriscaldamento senza getto: riduco il gas, spengo il motore e controllo la valvola a mare, la presa d'acqua e la girante.\n4. Cala la pressione dell'olio: spengo subito.\n5. Forti vibrazioni: spengo il motore e controllo l'elica.\nTocco l'elica o il motore solo quando è spento e ho tolto la chiave o il cordino.",
		ref: "II.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Cosa devi sapere su batterie e carburante, e quali precauzioni valgono durante il rifornimento?",
		reworded: true,
		answer:
			"La batteria (akumulator) fornisce corrente continua. Una cella ha 2 V, quindi sei celle danno 12 V. Il collegamento in serie somma la tensione, quello in parallelo la capacità. Tengo l'elettrolito circa 1 cm sopra le piastre e rabbocco con acqua distillata. Durante la carica si forma un gas esplosivo, perciò il locale deve essere ventilato e senza scintille.\nI vapori di benzina sono più pesanti dell'aria e si raccolgono sul fondo. Porto carburante a sufficienza, con una riserva.\nDurante il rifornimento: ormeggio bene la barca, spengo il motore, nessuno fuma, l'estintore è pronto, chiudo le aperture e scarico l'elettricità statica. Poi arieggio e solo dopo avvio il motore. È buona pratica far scendere i passeggeri. Il carburante versato lo asciugo o lo assorbo e non lo sciacquo mai via con l'acqua.",
		correction:
			"Fai scendere i passeggeri prima del rifornimento: è una buona pratica, non una norma.",
		ref: "II.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Quali impianti di bordo esistono e a cosa servono?",
		reworded: true,
		answer:
			"Gli impianti di bordo sono tutte le linee e le tubazioni della barca:\n1. impianto elettrico: porta la corrente al motorino d'avviamento, alle luci e agli apparecchi\n2. alimentazione del carburante: dal serbatoio al motore\n3. tubazioni dell'olio, per esempio il timone idraulico\n4. acqua di raffreddamento del motore\n5. acqua potabile e sanitaria\n6. tubazioni di sentina e dei serbatoi delle acque nere\nLi tengo puliti ed efficienti e asciugo subito ogni macchia di olio o carburante.",
		ref: "II.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali mezzi antincendio ci sono sulla barca?",
		reworded: true,
		answer:
			"I mezzi di estinzione sono:\n1. estintori portatili e impianti fissi a polvere, schiuma o CO2\n2. mezzi di fortuna: sabbia, una coperta o un panno bagnato per coprire le fiamme\nPer una barca piccola di solito è migliore l'estintore a polvere. Una barca con alloggio deve avere un estintore portatile di almeno 1 kg di polvere, 3 kg di CO2 o 1,8 l di schiuma. Dirigo il getto alla base delle fiamme. Non uso l'acqua sul carburante che brucia né sugli impianti elettrici sotto tensione.",
		ref: "II.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Come eviti che l'olio finisca in mare?",
		reworded: true,
		answer:
			"Olio e carburante non devono finire in mare. Tengo motore, serbatoio e tubazioni senza perdite e controllo la pressione dell'olio.\n1. Metto l'olio esausto e i filtri nel contenitore per l'olio esausto e li consegno a terra.\n2. Non pompo in mare l'acqua oleosa di sentina: assorbo l'olio e lo consegno in porto.\n3. Conservo le scorte d'olio in modo che non possano perdere neanche se la confezione si danneggia.\n4. Durante il rifornimento evito di versare, e il carburante versato lo asciugo senza mai sciacquarlo via.\nSe c'è comunque uno sversamento, fermo la fonte, circoscrivo la macchia, la raccolgo con materiali assorbenti e avviso subito la capitaneria di porto (lučka kapetanija) o il 195.",
		ref: "II.9",
		source: "qa-doc-question",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt:
			"Come smaltisci le acque di scarico e i rifiuti domestici della barca?",
		reworded: true,
		answer:
			"Raccolgo le acque nere sanitarie in un serbatoio e lo svuoto con l'impianto di aspirazione in porto o in marina. In mare non apro la valvola del serbatoio.\nRaccolgo rifiuti, plastica e vetro in un sacco o in un bidone e li smaltisco a terra.\nIl regolamento su imbarcazioni, piccole barche (čamci) e yacht (NN 13/20) vieta di scaricare olio, acque sanitarie e rifiuti a qualsiasi distanza dalla costa. Nel Mediterraneo la convenzione MARPOL consente solo residui di cibo triturati a 12 NM o oltre.",
		ref: "II.10",
		source: "qa-doc-question",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Quali norme valgono sulla navigazione e sull'ordine nei porti?",
		reworded: true,
		answer:
			"Le norme principali sono il Codice marittimo (Pomorski zakonik), il regolamento sulla sicurezza della navigazione marittima (NN 52/25 e 40/26), il regolamento sull'ordine nei porti (NN 72/21) e le norme per prevenire gli abbordi. L'ordine nel porto è assicurato dall'ente che lo gestisce, con la vigilanza della capitaneria di porto (lučka kapetanija).\nIn porto non si fa il bagno né ci si immerge, non si accendono fuochi, non si toccano gli ormeggi altrui e non ci si ormeggia ai segnali di navigazione.\nDalla costa un'unità sotto i 15 m tiene almeno 50 m, una da 15 a meno di 30 m 150 m e una di 30 m o più 300 m.\nEntro 300 m dalla costa si va al massimo a 8 nodi e si plana solo oltre i 300 m. Chi entra in porto non deve ostacolare chi esce, ma un'unità fino a 20 m entro 1 NM dall'imboccatura lascia libera la rotta a una più grande.",
		correction:
			"Le unità più corte di 15 m navigano ad almeno 50 m dalla riva, da 15 m a meno di 30 m a 150 m, quelle di 30 m o più a 300 m, e in planata si può andare solo oltre i 300 m. I divieti in porto oggi sono stabiliti da NN 72/21 (art. 45 e 49): bagno, nuoto e immersioni, fuochi, toccare gli ormeggi altrui; la planata e il traffico radio non sono in quell'elenco.",
		ref: "III.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt:
			"Cosa stabilisce il Regolamento sulle imbarcazioni e sugli yacht (Pravilnik o brodicama i jahtama)?",
		reworded: true,
		answer:
			"Oggi le regole per le barche si trovano in due regolamenti.\nIl vecchio regolamento sulle imbarcazioni e sugli yacht (NN 27/05 e modifiche) disciplina ancora l'equipaggio: le categorie A, B e C, i requisiti e i programmi d'esame.\nLe norme tecniche sono passate al regolamento su imbarcazioni, piccole barche (čamci) e yacht (NN 13/20 e 52/20):\n1. costruzione e requisiti tecnici\n2. zone di navigazione\n3. iscrizione delle imbarcazioni\n4. visite\n5. dotazioni obbligatorie\n6. prevenzione dell'inquinamento",
		correction:
			"Dal 01/02/2020 le regole tecniche per le barche sono nel Regolamento su imbarcazioni, piccole barche (čamci) e yacht (Pravilnik o brodicama, čamcima i jahtama, NN 13/20). Il vecchio Pravilnik o brodicama i jahtama vale ormai solo per l'equipaggio e gli esami (categorie A, B e C).",
		ref: "III.1.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Quali documenti devi avere sulla barca e cosa contiene la licenza di navigazione (dozvola za plovidbu)?",
		reworded: true,
		answer:
			"In navigazione a bordo ci devono essere il certificato di iscrizione dell'imbarcazione (upisni list) e il certificato di competenza dello skipper (voditelj brodice). Con il VHF serve anche la licenza della stazione radio, e una barca con motore oltre 15 kW deve avere una polizza valida di assicurazione obbligatoria di responsabilità civile.\nNel certificato di iscrizione sono indicati, tra l'altro:\n1. contrassegno e nome della barca\n2. proprietario e destinazione d'uso\n3. lunghezza, motore e potenza\n4. numero massimo di persone\n5. zona di navigazione e limitazioni\n6. scadenza della visita",
		correction:
			"Oggi il documento si chiama certificato di iscrizione dell'imbarcazione (upisni list brodice), non licenza di navigazione. La visita periodica è ogni 2 anni per le barche ad uso commerciale e per servizio pubblico, e ogni 5 anni per le barche da diporto più lunghe di 7 m o più potenti di 15 kW, se hanno almeno una di queste caratteristiche: toilette, cucina chiusa con apparecchio a gas installato, allestimento per soggiornare più giorni in mare, motore installato sotto il ponte o serbatoio della benzina installato.",
		ref: "III.1.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Che qualifica deve avere l'equipaggio di una barca?",
		reworded: true,
		answer:
			"Può condurre una barca chi ha il certificato di competenza.\nA, dai 15 anni: barca per uso personale fino a 7 m e 15 kW, nelle zone da IIIa a IV.\nB, dai 16 anni: barca per uso personale nelle zone III e IV e yacht fino a 18 m per uso personale o noleggiato senza equipaggio. Con un motore oltre 15 kW si può navigare solo dai 18 anni.\nC, dai 18 anni, con certificato medico e formazione obbligatoria: navigazione oltre 12 NM e parte delle barche commerciali.\nUna barca a remi per uso personale può condurla chiunque abbia più di 12 anni. La moto d'acqua è ammessa solo nella zona IIIc.",
		correction:
			"Oggi la categoria A copre le barche per uso personale fino a 7 m e 15 kW (non 6 m e 8 kW), nelle aree IIIa, IIIb, IIIc e IV.",
		ref: "III.1.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Cosa spetta alle capitanerie di porto (lučke kapetanije) riguardo alla barca e all'equipaggio?",
		reworded: true,
		answer:
			"La capitaneria di porto (lučka kapetanija) e le sue sedi distaccate, per quanto riguarda barca ed equipaggio:\n1. iscrivono la barca e rilasciano il certificato di iscrizione\n2. eseguono le visite iniziali, periodiche e occasionali\n3. presso la capitaneria si sostiene l'esame e si ritira il certificato di competenza\n4. vidimano il registro radio\n5. ricevono le denunce di sinistri e inconvenienti\n6. controllano in mare barca, dotazioni, documenti ed equipaggio\nUn ispettore può fissare un termine per eliminare le carenze, vietare la navigazione e ritirare il certificato di iscrizione, e può allontanare dal comando uno skipper sotto l'effetto dell'alcol.",
		ref: "III.1.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Quali sono le aree di navigazione?",
		reworded: true,
		answer:
			"Le zone di navigazione stabiliscono fin dove puoi andare, misurando dalla costa più vicina della terraferma o di un'isola:\nI: tutti i mari\nII: fino a 20 NM\nIII: fino a 12 NM\nIIIa: fino a 6 NM\nIIIb: fino a 3 NM\nIIIc: fino a 1 NM\nIV: porti, golfi, foci dei fiumi e fiumi per il tratto navigabile dal mare\nLa zona della barca è scritta nel certificato di iscrizione. Sono un'altra cosa le categorie di progettazione A, B, C e D, che descrivono la costruzione.",
		correction:
			"Le aree II e III oggi sono definite dalla distanza: II fino a 20 NM e III fino a 12 NM dalla costa più vicina della terraferma o di un'isola (NN 13/20, art. 37). Il documento si chiama certificato di iscrizione dell'imbarcazione (upisni list brodice).",
		ref: "III.1.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Quali tipi di barche e yacht distingui?",
		reworded: true,
		answer:
			"Per destinazione: barche per uso personale, commerciale e pubblico. Per propulsione: a remi, a vela e a motore. Per forma dello scafo: dislocanti, plananti e catamarani.\nTipi noti sono pasara, gajeta, guc, leut e batana, e poi motoscafi, moto d'acqua, gommoni e barche a vela.\nI materiali più comuni sono vetroresina e legno, ma ci sono anche gomma, alluminio e acciaio.\nL'imbarcazione (brodica) è più lunga di 2,5 m (o ha un motore oltre 5 kW), lunga al massimo 15 m e porta non più di 12 passeggeri. Lo yacht (jahta) è più lungo di 15 m, serve per sport e svago e oltre all'equipaggio porta al massimo 12 passeggeri.",
		ref: "III.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"In cosa si distinguono le barche tradizionali come la gajeta e il leut?",
		reworded: true,
		answer:
			"Si distinguono soprattutto per la forma di prua, poppa e fondo.\n1. Gajeta: prua e poppa a punta, larga e stabile, barca da pesca.\n2. Guc: simile alla gajeta, ma più stretto.\n3. Leut: prua e poppa a punta, con un becco sporgente (rilo) a prua.\n4. Pasara: prua a punta e poppa piatta a specchio (zrcalo).\n5. Batana: fondo piatto e poppa piatta.",
		ref: "III.2.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali dotazioni devi avere sulla barca?",
		reworded: true,
		answer:
			"Le dotazioni dipendono dalla destinazione e dalla zona di navigazione. Per una barca per uso personale:\nOvunque: ancora con cima o catena e cima di riserva, bitte, 3 cime d'ormeggio, cima di rimorchio, torcia, fiammiferi o accendino, bugliolo con sassola, contenitore per i rifiuti, fanali di navigazione di notte e un giubbotto di salvataggio per persona.\nDa IIIc: cassetta di pronto soccorso.\nDa IIIb: ancora di riserva e dispositivo di segnalazione acustica.\nDa IIIa: timoneria di emergenza (barca a vela o un solo motore entrobordo).\nDa III: salvagente anulare, GNSS, bussola illuminata, binocolo, carte e strumenti per carteggiare, Portolano ed Elenco dei fari.\nIn II e I: zattera o lancia di salvataggio, VHF DSC, razzi, fuochi a mano e segnale fumogeno, solo in I anche un EPIRB.\nUna barca con velocità massima superiore a 20 nodi deve avere un riflettore radar nelle zone da IIIc a I. Per sicurezza portalo in ogni zona quando navighi di notte o con visibilità ridotta. L'estintore dipende dagli alloggi e dal motore, il contenitore per l'olio esausto serve con un motore entrobordo.",
		correction:
			"Secondo la tabella delle dotazioni del Pravilnik (NN 13/20) la cassetta di pronto soccorso serve dall'area IIIc fino alla III, e il mezzo per le segnalazioni sonore dalla IIIb in poi.",
		ref: "III.2.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Cos'è la stabilità di una barca?",
		reworded: true,
		answer:
			"La stabilità è la capacità della barca di tornare da sola in posizione diritta dopo che un'onda, il vento o una virata brusca l'hanno sbandata.\nLa compromettono soprattutto le persone ammassate su un lato e il carico che si sposta. Per questo metto le cose pesanti in basso e al centro, distribuisco il carico in modo uniforme e lo fisso, sistemo le persone in modo che la barca resti dritta e non carico più di quanto consente il certificato di iscrizione.",
		ref: "III.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Cosa devi sapere su cime, ancore e nodi, e cos'è un nodo marinaresco (uzao)?",
		reworded: true,
		answer:
			"Le cime servono per ormeggiare, ancorare, rimorchiare e soccorrere. Oggi sono quasi tutte di fibre sintetiche. Le proteggo dal sole e dagli spigoli, le sciacquo, le asciugo e le sostituisco quando si rompono dei fili.\nL'ancora deve fare presa bene, tenere e liberarsi facilmente. Tipi noti sono Danforth, Hall e grappino, e il regolamento fissa la massa minima in base alla lunghezza dello scafo.\nIl nodo (uzao) è un modo di legare una cima che tiene sotto carico e si scioglie facilmente.\n1. Gassa d'amante: cappio che non si stringe.\n2. Nodo piano: unisce cime uguali.\n3. Nodo bandiera: unisce cime di diverso diametro.\n4. Nodo parlato: legatura rapida a un palo.\n5. Nodo a otto: fermo in cima.\n6. Nodo d'ancorotto: cima all'ancora.",
		ref: "III.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Cosa devi sapere di meteorologia?",
		reworded: true,
		answer:
			"Il tempo è descritto da temperatura, pressione, umidità, visibilità, nuvole, precipitazioni, vento e stato del mare. Li misuro con termometro, barometro (hPa), igrometro e anemometro.\nIl vento soffia dalla pressione più alta a quella più bassa. L'anticiclone significa alta pressione e tempo in genere bello, il ciclone bassa pressione, nuvole e vento. Un calo brusco della pressione annuncia maltempo.\nDevo conoscere i venti dell'Adriatico, soprattutto bora, scirocco (jugo) e nevera, i segni che li annunciano, la scala Beaufort, la nebbia, le maree e le correnti e sapere dove trovare le previsioni. Prima di salpare le controllo sempre.",
		correction:
			"Quando l'aria si raffredda, l'umidità relativa sale (per questo si formano rugiada e nebbia), non scende.",
		ref: "III.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "Cosa devi sapere su venti, correnti marine e onde?",
		reworded: true,
		answer:
			"Il vento prende il nome dalla direzione da cui soffia: N tramontana, NE bora, E levante, SE scirocco (jugo), S ostro, SW libeccio (lebić), W ponente, NW maestrale. La bora è fredda, secca e a raffiche, la più pericolosa. Lo scirocco è caldo e umido e cresce gradualmente. Il maestrale è il vento diurno estivo, la nevera un temporale breve e violento. La forza si esprime in nodi o sulla scala Beaufort da 0 a 12.\nLa corrente adriatica entra lungo la nostra costa verso nord-ovest e torna lungo quella italiana. Di solito è debole, più forte negli stretti.\nL'onda ha altezza, lunghezza e periodo. Il mare di vento è sollevato dal vento che soffia, l'onda lunga è fatta di onde lunghe senza vento.",
		ref: "III.5.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Cosa sono l'alta e la bassa marea (plima e oseka)?",
		reworded: true,
		answer:
			"L'alta marea (plima) è l'innalzamento periodico del livello del mare, la bassa marea (oseka) il suo abbassamento. Sono causate dall'attrazione della Luna e del Sole, e la Luna agisce di più.\nIn Adriatico le maree sono piccole e miste: di solito due alte e due basse maree al giorno, a volte una sola. Il dislivello è di circa 20-30 cm al sud e 30-50 cm al nord, al massimo circa un metro.\nSul livello incidono anche pressione e vento: con lo scirocco e la bassa pressione il mare è più alto, con la bora e l'alta pressione più basso. Orari e altezze si trovano nelle Tavole di marea.",
		ref: "III.5.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt: "Quali bollettini e avvisi meteo esistono e dove li ascolti?",
		reworded: true,
		answer:
			"Il bollettino marittimo, con gli avvisi di vento forte e maltempo, è preparato dal DHMZ, il Centro meteorologico marino di Spalato.\nPrima di salpare lo leggo sulla bacheca della capitaneria di porto (lučka kapetanija) o su meteo.hr.\nIn mare lo trasmettono quattro volte al giorno, in croato e inglese, Rijeka radio, Split radio e Dubrovnik radio sui loro canali VHF, a orari pubblicati in UTC.\nPer l'Adriatico centrale un bollettino registrato si ripete di continuo sul canale 67, in croato, inglese, tedesco e italiano.\nLe unità segnalano un pericolo, per esempio un tempo peggiore del previsto, con un messaggio SECURITE.",
		correction:
			"Oggi le stazioni costiere trasmettono le previsioni (in UTC): Rijeka radio alle 05:30, 12:30, 19:30 e 00:30, Split radio alle 05:45, 12:45, 19:45 e 00:45, Dubrovnik radio alle 06:20, 13:20, 20:20 e 01:20. Split radio trasmette sui canali 07, 21, 23, 28, 81 e 84.",
		ref: "III.5.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Quali sono le regole per evitare le collisioni in mare?",
		reworded: true,
		answer:
			"Ogni unità deve mantenere una vigilanza continua, navigare a velocità di sicurezza e valutare il rischio di abbordo. Il rischio esiste se il rilevamento dell'altra unità non cambia mentre la distanza diminuisce. La manovra deve essere tempestiva e chiara.\n1. Rotte opposte: le due unità a motore accostano a dritta.\n2. Rotte incrociate tra unità a motore: manovra chi ha l'altra sul proprio lato di dritta.\n3. Sorpasso: manovra chi sorpassa.\n4. Barche a vela: manovra quella con il vento da sinistra, sulle stesse mura quella sopravvento.\n5. L'unità a motore lascia libera la rotta alle barche a vela, a chi sta pescando e a chi non governa o ha manovrabilità limitata.\nIn un canale stretto si tiene il lato di dritta. Nella nebbia nessuno ha la precedenza: si rallenta e si emettono segnali.",
		correction:
			"Oggi vale questo: non è prescritto un numero minimo di gradi. Il cambio di rotta deve essere abbastanza ampio e tempestivo, così che l'altra unità lo noti chiaramente.",
		ref: "IV.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Quali luci e segnali diurni portano le unità?",
		reworded: true,
		answer:
			"I fanali si accendono dal tramonto all'alba e con scarsa visibilità: fanale di testa d'albero bianco (225°), laterali (112,5° ciascuno) verde a dritta e rosso a sinistra, fanale di poppa bianco (135°).\nUnità a motore: laterali, poppa e testa d'albero, da 50 m due fanali di testa d'albero. Sotto i 12 m bastano i laterali e un fanale bianco a 360°.\nBarca a vela: laterali e poppa, senza testa d'albero.\nFanali a 360° e segnali diurni neri:\n1. all'ancora: bianco (due da 50 m); pallone\n2. non governa: due rossi; due palloni\n3. incagliata: fanali di fonda e due rossi; tre palloni\n4. manovrabilità limitata: rosso-bianco-rosso; pallone, bicono, pallone\n5. condizionata dall'immersione: tre rossi; cilindro\n6. strascico verde-bianco, altra pesca rosso-bianco; due coni con le punte unite\n7. pilota: bianco-rosso; bandiera H\nIl rimorchiatore ha due fanali di testa d'albero (tre se il rimorchio supera 200 m) e uno giallo sopra quello di poppa. La barca a vela a motore di giorno mostra un cono con la punta in basso.\nLe unità incagliate sotto i 12 m non sono tenute a mostrare i due fanali rossi aggiuntivi o i tre palloni.",
		correction:
			"Una barca a vela di qualsiasi lunghezza ha le luci laterali e quella di poppa (sotto i 20 m possono essere riunite in un unico fanale in testa d'albero). Se vuole, in testa d'albero può portare due luci visibili su tutto l'orizzonte, rossa sopra e verde sotto, ma non insieme al fanale combinato (COLREG, regola 25).",
		ref: "IV.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Come manovri la barca durante la navigazione, l'accosto, l'ancoraggio e l'ormeggio?",
		reworded: true,
		answer:
			"Navigazione: tengo d'occhio vento, corrente e onde; in retromarcia il timone agisce poco e un'elica destrorsa porta la poppa a sinistra. Prendo le onde di prua con un piccolo angolo.\nAccosto: preparo in anticipo parabordi e cime. Mi avvicino piano, possibilmente con la prua al vento o alla corrente.\nOrmeggio: di fianco con cima di prua, di poppa e spring, oppure di poppa alla banchina e con la prua sull'ancora o sulla trappa.\nAncoraggio: controllo profondità, fondale e divieti, mi avvicino controvento, calo l'ancora, filo catena e do un po' di retromarcia perché faccia presa. Con bel tempo do 3 o 4 volte la distanza verticale tra il fondale e il musone di prua, con vento di più. Poi controllo con riferimenti a terra che tenga.",
		correction:
			"Per ancorare con bel tempo dai da 3 a 4 volte la distanza verticale tra il fondale e il musone di prua, e quando soffia vento dai ancora di più.",
		ref: "IV.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Come collabori con il servizio di ricerca e soccorso (MRCC) in caso di pericolo e di inquinamento?",
		reworded: true,
		answer:
			"La ricerca e il soccorso in mare sono diretti dall'MRCC di Rijeka (Fiume), con l'aiuto delle capitanerie di porto e delle sedi distaccate.\nIn pericolo lo chiamo al 195 o al 112, oppure lancio il MAYDAY sul canale VHF 16, con il DSC premendo prima il tasto DISTRESS. Dico chi sono, la posizione esatta, cosa succede, che aiuto serve e quanti siamo. Poi resto in ascolto e seguo le istruzioni.\nSe sento la chiamata di soccorso di un altro, aiuto per quanto posso senza mettere in pericolo i miei e informo il centro.\nSegnalo un inquinamento il prima possibile, con la posizione esatta, alla capitaneria di porto (lučka kapetanija) o al 195 e aspetto istruzioni.",
		correction:
			"Chiami l'MRCC Rijeka al 195, oltre al 112 e al canale VHF 16 (il vecchio numero 9155 non vale più).",
		ref: "IV.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Quali segnali di pericolo conosci?",
		reworded: true,
		answer:
			"Radio ed elettronica: MAYDAY a voce (canale 16), allarme DSC, EPIRB e transponder radar (SART).\nVisivi: razzo a paracadute o fuoco a mano rosso, razzi a stelle rosse, fumo arancione, fiamme sulla barca, alzare e abbassare lentamente le braccia tese, le bandiere N e C e una bandiera quadrata con un pallone o un oggetto simile sopra o sotto.\nAcustici: suono continuo di una tromba e spari a intervalli di circa un minuto.\nSOS (tre brevi, tre lunghi, tre brevi) con luce o suono.\nPer l'identificazione dall'aria ci sono un telo arancione con un quadrato e un cerchio neri e il colorante in acqua. Uso questi segnali solo in caso di vero pericolo.",
		correction:
			"I remi incrociati non sono nell'elenco internazionale dei segnali di soccorso (COLREG, Allegato IV), perciò sono stati tolti dalla risposta.",
		ref: "IV.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Come sopravvivi in mare?",
		reworded: true,
		answer:
			"In acqua devo galleggiare e conservare il calore.\n1. Indosso e gonfio subito il giubbotto di salvataggio.\n2. In acqua fredda respiro lentamente e non mi faccio prendere dal panico.\n3. Non mi tolgo i vestiti e copro la testa se posso.\n4. Non nuoto senza meta, perché consumo forze e mi raffreddo.\n5. Resto vicino alla barca se galleggia e mi aggrappo a ciò che galleggia.\n6. Porto le ginocchia al petto e incrocio le braccia, in gruppo ci stringiamo.\nL'ipotermia inizia con i brividi, poi arrivano confusione e sonnolenza, perciò bisogna chiamare aiuto il prima possibile.",
		ref: "IV.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Quali mezzi di salvataggio devono esserci sulla barca?",
		reworded: true,
		answer:
			"I mezzi di salvataggio dipendono dalla destinazione e dalla zona di navigazione. Su una barca per uso personale:\n1. un giubbotto di salvataggio per persona, omologato e della taglia giusta, anche per i bambini\n2. un salvagente anulare dalla zona III in poi\n3. una zattera o una lancia di salvataggio nelle zone II e I\nIn II e I il giubbotto ha un fischietto e una luce ad accensione automatica, e lo stesso vale per le barche oltre i 20 nodi che navigano di notte.\nI mezzi individuali sono giubbotto, salvagente, tuta e protezione termica, quelli collettivi la scialuppa e la zattera.",
		correction:
			"Secondo la tabella delle dotazioni, il fischietto e la luce ad accensione automatica sul giubbotto sono obbligatori nelle aree II e I e sulle barche più veloci di 20 kn che navigano di notte.",
		ref: "IV.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Quali sono le fonti di lesioni sulla barca e cosa usi per il primo soccorso?",
		reworded: true,
		answer:
			"Fonti di infortunio:\n1. termiche: collettore di scarico caldo, incendio, sole\n2. meccaniche: caduta sul ponte bagnato, urto contro l'attrezzatura, dita nella cima, elica\n3. chimiche: acido della batteria, gas di scarico, carburante\nPer il primo soccorso ho la cassetta di pronto soccorso (in I e II l'armadietto), all'asciutto, in un posto noto e con contenuto non scaduto. Raffreddo a lungo le ustioni con acqua e le copro con garza pulita, sciacquo l'acido con molta acqua e avvolgo chi è ipotermico in coperte o in un telo termico. Se serve chiamo il 112 o il 195, oppure uso il canale 16, e per un consiglio medico PAN PAN MEDICO.",
		ref: "IV.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Cos'è il GMDSS e come funziona?",
		reworded: true,
		answer:
			"Il GMDSS è il sistema mondiale di soccorso e sicurezza in mare, pienamente operativo dal 1999. Collega le comunicazioni terrestri e satellitari, così una chiamata di soccorso arriva sempre a qualcuno.\nIl DSC invia un messaggio digitale sul canale VHF 70, con il numero MMSI e la posizione. Dopo il tasto DISTRESS segue il MAYDAY a voce sul canale 16. L'EPIRB segnala il pericolo via satellite e il SART compare sul radar dei soccorritori.\nLe aree:\nA1: portata di una stazione costiera VHF con DSC\nA2: oltre A1, portata di una stazione costiera MF\nA3: oltre A1 e A2, nella copertura del servizio satellitare che la nave possiede\nA4: tutto ciò che è fuori da A1, A2 e A3\nLe acque croate sono A1.",
		correction:
			"Oggi vale questo: A3 è l'area al di fuori di A1 e A2 entro la portata di un servizio satellitare riconosciuto di cui la nave dispone (Inmarsat circa da 70° nord a 70° sud), e A4 è tutto ciò che sta al di fuori di A1, A2 e A3 (le aree polari sopra i 70° N e S). Una nave con un servizio satellitare riconosciuto che copre l'area polare (ad esempio Iridium) vi rientra in A3.",
		ref: "D.1",
		source: "qa-doc-question",
	},
];

export default studyCards;
