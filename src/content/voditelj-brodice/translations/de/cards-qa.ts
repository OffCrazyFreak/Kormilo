import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "Was sind Seekarten und welche Arten gibt es?",
		reworded: true,
		answer:
			"Die Seekarte (pomorska karta) ist ein Bild des Meeres von oben, mit Küste, Tiefen, Gefahren, Leuchtfeuern und Seezeichen. In Kroatien gibt sie das Kroatische Hydrographische Institut in Split heraus, in Mercatorprojektion, deshalb zeichnest du einen gleichbleibenden Kurs als gerade Linie.\nNach dem Maßstab gibt es, vom kleinsten zum größten:\n1. Generalkarten\n2. Kurskarten\n3. Küstenkarten\n4. Hafenpläne\nJe kleiner die Zahl im Maßstab, desto kleiner ist das Gebiet, aber desto mehr Einzelheiten siehst du. Außerdem gibt es elektronische Karten auf dem Bildschirm.",
		ref: "I.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "Was machst du auf einer Seekarte?",
		reworded: true,
		answer:
			"Auf der Karte plane und verfolge ich die Fahrt:\n1. Ich lese Tiefen, Grundart, Leuchtfeuer, Seezeichen, Gefahren und Ankerverbote\n2. Ich trage die Position des Bootes ein, aus Koordinaten oder aus Peilungen von Objekten an Land\n3. Ich zeichne den Kurs vom Start zum Ziel und lese ihn mit zwei Dreiecken an der Kompassrose ab\n4. Ich messe die Distanz mit dem Zirkel und übertrage sie auf die Breitenskala\n5. Aus Distanz und Geschwindigkeit berechne ich die Fahrtzeit\n6. Ich lese und zeichne Peilungen und Seitenpeilungen sowie Koordinaten, zuerst die Breite (N), dann die Länge (E)\nAußerdem berichtige ich die Karte nach den Nachrichten für Seefahrer (Oglasi za pomorce), denn eine unberichtigte Karte ist nicht verlässlich.",
		ref: "I.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Wie bestimmst du die Position deines Bootes auf der Karte und trägst sie ein?",
		reworded: true,
		answer:
			"Den Standort des Bootes bestimme ich auf mehrere Arten:\n1. Aus zwei oder drei gleichzeitigen Peilungen von Objekten, die in der Karte stehen. Kompasspeilungen berichtige ich zuerst um Deviation und Missweisung. Das Boot ist am Schnittpunkt der Linien, bei drei Peilungen im kleinen Dreieck.\n2. Mit dem Radar, aus Peilung und Abstand zu einem Objekt.\n3. Mit der 45°- und 90°-Regel: Ich peile das Objekt in einer Seitenpeilung von 45° und noch einmal, wenn es querab ist (90°). Die zwischen beiden Peilungen zurückgelegte Strecke ist gleich dem Abstand zum Objekt, wenn es querab ist.\n4. Mit GPS.\n5. Durch Koppeln (zbrojena pozicija), aus Kurs, Geschwindigkeit und Zeit.\nHabe ich Koordinaten, suche ich die Breite auf der seitlichen Skala und die Länge oben oder unten. Der Punkt liegt, wo sich beide Linien schneiden.",
		ref: "I.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Welche Navigationshandbücher musst du kennen?",
		reworded: true,
		answer:
			"Die Handbücher gibt das Kroatische Hydrographische Institut heraus:\n1. Segelhandbuch (Peljar): Häfen, Buchten, Kanäle und Ankerplätze, mit Ansteuerungshinweisen, Winden, Strömungen und Versorgung.\n2. Leuchtfeuerverzeichnis (Popis svjetala): zu jedem Feuer Position, Höhe, Farbe, Wiederkehr, Tragweite, Sektoren und Nebelsignal.\n3. Nautischer Funkdienst (Radio-služba): Küstenfunkstellen, Kanäle und Hinweise zum UKW-Verkehr.\n4. Gezeitentafeln (Tablice morskih mijena): Zeiten und Höhen von Hoch- und Niedrigwasser.\n5. Nachrichten für Seefahrer (Oglasi za pomorce): monatliche Berichtigungen für Karten und Handbücher.\nDie Karte für mein Gebiet wähle ich aus dem Seekartenkatalog.",
		ref: "I.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "Was ist ein Kompass und welche Arten gibt es?",
		reworded: true,
		answer:
			"Der Kompass ist ein Instrument, das die Richtung zeigt, damit du den Kurs halten und peilen kannst. Ich unterscheide den Magnetkompass und den Kreiselkompass (zvrčni kompas). Auf einem Boot (brodica) ist es der Magnetkompass.\nIn einem Kompasskessel aus nichtmagnetischem Material schwimmt in Flüssigkeit eine Rose mit Magnetnadeln. Der Kessel ist kardanisch aufgehängt, den Kurs liest du am Steuerstrich ab, und für die Nacht ist er beleuchtet.\nDer Magnetkompass hat zwei Fehler: die Missweisung durch den Erdmagnetismus und die Deviation durch Eisen und Elektrik an Bord. Deshalb lege ich kein Handy, Werkzeug oder Lautsprecher daneben.",
		ref: "I.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Welche elektronischen Hilfsmittel nutzt du auf dem Boot und wofür sind sie da?",
		reworded: true,
		answer:
			"1. Radar: sendet Funkwellen und empfängt das Echo. Es gibt Peilung und Abstand von Küste und Fahrzeugen, auch bei Nebel und nachts.\n2. Echolot: misst mit einem Ultraschallimpuls die Tiefe unter dem Geber.\n3. Log: misst die Fahrt durchs Wasser.\n4. GPS: liefert aus Satellitensignalen Position, Zeit und Geschwindigkeit über Grund.\n5. Elektronische Seekarte: zeigt meine Position in der Karte in Echtzeit und muss aktuell gehalten werden.\nElektronik kann ausfallen, deshalb habe ich immer eine Papierkarte dabei und kann den Standort ohne GPS bestimmen.",
		ref: "I.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"Was sind Fahrwasser und Betonnung, und wie funktioniert das IALA-System?",
		reworded: true,
		answer:
			"Fahrwasser (plovni putovi) sind die Kanäle, Durchfahrten und Hafenzufahrten, die befahren werden. Die Betonnung (balisaža) ist das System der Zeichen dort: Tonnen, Baken, Feuer und Leuchttürme. In Kroatien setzt sie Plovput, die Regeln stimmt die IALA ab. Die IALA hat zwei Regionen, die sich in den Farben der Lateralzeichen unterscheiden: In Region A (Europa, Adria) ist links Rot und rechts Grün, in Region B (Amerika, Japan, Korea, Philippinen) umgekehrt.\n1. Lateralzeichen: von See zum Hafen links rot, rechts grün.\n2. Kardinalzeichen (schwarz-gelb): Der Name N, E, S oder W sagt, auf welcher Seite du passierst.\n3. Einzelgefahr: schwarz mit rotem Band und zwei schwarzen Bällen.\n4. Sicheres Wasser: senkrechte rot-weiße Streifen und ein roter Ball.\n5. Sonderzeichen: gelb, mit gelbem X.\n6. Neue Gefahr: blau-gelbe Streifen und ein gelbes stehendes Kreuz.",
		correction:
			"Kroatien liegt in der IALA-Region A: Beim Einlaufen in einen Hafen steht das rote Zeichen auf der linken und das grüne auf der rechten Seite.",
		ref: "I.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "Wie werden mechanische Antriebe eingeteilt?",
		reworded: true,
		answer:
			"Verbrennungsmotoren auf Booten teile ich ein:\n1. nach dem Einbauort in Innenborder (im Rumpf) und Außenborder (am Heck)\n2. nach dem Kraftstoff in Benzinmotoren (Otto) und Dieselmotoren\n3. nach dem Arbeitsverfahren in Zweitakter und Viertakter\n4. nach der Zylinderzahl in Einzylinder und Mehrzylinder\nDie Kraft wird meist über einen Propeller übertragen, ein Wassermotorrad hat eine Jetpumpe. Immer häufiger sind auch Elektromotoren.",
		ref: "II.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"Wie funktionieren Diesel- und Ottomotor und wie kommt es in ihnen zur Zündung?",
		reworded: true,
		answer:
			"Ottomotor: Vergaser oder Einspritzung bereiten ein Gemisch aus Benzin und Luft, der Kolben verdichtet es, und nahe dem oberen Totpunkt zündet es der Funke der Zündkerze.\nDer Dieselmotor saugt nur Luft an und verdichtet sie so stark, dass sie sehr heiß wird. Dann spritzt die Hochdruckpumpe über die Einspritzdüse Kraftstoff ein, der sich selbst entzündet, deshalb braucht er keine Zündkerze.\nDer Viertakter arbeitet in vier Takten: Ansaugen, Verdichten, Arbeiten (Expansion) und Ausstoßen, in zwei Kurbelwellenumdrehungen. Der Zweitakter erledigt alles in einer Umdrehung (Ladungswechsel und Verdichtung, dann Verbrennung und Expansion) und hat Kanäle statt Ventile. Kraft liefert nur der Arbeitstakt.",
		ref: "II.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"Wie wird ein Motor angelassen und wie funktionieren Schmierung und Kühlung?",
		reworded: true,
		answer:
			"Vor dem Anlassen prüfe ich Kraftstoff und Kraftstoffzufuhr, Öl, Kühlung, Batterie und ob der Propeller frei ist. Einen Benzinmotor in einem geschlossenen Raum lasse ich erst an, nachdem ich den Raum mit dem Ventilator gelüftet habe, weil Benzindämpfe schwerer als Luft sind und ein Funke sie entzünden kann.\nAnlassen: einen kleinen Außenborder mit dem Startseil oder dem Elektrostarter, einen kleinen Diesel auch von Hand mit Dekompressor, größere Motoren mit dem Elektrostarter aus der Batterie und sehr große mit Druckluft. Der Schalthebel muss im Leerlauf stehen.\nSchmierung: Der Zweitakter bekommt das Öl als Gemisch mit dem Kraftstoff oder dosiert es aus einem Tank. Der Viertakter hat Öl in der Ölwanne, eine Pumpe drückt es durch die Kanäle.\nKühlung:\n1. Luftkühlung mit Gebläse und Rippen\n2. direkte Wasserkühlung, das Seewasser fließt durch den Motor\n3. indirekte Wasserkühlung, Süßwasser, das ein Wärmetauscher mit Seewasser kühlt",
		ref: "II.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"Wie kontrollierst du den Lauf des Motors und welche Instrumente helfen dir dabei?",
		reworded: true,
		answer:
			"Den Motor überwache ich mit den Instrumenten und mit meinen Sinnen.\n1. Manometer: Öldruck.\n2. Thermometer: Temperatur der Kühlflüssigkeit.\n3. Drehzahlmesser: Umdrehungen pro Minute.\n4. Voltmeter: Batterie- und Ladespannung.\n5. Amperemeter: Lade- oder Verbrauchsstrom.\n6. Tankanzeige: Kraftstoffmenge.\nIch höre, ob sich das Geräusch ändert, achte auf Rauch und Kontrollstrahl und prüfe mit der Hand, dass das austretende Wasser nicht heiß ist. Fällt der Öldruck plötzlich, stelle ich den Motor sofort ab.",
		ref: "II.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "Wie erkennst du Störungen am Motor und wie behebst du sie?",
		reworded: true,
		answer:
			"Eine Störung kündigt sich an durch fallenden Öldruck, sinkende Spannung oder Drehzahl, steigende Temperatur, fehlenden Kontrollstrahl, ungewohnte Geräusche, Vibrationen oder Rauch.\n1. Benziner springt nicht an: Ich prüfe Kraftstoff, Zuleitung, Zündkerzen und Reißleine.\n2. Diesel springt nicht an oder geht aus: Ich reinige oder wechsle die Filter und prüfe die Batterie.\n3. Überhitzung ohne Kontrollstrahl: Ich nehme Gas weg, stelle den Motor ab und prüfe Seeventil, Ansaugöffnung und Impeller.\n4. Öldruck fällt: sofort abstellen.\n5. Starke Vibrationen: Motor abstellen und Propeller ansehen.\nPropeller oder Motor fasse ich erst an, wenn er steht und Schlüssel oder Leine abgezogen sind.",
		ref: "II.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"Was musst du über Batterien und Kraftstoff wissen, und welche Vorsichtsmaßnahmen gelten beim Tanken?",
		reworded: true,
		answer:
			"Die Batterie (akumulator) liefert Gleichstrom. Eine Zelle hat 2 V, sechs Zellen geben also 12 V. Reihenschaltung addiert die Spannung, Parallelschaltung die Kapazität. Den Elektrolyten halte ich etwa 1 cm über den Platten und fülle destilliertes Wasser nach. Beim Laden entsteht explosives Gas, deshalb muss der Raum belüftet und funkenfrei sein.\nBenzindämpfe sind schwerer als Luft und sammeln sich unten. Ich nehme genug Kraftstoff mit, plus Reserve.\nBeim Tanken: Boot fest vertäuen, Motor abstellen, nicht rauchen, Löscher bereithalten, Öffnungen schließen und statische Elektrizität ableiten. Danach lüfte ich und starte erst dann den Motor. Gute Praxis ist, dass die Fahrgäste dabei von Bord gehen. Verschütteten Kraftstoff wische ich auf oder binde ihn und spüle ihn nie mit Wasser weg.",
		correction:
			"Lass die Fahrgäste vor dem Tanken aussteigen: Das ist gute Praxis, aber keine Vorschrift.",
		ref: "II.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Welche Bordinstallationen gibt es und wofür dienen sie?",
		reworded: true,
		answer:
			"Die Bordinstallationen sind alle Leitungen und Rohre auf dem Boot:\n1. elektrische Anlage: versorgt Anlasser, Lichter und Geräte\n2. Kraftstoffzufuhr: vom Tank zum Motor\n3. Ölleitungen, zum Beispiel die hydraulische Steuerung\n4. Kühlwasser des Motors\n5. Trink- und Brauchwasser\n6. Leitungen für Bilge und Abwassertanks (Schwarzwasser)\nIch halte sie sauber und in Ordnung und wische jeden Öl- oder Kraftstofffleck sofort weg.",
		ref: "II.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Löschmittel gibt es auf dem Boot?",
		reworded: true,
		answer:
			"Löschmittel sind:\n1. tragbare Feuerlöscher und fest eingebaute Anlagen mit Pulver, Schaum oder CO2\n2. Behelfsmittel: Sand, eine Decke oder ein nasses Tuch, um die Flammen abzudecken\nFür ein kleines Boot ist meist ein Pulverlöscher am besten. Ein Boot mit Wohnraum muss einen tragbaren Löscher mit mindestens 1 kg Pulver, 3 kg CO2 oder 1,8 l Schaum haben. Den Strahl richte ich auf den Fuß der Flammen. Brennenden Kraftstoff und stromführende Anlagen lösche ich nicht mit Wasser.",
		ref: "II.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "Wie verhinderst du, dass Öl ins Meer läuft?",
		reworded: true,
		answer:
			"Öl und Kraftstoff dürfen nicht ins Meer. Motor, Tank und Leitungen halte ich dicht und beobachte den Öldruck.\n1. Altöl und Filter kommen in den Altölbehälter, ich gebe sie an Land ab.\n2. Öliges Bilgenwasser pumpe ich nicht ins Meer, sondern nehme das Öl auf und gebe es im Hafen ab.\n3. Ölvorräte lagere ich so, dass auch bei beschädigter Verpackung nichts auslaufen kann.\n4. Beim Tanken verschütte ich nichts, Verschüttetes wische ich auf und spüle es nie weg.\nKommt es doch zu einem Austritt, stoppe ich die Quelle, grenze den Fleck ein, nehme ihn mit Bindemitteln auf und melde ihn sofort dem Hafenkapitanat (lučka kapetanija) oder unter 195.",
		ref: "II.9",
		source: "qa-doc-question",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt: "Wie entsorgst du Abwasser und Hausmüll vom Boot?",
		reworded: true,
		answer:
			"Sanitäres Abwasser (Schwarzwasser) sammle ich in einem Tank und entleere ihn an einer Absauganlage im Hafen oder in der Marina. Das Ventil des Abwassertanks öffne ich auf See nicht.\nMüll, Plastik und Glas sammle ich in einem Sack oder Eimer und entsorge sie an Land.\nDie Verordnung über Boote, kleine Fahrzeuge und Yachten (NN 13/20) verbietet, Öl, sanitäres Abwasser und Müll ins Meer zu leiten, egal in welchem Abstand zur Küste. MARPOL erlaubt im Mittelmeer nur zerkleinerte Speisereste ab 12 NM.",
		ref: "II.10",
		source: "qa-doc-question",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt:
			"Welche Vorschriften gelten für die Schifffahrt und die Ordnung in Häfen?",
		reworded: true,
		answer:
			"Die wichtigsten Vorschriften sind das Seegesetzbuch (Pomorski zakonik), die Verordnung über die Sicherheit der Seeschifffahrt (NN 52/25 und 40/26), die Hafenordnung (NN 72/21) und die Kollisionsverhütungsregeln. Für Ordnung im Hafen sorgt der Hafenbetreiber, die Aufsicht hat das Hafenkapitanat (lučka kapetanija).\nIm Hafen darfst du nicht baden oder tauchen, kein Feuer machen, keine fremden Leinen verändern und nicht an Seezeichen festmachen.\nVom Ufer hält ein Fahrzeug unter 15 m mindestens 50 m Abstand, eines von 15 m bis unter 30 m 150 m und eines ab 30 m 300 m.\nBis 300 m von der Küste gelten höchstens 8 kn, gleiten darfst du erst weiter als 300 m. Wer in den Hafen einläuft, darf Auslaufende nicht behindern, aber ein Fahrzeug bis 20 m weicht innerhalb 1 NM vor der Einfahrt einem größeren aus.",
		correction:
			"Fahrzeuge unter 15 m fahren mindestens 50 m vom Ufer, von 15 m bis unter 30 m 150 m, ab 30 m 300 m, und gleiten darf man nur weiter als 300 m vom Ufer. Die Verbote im Hafen regelt heute NN 72/21 (Art. 45 und 49): Baden, Schwimmen und Tauchen, Feuer, Anfassen fremder Liegeplätze; Gleitfahrt und Funkverkehr stehen nicht auf dieser Liste.",
		ref: "III.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt:
			"Was legt die Verordnung über Boote und Yachten (Pravilnik o brodicama i jahtama) fest?",
		reworded: true,
		answer:
			"Heute stehen die Regeln für Boote in zwei Verordnungen.\nDie alte Verordnung über Boote und Yachten (NN 27/05 mit Änderungen) regelt noch die Besatzung: die Kategorien A, B und C, die Voraussetzungen und die Prüfungsprogramme.\nDie technischen Regeln stehen jetzt in der Verordnung über Boote, kleine Fahrzeuge und Yachten (NN 13/20 und 52/20):\n1. Bau und technische Anforderungen\n2. Fahrtgebiete\n3. Eintragung der Boote\n4. Prüfungen\n5. Pflichtausrüstung\n6. Verhütung von Verschmutzung",
		correction:
			"Seit dem 01.02.2020 stehen die technischen Regeln für Boote in der Verordnung über Boote, kleine Fahrzeuge und Yachten (Pravilnik o brodicama, čamcima i jahtama, NN 13/20). Die alte Verordnung über Boote und Yachten gilt nur noch für Besatzung und Prüfungen (Kategorien A, B und C).",
		ref: "III.1.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Welche Papiere musst du auf dem Boot haben und was enthält die Fahrterlaubnis (dozvola za plovidbu)?",
		reworded: true,
		answer:
			"Auf einem Boot in Fahrt müssen die Eintragungsbescheinigung des Bootes (upisni list) und der Befähigungsnachweis des Bootsführers sein. Mit UKW-Anlage brauchst du auch die Genehmigung für die Funkstelle, und ein Boot mit einem Motor über 15 kW muss eine gültige Haftpflichtversicherung haben.\nIn der Eintragungsbescheinigung steht unter anderem:\n1. Kennzeichen und Name des Bootes\n2. Eigner und Verwendungszweck\n3. Länge, Motor und Leistung\n4. höchste Personenzahl\n5. Fahrtgebiet und Einschränkungen\n6. Gültigkeit der Prüfung",
		correction:
			"Das Dokument heißt heute Eintragungsbescheinigung des Bootes (upisni list brodice) und nicht Fahrterlaubnis. Die regelmäßige Prüfung ist alle 2 Jahre bei gewerblichen und öffentlichen Booten fällig und alle 5 Jahre bei Booten für den persönlichen Gebrauch, die länger als 7 m oder stärker als 15 kW sind, wenn sie mindestens eines davon haben: eine Toilette, eine geschlossene Küche mit eingebautem Gasgerät, eine Ausführung für mehrtägigen Aufenthalt auf See, einen unter Deck eingebauten Motor oder einen eingebauten Benzintank.",
		ref: "III.1.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "Welche Befähigung muss die Besatzung eines Bootes haben?",
		reworded: true,
		answer:
			"Ein Boot darf führen, wer einen Befähigungsnachweis hat.\nA, ab 15 Jahren: Boot für den persönlichen Gebrauch bis 7 m und 15 kW, in den Gebieten IIIa bis IV.\nB, ab 16 Jahren: Boot für den persönlichen Gebrauch in den Gebieten III und IV sowie Yacht bis 18 m für den persönlichen Gebrauch oder ohne Besatzung gechartert. Mit mehr als 15 kW darfst du erst ab 18 fahren.\nC, ab 18 Jahren, mit ärztlichem Attest und Pflichtausbildung: Fahrten weiter als 12 NM und ein Teil der gewerblichen Boote.\nEin Ruderboot für den persönlichen Gebrauch darf jeder über 12 führen. Ein Wassermotorrad darf nur im Gebiet IIIc fahren.",
		correction:
			"Heute deckt Kategorie A Boote für den persönlichen Gebrauch bis 7 m und 15 kW ab (nicht 6 m und 8 kW), in den Fahrtgebieten IIIa, IIIb, IIIc und IV.",
		ref: "III.1.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"Wofür sind die Hafenkapitanate (lučke kapetanije) in Bezug auf Boot und Besatzung zuständig?",
		reworded: true,
		answer:
			"Das Hafenkapitanat (lučka kapetanija) und seine Außenstellen, was Boot und Besatzung betrifft:\n1. tragen das Boot ein und stellen die Eintragungsbescheinigung aus\n2. führen Erst-, regelmäßige und außerordentliche Prüfungen durch\n3. beim Hafenkapitanat legst du die Prüfung ab und holst den Befähigungsnachweis ab\n4. beglaubigen das Funktagebuch\n5. nehmen Meldungen über Unfälle und Zwischenfälle an\n6. kontrollieren auf See Boot, Ausrüstung, Papiere und Besatzung\nEin Inspektor kann eine Frist zur Mängelbeseitigung setzen, die Fahrt verbieten und die Eintragungsbescheinigung einziehen und einen Bootsführer unter Alkoholeinfluss vom Führen ausschließen.",
		ref: "III.1.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "Welche Fahrtgebiete (područja plovidbe) gibt es?",
		reworded: true,
		answer:
			"Die Fahrtgebiete legen fest, wie weit du fahren darfst, gemessen von der nächsten Küste des Festlands oder einer Insel:\nI: alle Meere\nII: bis 20 NM\nIII: bis 12 NM\nIIIa: bis 6 NM\nIIIb: bis 3 NM\nIIIc: bis 1 NM\nIV: Häfen, Buchten, Flussmündungen und Flüsse, soweit sie von See aus schiffbar sind\nDas Gebiet des Bootes steht in der Eintragungsbescheinigung. Etwas anderes sind die Entwurfskategorien A, B, C und D, sie beschreiben die Bauweise.",
		correction:
			"Die Gebiete II und III sind heute durch die Entfernung bestimmt: II bis 20 NM, III bis 12 NM von der nächsten Küste des Festlands oder einer Insel (NN 13/20, Art. 37). Das Dokument heißt Eintragungsbescheinigung des Bootes (upisni list brodice).",
		ref: "III.1.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Welche Arten und Typen von Booten und Yachten unterscheidest du?",
		reworded: true,
		answer:
			"Nach dem Zweck: Boote für persönliche, gewerbliche und öffentliche Zwecke. Nach dem Antrieb: Ruder, Segel und Motor. Nach der Rumpfform: Verdränger, Gleiter und Katamarane.\nBekannte Typen sind Pasara, Gajeta, Guc, Leut und Batana, dazu kommen Gleitboote, Wassermotorräder, Schlauchboote und Segelboote.\nDie häufigsten Materialien sind GFK und Holz, außerdem Gummi, Aluminium und Stahl.\nEin Boot (brodica) ist länger als 2,5 m (oder hat einen Motor über 5 kW), höchstens 15 m lang und befördert höchstens 12 Fahrgäste. Eine Yacht (jahta) ist länger als 15 m, dient Sport und Erholung und nimmt neben der Besatzung höchstens 12 Fahrgäste mit.",
		ref: "III.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Wie unterscheiden sich traditionelle Boote wie die Gajeta und das Leut?",
		reworded: true,
		answer:
			"Sie unterscheiden sich vor allem in der Form von Bug, Heck und Boden.\n1. Gajeta: spitzer Bug und spitzes Heck, breit und stabil, ein Fischerboot.\n2. Guc: ähnlich wie die Gajeta, aber schmaler.\n3. Leut: spitzer Bug und spitzes Heck, am Bug ein hervorstehender Schnabel (rilo).\n4. Pasara: spitzer Bug und gerade abgeschnittenes Spiegelheck (zrcalo).\n5. Batana: flacher Boden und flaches Heck.",
		ref: "III.2.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Ausrüstung musst du auf dem Boot haben?",
		reworded: true,
		answer:
			"Die Ausrüstung hängt vom Zweck und vom Fahrtgebiet ab. Für ein Boot für den persönlichen Gebrauch:\nÜberall: Anker mit Leine oder Kette und Reserveleine, Poller, 3 Festmacherleinen, Schleppleine, Lampe, Streichhölzer oder Feuerzeug, Pütz mit Ösfass, Müllbehälter, nachts Navigationslichter und eine Rettungsweste für jede Person.\nAb IIIc: Verbandkasten.\nAb IIIb: Reserveanker und Schallsignalgerät.\nAb IIIa: Notsteuerung (Segelboot oder ein einzelner Innenbordmotor).\nAb III: Rettungsring, GNSS, beleuchteter Kompass, Fernglas, Karten und Kartenbesteck, Segelhandbuch und Leuchtfeuerverzeichnis.\nIn II und I: Rettungsinsel oder Beiboot, UKW mit DSC, Raketen, Handfackeln und Rauchsignal, nur in I auch eine EPIRB.\nEin Boot mit einer Höchstgeschwindigkeit von mehr als 20 Knoten braucht in den Fahrtgebieten IIIc bis I einen Radarreflektor. Nimm zur Sicherheit in jedem Fahrtgebiet einen Radarreflektor mit, wenn du nachts oder bei verminderter Sicht fährst. Der Feuerlöscher hängt von Wohnraum und Motor ab, ein Altölbehälter ist bei einem Innenbordmotor nötig.",
		correction:
			"Nach der Ausrüstungstabelle in der Verordnung (NN 13/20) wird ein Erste-Hilfe-Kasten von Fahrtgebiet IIIc bis III verlangt und ein Mittel zur Schallsignalgebung ab IIIb.",
		ref: "III.2.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "Was ist die Stabilität eines Bootes?",
		reworded: true,
		answer:
			"Stabilität ist die Fähigkeit des Bootes, sich von selbst wieder aufzurichten, wenn Welle, Wind oder eine scharfe Kurve es gekrängt haben.\nAm meisten schaden ihr Menschen, die sich auf einer Seite drängen, und verrutschende Ladung. Deshalb kommt Schweres nach unten und in die Mitte, ich verteile die Ladung gleichmäßig und sichere sie, setze die Leute so, dass das Boot gerade liegt, und lade nie mehr, als die Eintragungsbescheinigung erlaubt.",
		ref: "III.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Was musst du über Taue, Anker (sidro) und Knoten wissen, und was ist ein Knoten (uzao)?",
		reworded: true,
		answer:
			"Leinen dienen zum Festmachen, Ankern, Schleppen und Retten. Heute sind sie meist aus Kunstfasern. Ich schütze sie vor Sonne und scharfen Kanten, spüle und trockne sie und ersetze sie, wenn Fasern reißen.\nDer Anker muss sich gut eingraben, gut halten und sich leicht ausbrechen lassen. Bekannte Typen sind Danforth, Hall und Draggen, die Mindestmasse schreibt die Verordnung nach der Rumpflänge vor.\nEin Knoten (uzao) ist eine Art, Tauwerk zu binden, die unter Last hält und sich leicht lösen lässt.\n1. Palstek: Schlinge, die sich nicht zuzieht.\n2. Kreuzknoten: verbindet gleich dicke Leinen.\n3. Schotstek: verbindet verschieden dicke Leinen.\n4. Webeleinstek: schnell an einen Pfahl.\n5. Achtknoten: Stopper am Ende.\n6. Ankerstek: Leine an den Anker.",
		ref: "III.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "Was musst du aus der Meteorologie wissen?",
		reworded: true,
		answer:
			"Das Wetter wird durch Temperatur, Luftdruck, Feuchte, Sicht, Wolken, Niederschlag, Wind und Seegang beschrieben. Ich messe mit Thermometer, Barometer (hPa), Hygrometer und Windmesser.\nDer Wind weht vom höheren zum tieferen Druck. Ein Hoch bedeutet hohen Druck und meist schönes Wetter, ein Tief niedrigen Druck, Wolken und Wind. Ein plötzlicher Druckabfall kündigt Unwetter an.\nIch muss die Winde der Adria kennen, vor allem Bora, Jugo und Nevera, ihre Vorzeichen, die Beaufortskala, Nebel, Gezeiten und Strömungen und wissen, wo ich die Vorhersage bekomme. Vor dem Auslaufen prüfe ich sie immer.",
		correction:
			"Wenn sich die Luft abkühlt, steigt die relative Luftfeuchtigkeit (deshalb entstehen Tau und Nebel), sie sinkt nicht.",
		ref: "III.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "Was musst du über Winde, Meeresströmungen und Wellen wissen?",
		reworded: true,
		answer:
			"Ein Wind heißt nach der Richtung, aus der er weht: N Tramontana, NE Bora, E Levante, SE Jugo, S Ostro, SW Lebić (Libeccio), W Ponente, NW Maestral. Die Bora ist kalt, trocken und böig, der gefährlichste Wind. Der Jugo ist warm und feucht und nimmt allmählich zu. Der Maestral ist ein Tageswind im Sommer, die Nevera ein kurzer, heftiger Sturm. Die Stärke gibt man in Knoten oder auf der Beaufortskala von 0 bis 12 an.\nDie Adriaströmung läuft entlang unserer Küste nach Nordwesten ein und an der italienischen zurück. Meist ist sie schwach, in Engstellen stärker.\nEine Welle hat Höhe, Länge und Periode. Die Windsee entsteht durch den wehenden Wind, die Dünung sind lange Wellen ohne Wind.",
		ref: "III.5.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "Was sind Flut und Ebbe?",
		reworded: true,
		answer:
			"Flut (plima) ist das regelmäßige Steigen und Ebbe (oseka) das Fallen des Meeresspiegels. Sie entstehen durch die Anziehung von Mond und Sonne, wobei der Mond stärker wirkt.\nIn der Adria sind die Gezeiten klein und gemischt: meist zweimal Hoch- und zweimal Niedrigwasser am Tag, manchmal nur je einmal. Der Unterschied beträgt etwa 20 bis 30 cm im Süden und 30 bis 50 cm im Norden, höchstens rund einen Meter.\nAuch Luftdruck und Wind wirken: Bei Jugo und tiefem Druck steht das Meer höher, bei Bora und hohem Druck niedriger. Zeiten und Höhen finde ich in den Gezeitentafeln.",
		ref: "III.5.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt: "Welche Wetterberichte und Warnungen gibt es und wo hörst du sie?",
		reworded: true,
		answer:
			"Den Seewetterbericht mit Warnungen vor Starkwind und Unwetter erstellt der DHMZ, das Seewetterzentrum in Split.\nVor dem Auslaufen lese ich ihn am Aushang des Hafenkapitanats (lučka kapetanija) oder auf meteo.hr.\nAuf See senden ihn Rijeka Radio, Split Radio und Dubrovnik Radio viermal täglich auf Kroatisch und Englisch auf ihren UKW-Kanälen, zu veröffentlichten Zeiten in UTC.\nFür die mittlere Adria läuft auf Kanal 67 ununterbrochen eine Aufzeichnung auf Kroatisch, Englisch, Deutsch und Italienisch.\nFahrzeuge warnen mit einer SECURITE-Meldung vor Gefahren, etwa vor Wetter, das schlechter ist als vorhergesagt.",
		correction:
			"Heute senden die Küstenstationen die Vorhersage (in UTC): Rijeka radio 05:30, 12:30, 19:30 und 00:30, Split radio 05:45, 12:45, 19:45 und 00:45, Dubrovnik radio 06:20, 13:20, 20:20 und 01:20. Split radio sendet auf den Kanälen 07, 21, 23, 28, 81 und 84.",
		ref: "III.5.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Welche Regeln gelten für die Vermeidung von Zusammenstößen auf See?",
		reworded: true,
		answer:
			"Jedes Fahrzeug muss ständig Ausguck halten, mit sicherer Geschwindigkeit fahren und die Gefahr eines Zusammenstoßes einschätzen. Sie besteht, wenn sich die Peilung zum anderen nicht ändert und der Abstand abnimmt. Das Manöver muss rechtzeitig und deutlich sein.\n1. Entgegengesetzte Kurse: Beide Maschinenfahrzeuge drehen nach Steuerbord.\n2. Kreuzende Kurse von Maschinenfahrzeugen: Ausweichen muss, wer das andere an Steuerbord hat.\n3. Überholen: Der Überholende weicht aus.\n4. Segelfahrzeuge: Wer den Wind von Backbord hat, weicht aus, bei gleicher Seite das luvwärtige.\n5. Ein Maschinenfahrzeug weicht Segelfahrzeugen, fischenden Fahrzeugen sowie manövrierunfähigen oder manövrierbehinderten Fahrzeugen aus.\nIm engen Fahrwasser hältst du dich rechts. Im Nebel hat niemand Vorrang: langsamer werden und Signale geben.",
		correction:
			"Heute gilt: Es gibt keine vorgeschriebene Mindestzahl an Grad. Die Kursänderung muss groß genug sein und rechtzeitig erfolgen, damit das andere Fahrzeug sie deutlich bemerkt.",
		ref: "IV.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Welche Lichter und Tagsignale führen Fahrzeuge?",
		reworded: true,
		answer:
			"Lichter brennen von Sonnenuntergang bis Sonnenaufgang und bei schlechter Sicht: weißes Topplicht (225°), Seitenlichter (je 112,5°) rechts grün und links rot, weißes Hecklicht (135°).\nMaschinenfahrzeug: Seitenlichter, Hecklicht und Topplicht, ab 50 m zwei Topplichter. Unter 12 m genügen Seitenlichter und weißes Rundumlicht.\nSegelfahrzeug: Seitenlichter und Hecklicht, kein Topplicht.\nRundumlichter und schwarze Signalkörper:\n1. vor Anker: weiß (ab 50 m zwei); Ball\n2. manövrierunfähig: zweimal Rot; zwei Bälle\n3. auf Grund: Ankerlichter und zweimal Rot; drei Bälle\n4. manövrierbehindert: Rot-Weiß-Rot; Ball, Rhombus, Ball\n5. tiefgangbehindert: dreimal Rot; Zylinder\n6. Trawler Grün-Weiß, anderer Fischer Rot-Weiß; zwei Kegel, Spitzen zusammen\n7. Lotse: Weiß-Rot; Flagge H\nEin Schlepper hat zwei Topplichter (drei bei Anhang über 200 m) und ein gelbes Licht über dem Hecklicht. Ein Segelboot unter Motor zeigt tagsüber einen Kegel, Spitze unten.\nAuf Grund sitzende Fahrzeuge unter 12 m müssen die zwei zusätzlichen roten Lichter und die drei Bälle nicht zeigen.",
		correction:
			"Ein Segelfahrzeug jeder Länge führt Seitenlichter und ein Hecklicht (unter 20 m dürfen sie in einer Laterne an der Mastspitze zusammengefasst sein). Wahlweise darf es an der Mastspitze zwei Rundumlichter führen, oben rot und unten grün, aber nicht zusammen mit der zusammengefassten Laterne (KVR (COLREG) Regel 25).",
		ref: "IV.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Wie manövrierst du das Boot beim Fahren, Anlegen, Ankern (sidrenje) und Festmachen?",
		reworded: true,
		answer:
			"Fahrt: Ich achte auf Wind, Strömung und Wellen; rückwärts wirkt das Ruder wenig, und ein rechtsdrehender Propeller zieht das Heck dann nach Backbord. Wellen nehme ich unter kleinem Winkel von vorn.\nAnlegen: Fender und Leinen bereite ich vorher vor. Ich fahre langsam an, möglichst mit dem Bug gegen Wind oder Strömung.\nFestmachen: längsseits mit Vorleine, Achterleine und Spring, oder mit dem Heck zum Kai und dem Bug am Anker oder an der Muring.\nAnkern: Ich prüfe Tiefe, Grund und Verbote, fahre gegen den Wind an, lasse den Anker hinab, stecke Kette und gehe leicht zurück, damit er sich eingräbt. Bei gutem Wetter 3- bis 4-fache senkrechte Entfernung vom Grund zur Bugrolle, bei Wind mehr. Dann prüfe ich an Landmarken, ob er hält.",
		correction:
			"Rechne beim Ankern bei schönem Wetter mit dem 3- bis 4-Fachen der senkrechten Entfernung vom Grund zur Bugrolle, und wenn es weht, gib noch mehr aus.",
		ref: "IV.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Wie arbeitest du bei Gefahr und Verschmutzung mit dem Such- und Rettungsdienst (MRCC) zusammen?",
		reworded: true,
		answer:
			"Suche und Rettung auf See leitet das MRCC Rijeka, die Hafenkapitanate und ihre Außenstellen helfen.\nIn Seenot rufe ich es unter 195 oder 112 an oder sende MAYDAY auf UKW-Kanal 16, mit DSC-Gerät zuerst mit der DISTRESS-Taste. Ich sage, wer ich bin, meine genaue Position, was los ist, welche Hilfe ich brauche und wie viele wir sind. Dann bleibe ich erreichbar und folge den Anweisungen.\nHöre ich einen fremden Notruf, helfe ich, soweit ich meine Leute nicht gefährde, und melde mich bei der Zentrale.\nVerschmutzung melde ich so schnell wie möglich mit genauer Position dem Hafenkapitanat (lučka kapetanija) oder unter 195 und warte auf Anweisungen.",
		correction:
			"Du rufst das MRCC Rijeka unter 195 an, daneben 112 und UKW-Kanal 16 (die ältere Nummer 9155 gilt nicht mehr).",
		ref: "IV.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Welche Notzeichen (signali opasnosti) kennst du?",
		reworded: true,
		answer:
			"Funk und Elektronik: MAYDAY per Sprechfunk (Kanal 16), DSC-Alarm, EPIRB und Radartransponder (SART).\nOptisch: rote Fallschirmrakete oder Handfackel, Raketen mit roten Sternen, oranger Rauch, Flammen auf dem Boot, langsames Heben und Senken der ausgebreiteten Arme, die Flaggen N und C sowie eine viereckige Flagge mit einem Ball oder ballähnlichen Gegenstand darüber oder darunter.\nAkustisch: ununterbrochenes Tönen und Knallsignale in Abständen von etwa einer Minute.\nSOS (dreimal kurz, dreimal lang, dreimal kurz) mit Licht oder Schall.\nZur Erkennung aus der Luft dienen ein oranges Tuch mit schwarzem Quadrat und Kreis und Farbe im Wasser. Diese Signale gebe ich nur in echter Seenot.",
		correction:
			"Gekreuzte Ruder stehen nicht auf der internationalen Liste der Notzeichen (KVR (COLREG), Anhang IV) und fehlen deshalb in der Antwort.",
		ref: "IV.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Wie überlebst du auf See?",
		reworded: true,
		answer:
			"Im Wasser muss ich oben bleiben und Wärme sparen.\n1. Ich ziehe sofort die Rettungsweste an und blase sie auf.\n2. Im kalten Wasser atme ich ruhig und gerate nicht in Panik.\n3. Ich behalte die Kleidung an und bedecke den Kopf, wenn ich kann.\n4. Ich schwimme nicht ziellos, das kostet Kraft und kühlt aus.\n5. Ich bleibe beim Boot, wenn es schwimmt, und halte mich an allem fest, was schwimmt.\n6. Ich ziehe die Knie zur Brust und verschränke die Arme, in der Gruppe rücken wir eng zusammen.\nUnterkühlung beginnt mit Zittern, dann folgen Verwirrtheit und Schläfrigkeit, deshalb muss so früh wie möglich Hilfe gerufen werden.",
		ref: "IV.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Welche Rettungsmittel müssen auf dem Boot vorhanden sein?",
		reworded: true,
		answer:
			"Die Rettungsmittel hängen vom Zweck und vom Fahrtgebiet ab. Auf einem Boot für den persönlichen Gebrauch:\n1. eine Rettungsweste für jede Person, zugelassen und in passender Größe, auch für Kinder\n2. ein Rettungsring ab Gebiet III\n3. eine Rettungsinsel oder ein Beiboot in den Gebieten II und I\nIn II und I hat die Weste eine Pfeife und ein selbstzündendes Licht, ebenso bei Booten, die schneller als 20 kn sind und nachts fahren.\nPersönliche Mittel sind Weste, Ring, Überlebensanzug und Kälteschutz, gemeinschaftliche das Rettungsboot und die Rettungsinsel.",
		correction:
			"Nach der Ausrüstungstabelle sind Pfeife und selbstleuchtendes Licht an der Weste in den Fahrtgebieten (područja plovidbe) II und I und auf Booten Pflicht, die schneller als 20 kn sind und nachts fahren.",
		ref: "IV.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Welche Quellen für Verletzungen gibt es auf dem Boot und was nutzt du für die Erste Hilfe?",
		reworded: true,
		answer:
			"Ursachen von Verletzungen:\n1. durch Hitze: heißer Auspuffkrümmer, Feuer, Sonne\n2. mechanisch: Sturz auf nassem Deck, Stoß an der Ausrüstung, Finger in der Leine, Propeller\n3. chemisch: Batteriesäure, Abgase, Kraftstoff\nFür die Erste Hilfe habe ich den Verbandkasten (in I und II einen Apothekenschrank), trocken, an bekanntem Platz und mit gültigem Inhalt. Verbrennungen kühle ich lange mit Wasser und decke sie mit steriler Gaze ab, Säure spüle ich mit viel Wasser weg, Unterkühlte wickle ich in Decken oder Rettungsfolie. Wenn nötig, rufe ich 112 oder 195 oder melde mich auf Kanal 16, für ärztlichen Rat PAN PAN MEDICO.",
		ref: "IV.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "Was ist das GMDSS und wie funktioniert es?",
		reworded: true,
		answer:
			"GMDSS ist das weltweite Seenot- und Sicherheitsfunksystem, seit 1999 voll in Kraft. Es verbindet terrestrische und Satellitenverbindungen, sodass ein Notruf immer irgendwo ankommt.\nDSC sendet eine digitale Meldung auf UKW-Kanal 70 mit MMSI und Position. Nach der DISTRESS-Taste folgt ein gesprochenes MAYDAY auf Kanal 16. Eine EPIRB meldet den Notfall über Satellit, ein SART erscheint auf dem Radar der Retter.\nDie Seegebiete:\nA1: Reichweite einer UKW-Küstenfunkstelle mit DSC\nA2: außerhalb A1, Reichweite einer MF-Küstenfunkstelle\nA3: außerhalb A1 und A2, im Bereich des Satellitendienstes, den das Schiff hat\nA4: alles außerhalb von A1, A2 und A3\nDie kroatischen Gewässer sind A1.",
		correction:
			"Heute gilt: A3 ist das Gebiet außerhalb von A1 und A2 in Reichweite eines anerkannten Satellitendienstes, den das Schiff hat (Inmarsat etwa von 70° Nord bis 70° Süd), und A4 ist alles außerhalb von A1, A2 und A3 (die Polargebiete über 70° N und S). Ein Schiff mit einem anerkannten Satellitendienst, der das Polargebiet abdeckt (z. B. Iridium), ist dort in A3.",
		ref: "D.1",
		source: "qa-doc-question",
	},
];

export default studyCards;
