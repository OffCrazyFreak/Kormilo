import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: practical tasks and topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-085",
		area: "motoristika",
		level: "B",
		prompt:
			"Motorarten (Zweitakt- und Viertaktmotor, Benzin und Diesel, erkläre die Unterschiede)",
		answer:
			"Nach Einbauort: Innenbordmotor und Außenbordmotor. Nach Arbeitsweise: Zweitaktmotor und Viertaktmotor.\nBenzinmotor (Otto): Das Gemisch aus Luft und Kraftstoff bildet der Vergaser oder die Einspritzung, und der Funke der Zündkerze zündet es. Diesel: Er saugt nur Luft an, verdichtet sie, sodass sie sich erhitzt, und die Einspritzdüse spritzt den Kraftstoff ein, der sich von selbst entzündet. Ein Diesel hat weder Zündkerze noch Vergaser.\nEin Viertaktmotor hat vier Takte und zwei Umdrehungen der Kurbelwelle pro Arbeitsspiel und hat Ventile. Ein Zweitaktmotor hat zwei Takte und eine Umdrehung und hat keine Ventile, sondern Kanäle im Zylinder.",
		ref: "Übung 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-086",
		area: "motoristika",
		level: "B",
		prompt: "Welche Takte hat ein Viertaktmotor?",
		reworded: true,
		answer:
			"1. Ansaugen: Der Kolben geht nach unten, das Einlassventil ist offen und das Gemisch strömt ein (beim Diesel Luft).\n2. Verdichten: Beide Ventile sind geschlossen, der Kolben geht nach oben und verdichtet.\n3. Arbeiten (Expansion, Arbeitstakt): Das Gemisch verbrennt und die Gase drücken den Kolben nach unten. Nur dieser Takt liefert Leistung.\n4. Ausstoßen: Das Auslassventil öffnet sich, der Kolben geht nach oben und schiebt die Gase hinaus.",
		ref: "Übung 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "Wie wird ein Motor geschmiert?",
		reworded: true,
		answer:
			"Zweitakt-Benzinmotor: Das Öl kommt als Mischung in den Kraftstoff, das Verhältnis steht in der Anleitung des Herstellers.\nViertaktmotor: Das Öl ist im Kurbelgehäuse, die Ölpumpe drückt es durch Kanäle, und den Stand prüfst du mit dem Ölmessstab.\nFällt der Öldruck plötzlich ab, stelle den Motor sofort ab.",
		ref: "Übung 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-088",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Wer weicht wem aus, wenn sich ein Segelfahrzeug und ein Schlepper begegnen, und bei Leeseite (zavjetrina), Luvseite (privjetrina) und Steuerbordseite (desni bok)?",
		reworded: true,
		answer:
			"Ein Schlepper, der manövrierbehindert ist (Lichter Rot, Weiß, Rot), hat Vorrang (prednost) vor einem Segelfahrzeug, also weicht das Segelfahrzeug aus.\nZwei Segelfahrzeuge: Haben sie den Wind auf verschiedenen Seiten, weicht das aus, das den Wind von Backbord (lijevi bok) hat. Haben sie den Wind auf derselben Seite, weicht das Fahrzeug in Luv aus (näher am Wind). Die Windseite bestimmst du nach dem Großsegel: Der Wind kommt von der Seite, die der Seite des Großsegels gegenüberliegt.\nKreuzende Kurse (križanje) zweier Maschinenfahrzeuge: Ausweichpflichtig ist das Fahrzeug, das das andere an seiner Steuerbordseite hat. Entgegengesetzte Kurse (protukurs): Beide drehen nach Steuerbord.\nEin Fahrzeug, das aus dem Hafen ausläuft, hat Vorrang vor einem, das einläuft. Innerhalb von 1 NM vor der Hafeneinfahrt weichen Fahrzeuge bis 20 m aber trotzdem größeren aus.",
		ref: "Übung 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Wie löschst du ein Feuer bei verschiedenen Brandarten?",
		reworded: true,
		answer:
			"Lösche sofort, zuerst mit einem tragbaren Feuerlöscher. Es gibt Löscher mit Pulver, Schaum oder CO2, und für ein kleines Boot ist meistens Pulver am besten. Ein Behelfsmittel ist Sand, eine Decke oder ein nasses Tuch, mit dem du die Flammen abdeckst. Auf dem Feuerlöscher steht, für welche Brandklassen er gedacht ist und bis wann er gültig ist.\nBrennenden Kraftstoff oder brennendes Öl lösche nicht mit Wasser, denn Wasser verteilt es. Elektrische Anlagen lösche nicht mit Wasser, solange sie unter Spannung stehen.\nRichte den Strahl auf den Fuß der Flammen. Brennt der Motorraum, öffne die Luke nicht weit, denn dann führst du Luft zu.",
		ref: "Übung 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"Welche Ausrüstung musst du auf einem Boot von 7 m Länge und mehr haben?",
		reworded: true,
		answer:
			"Die heutige Verordnung (Pravilnik, NN 13/20 und NN 52/20) teilt die Ausrüstung nicht nach Länge ein, sondern nach Fahrtgebiet (područje plovidbe). Ein Boot von 7 m führt dasselbe wie ein kürzeres im selben Fahrtgebiet. Die Länge ändert das Ankergewicht (für 7 m Hauptanker 9 kg, Zweitanker 4 kg), die Schleppleine (4 Bootslängen) und den Poller (bei mehr als 6 m auch am Heck).\nÜberall: ein Anker mit Leine oder Kette, 3 Festmacher, so lang wie das Boot und nicht kürzer als 5 m, eine Schleppleine, eine wasserdichte Taschenlampe, Streichhölzer oder ein Feuerzeug, ein Eimer mit Schöpfer, ein Abfallbehälter, nachts die Navigationslichter, eine Rettungsweste für jede Person, und bei einem Innenbordmotor ein Altölbehälter und ein Bindemittel. Ein Boot mit Unterkunftsraum braucht einen Feuerlöscher mit mindestens 1 kg Pulver, 3 kg CO2 oder 1,8 l Schaum, und ein offenes Boot mit einem Außenbord-Benzinmotor von mehr als 25 kW am Spiegel und einem tragbaren Tank im Freien einen Feuerlöscher mit mindestens 2 kg Pulver, 5 kg CO2 oder 1,8 l Schaum, in allen Fahrtgebieten.\nFür das Fahrtgebiet III (bis 12 NM, deine Kategorie B) außerdem: ein Erste-Hilfe-Kasten, ein Reserveanker, ein Schallsignalgerät, Notsteuerung (Segelfahrzeug oder ein Innenbordmotor), ein Rettungsring, GNSS, ein beleuchteter Kompass, ein Fernglas, aktuelle Seekarten, Kartenbesteck, das Segelhandbuch für kleine Schiffe (Peljar za male brodove) und das Leuchtfeuerverzeichnis (Popis svjetala i signala za maglu). Ein Boot mit einer Höchstgeschwindigkeit von mehr als 20 Knoten braucht in den Fahrtgebieten IIIc bis I einen Radarreflektor. Nimm zur Sicherheit in jedem Fahrtgebiet einen Radarreflektor mit, wenn du nachts oder bei verminderter Sicht fährst.\nWas sich um 7 m herum noch ändert: Kategorie A darf nur ein Boot bis 7 m und 15 kW fahren, und ein Boot für den persönlichen Gebrauch (osobna brodica), das länger als 7 m oder stärker als 15 kW ist, hat alle 5 Jahre eine regelmäßige Prüfung (redovni pregled), wenn es mindestens eines davon hat: eine Toilette, eine geschlossene Kombüse mit eingebautem Gasgerät, eine Ausführung für mehrtägigen Aufenthalt auf See, einen Motor unter Deck oder einen fest eingebauten Benzintank.",
		ref: "Übung 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt:
			"Welche Instrumente hast du am Instrumentenbrett und was zeigen sie an?",
		reworded: true,
		answer:
			"Das Manometer zeigt den Öldruck an. Das Thermometer die Temperatur der Kühlflüssigkeit (und des Öls). Der Drehzahlmesser die Umdrehungen pro Minute. Das Voltmeter die Batteriespannung und die Ladespannung. Das Amperemeter die Stärke des Lade- oder Verbrauchsstroms. Die Tankanzeige, wie viel Kraftstoff da ist.\nDen Motor überwachst du auch mit dem Gehör (Änderung des Geräuschs), mit den Augen (Rauch, Kühlwasser-Kontrollstrahl) und durch Fühlen am Austrittswasser.\nNormal sind etwa 60 bis 80 °C und ein Öldruck von etwa 3 bar, je nach Motor.",
		ref: "Übung 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt: "Was machst du, wenn der Motor überhitzt?",
		answer:
			"Nimm das Gas auf Standgas zurück, beobachte die Temperatur und prüfe den Seewassereinlass: Ist das Seewasserventil offen, und gibt es beim Außenbordmotor einen Kontrollstrahl an der Seite des Gehäuses.\nWenn kein Wasser austritt (kein Strahl), die Temperatur weiter steigt oder der Überhitzungsalarm aktiv bleibt, stelle den Motor ab und suche die Ursache. Oft ist es ein abgenutzter Impeller oder ein verstopfter Seewassereinlass (Tüte, Algen).\nDer Motor kann auch bei einem gleichmäßigen Kontrollstrahl überhitzen. Fällt der Öldruck plötzlich ab, stelle den Motor sofort ab.",
		ref: "Übung 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"Wie sieht man die Lichter eines Bootes von vorn und von der Seite, in allen Kombinationen?",
		reworded: true,
		answer:
			"Das Topplicht (jarbolno svjetlo) ist weiß und leuchtet über 225°, das Hecklicht (krmeno svjetlo) ist weiß und leuchtet über 135°, und die Seitenlichter (bočna svjetla) leuchten über je 112,5°: rechts grün, links rot.\nVon vorn siehst du Topplicht, Rot und Grün. Von Steuerbord (desni bok) siehst du Topplicht und Grün, von Backbord (lijevi bok) Topplicht und Rot, von achtern nur das Hecklicht.\nSiehst du beide Seitenlichter zusammen: Das Fahrzeug fährt direkt auf dich zu. Siehst du nur das weiße Hecklicht: Du siehst es von hinten.\nEin Motorboot (brodica) unter 7 m mit einer Höchstgeschwindigkeit von höchstens 7 kn darf nur ein weißes Rundumlicht (kružno svjetlo) führen (Seitenlichter, wenn möglich). Ein Maschinenfahrzeug unter 12 m darf Seitenlichter und ein weißes Rundumlicht führen, eines von 12 bis unter 50 m Topplicht, Seitenlichter und Hecklicht, und eines ab 50 m zwei Topplichter (das hintere höher).\nEin Segelfahrzeug unter Segeln führt Seitenlichter und Hecklicht, kein Topplicht. Unter 20 m darf es eine Dreifarbenlaterne (trobojna svjetiljka) im Masttopp führen. Wahlweise darf es im Masttopp Rot über Grün als Rundumlichter hinzufügen, aber nicht zusammen mit der Dreifarbenlaterne.\nEin gelbes Schlepplicht (žuto svjetlo) über dem Hecklicht bedeutet, dass das Fahrzeug etwas schleppt.\nRundumlichter übereinander, von oben nach unten: zwei rote: manövrierunfähig (nesposoban za manevar); Rot-Weiß-Rot: manövrierbehindert (ograničen manevriranjem); drei rote: tiefgangbehindert (ograničen gazom); Grün-Weiß: Trawler (koćar); Rot-Weiß: fischendes Fahrzeug (ribar); Weiß-Rot: Lotsenfahrzeug (peljar). Ein Fahrzeug vor Anker (usidreno) zeigt vorn ein weißes Rundumlicht und ab 50 m achtern ein weiteres, tiefer. Ein Fahrzeug auf Grund (nasukano) führt die Ankerlichter (svjetla sidrenja) und zwei rote Rundumlichter senkrecht übereinander.\nEin Schlepper führt zwei Topplichter senkrecht übereinander (drei, wenn der Anhang länger als 200 m ist), Seitenlichter, Hecklicht und ein gelbes Licht über dem Hecklicht.\nAuf Grund sitzende Fahrzeuge unter 12 m müssen die zwei zusätzlichen roten Lichter und die drei Bälle nicht zeigen.",
		ref: "Übung 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Lies die Position des Schiffes ab",
		answer:
			"Eine Position besteht aus zwei Zahlen: zuerst die geografische Breite (N), dann die Länge (E), zum Beispiel 43° 25,6' N, 16° 38,7' E. Ein Grad hat 60 Minuten, und die Minuten schreibst du mit einer Dezimalstelle.\nDie Breitenskala liegt am linken und rechten Rand der Karte, die Längenskala am oberen und unteren Rand.",
		ref: "Übung 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Lies den Kurs des Schiffes ab",
		answer:
			"Der Kurs ist der Winkel zwischen Nord und dem Bug, die Peilung (azimut) ist der Winkel zwischen Nord und einem Objekt. Beide werden von 0° bis 360° im Uhrzeigersinn gezählt.\nKurs aus der Karte: Lege ein Kursdreieck an die Kurslinie vom Start- zum Zielpunkt, schiebe es mit dem zweiten, ohne es zu drehen, bis seine Kante durch den Mittelpunkt der nächsten Kompassrose geht, und lies dann am Rand der Rose den Winkel ab. Um dich nicht um 180° zu irren, stell dir den Bug im Mittelpunkt der Rose vor, in die Richtung, in die du fährst.\nDer Gegenkurs ist der Kurs plus oder minus 180° (45° ergibt 225°).",
		ref: "Übung 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-096",
		area: "karte-navigacija",
		level: "common",
		prompt: "Miss die Entfernung",
		answer:
			"Setze eine Spitze des Stechzirkels auf den Startpunkt, die andere auf den Zielpunkt. Ändere den Abstand nicht und trage den Zirkel auf die Breitenskala am linken oder rechten Kartenrand, etwa auf Höhe der Route. Lies Seemeilen und Kabellängen ab.\nMiss nie auf der Längenskala, weil eine Längenminute kürzer ist als eine Seemeile.\n1 NM (nautička milja) sind 1852 m und entsprechen 1 Breitenminute, und 1 Kabellänge ist ein Zehntel einer Seemeile. Die Strecke ist Geschwindigkeit mal Zeit, und ein Knoten (čvor) ist eine Seemeile pro Stunde.",
		ref: "Übung 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-097",
		area: "plovne-oznake",
		level: "B",
		prompt: "Lies die Angabe eines Lichts ab",
		answer:
			"Die Reihenfolge der Angabe ist Farbe, Kennung (ritam), Wiederkehr (s), Höhe (m) und Tragweite (M). Farben: B weiß, C rot, Z grün, Ž gelb.\nFl (Bl) Blitz, Oc (Pk) unterbrochenes Feuer, Iso (Izo) Gleichtaktfeuer (Licht und Dunkelheit gleich lang), LFl (DBl) Langblitz (langer Blitz) von mindestens 2 s, Q (K) schnelle und VQ (VK) sehr schnelle Blitze.\nBeispiel: B C Bl(4) 10s 21m 15-10M bedeutet ein weißes und rotes Licht, Gruppen zu vier Blitzen alle 10 s, 21 m über dem Meer, das weiße ist 15 Seemeilen weit zu sehen und das rote 10 Seemeilen.\nEin weißer Sektor kennzeichnet oft die Zufahrt, garantiert aber keine sichere Durchfahrt auf der ganzen Strecke. Prüfe vor einer Kursänderung deine Position, die Sektorgrenzen und Gefahren auf der Seekarte. Pot ist der verdeckte Sektor (zatamnjenje), in dem das Licht nicht zu sehen ist.",
		ref: "Übung 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Wo dürfen Schiffe mit gefährlicher Ladung ankern, und wie ist das gekennzeichnet?",
		reworded: true,
		answer:
			"Auf der Seekarte wird ein Ankerplatz für Schiffe mit gefährlicher Ladung durch einen Anker im gestrichelten Rahmen gekennzeichnet. Ein schwarzer aufrechter Anker ist ein Ankerplatz für alle anderen Schiffe, und ein durchgestrichener Anker ein Ankerverbot.\nAn Land steht an jedem Ende eines Unterwasserkabels oder einer Rohrleitung eine weiße Tafel mit einem schwarzen Anker, der auf dem Kopf steht: nicht ankern. Über Kabeln und Rohrleitungen ist das Ankern verboten, und auch in Fahrwassern ankerst du nicht.\nAuch das Segelhandbuch (Peljar) nennt Ankerplätze für Schiffe mit gefährlicher Ladung. Besondere Regeln für ein Boot in der Nähe eines solchen Ankerplatzes gibt die Vorschrift nicht, also ankerst du wie sonst: bei schönem Wetter Kette in der 3- bis 4-fachen senkrechten Entfernung vom Grund zur Bugrolle.",
		ref: "Übung 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"Wie sieht das Kardinalsystem der Zeichen aus, und welche Blitze haben sie?",
		reworded: true,
		answer:
			"Ein Kardinalzeichen (kardinalna oznaka) steht neben einer Gefahr und sagt dir, auf welcher Seite das sichere Wasser liegt. Sein Name ist die Seite, auf der du vorbeifährst: Am Nordzeichen fährst du nördlich vorbei.\nNord: beide Kegel mit der Spitze nach oben, Schwarz über Gelb, weißes Licht ununterbrochen (Q oder VQ).\nOst: Basis an Basis, Schwarz, gelbes Band, Schwarz, 3 Blitze (VQ(3) 5s oder Q(3) 10s).\nSüd: beide mit der Spitze nach unten, Gelb über Schwarz, 6 Blitze und ein langer (VQ(6)+LFl 10s oder Q(6)+LFl 15s).\nWest: Spitze an Spitze, Gelb, schwarzes Band, Gelb, 9 Blitze (VQ(9) 10s oder Q(9) 15s).\nDie Spitzen der Kegel zeigen, wo das Schwarz ist. Die Zahl der Blitze folgt der Uhr: 3, 6, 9, und Nord ist 12.",
		ref: "Übung 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt:
			"Wie sind Jugo, Bora (bura) und Maestral, und woran erkennst du sie?",
		reworded: true,
		answer:
			"Bora (NE): kalt und trocken, weht vom Land plötzlich und in Böen (refule), kann Orkanstärke erreichen und ist der gefährlichste Wind der Adria. Angekündigt wird sie durch eine weiße Wolkenkappe über den Küstengebirgen, trockene, klare Luft und steigenden Druck. Sobald du die Zeichen siehst, steuere sofort den nächsten Schutz an.\nJugo (Scirocco, SE): warm und feucht, weht gleichmäßig vom Meer, baut sich allmählich auf und wirft große, lange Wellen auf, mit Wolken und Regen. Angekündigt wird er durch fallenden Druck, Dunst im Südosten und immer mehr Wolken.\nMaestral (NW): ein angenehmer Sommerwind, setzt vormittags ein, ist am frühen Nachmittag am stärksten und flaut gegen Sonnenuntergang ab. Ein regelmäßiger Maestral bedeutet stabiles Schönwetter. Nachts löst ihn der schwache Burin ab, ein Wind vom Land.\nMeeresspiegel: Bei der Bora ist er niedriger (Ebbe), beim Jugo höher (Flut).",
		ref: "Übung 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Wie gehst du beim Einlaufen in einen Hafen oder eine Marina mit seitlichen Wellen um?",
		reworded: true,
		answer:
			"Auch bei der Hafeneinfahrt lass Wind und Wellen nicht in die Seite schlagen, denn eine seitliche Welle neigt und kentert ein kleines Boot am leichtesten. Nimm sie schräg auf den Bug (nie senkrecht).\nLiegt die Einfahrt seitlich zu den Wellen, fahre nicht geradeaus, sondern im Zickzack (kreuzen), sodass du die Wellen ständig schräg nimmst.\nIm Hafen fährst du mit der kleinsten sicheren Geschwindigkeit ein und aus und achtest auf schwimmende Leinen, weil sie sich um den Propeller wickeln können. Fällt der Motor aus, hält ein Treibanker (zavlačno sidro) den Bug zu den Wellen.\nPraxistipp, kein Prüfungsstoff: Bereite Fender und Leinen vor der Einfahrt vor, warte eine Ruhepause zwischen Gruppen größerer Wellen ab und halte genug Fahrt, damit das Boot dem Ruder gehorcht.",
		ref: "Übung 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"Einen Palstek (pašnjak) und einen Ankerstek (sidreni uzao) knüpfen",
		answer:
			"Der Palstek ist eine feste Schlaufe am Ende einer Leine, die sich nicht zuzieht, zum Festmachen an einem Poller und zum Retten einer Person.\nSo knüpfst du ihn: Mach im stehenden Ende eine kleine Schlaufe, führe das laufende Ende von unten durch die Schlaufe, führe es von hinten um das stehende Ende und dann wieder durch dieselbe Schlaufe zurück, und zieh fest. Merkhilfe: Der Hase kommt aus dem Loch, läuft um den Baum und geht zurück ins Loch.\nDer Ankerstek bindet eine Leine an den Ankerring oder an den Schäkel der Ankerkette:\n1. Führe das laufende Ende zweimal durch den Ankerring oder den Kettenschäkel. Lass den zweiten Törn etwas locker.\n2. Lege das Ende über das stehende Ende und führe es unter beiden Törns hindurch. Das ist der erste halbe Schlag.\n3. Führe das Ende noch einmal um das stehende Ende und durch die Schlaufe, die du gerade gemacht hast. Das ist der zweite halbe Schlag.\n4. Zieh fest und binde das Ende mit dünner Leine am stehenden Ende fest, denn den Anker bindest du nicht jeden Tag los.\nÜbe beide Knoten an einer echten Leine, bis die Bewegungen in den Händen sitzen.",
		ref: "Übung 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Deinen Namen buchstabieren",
		answer:
			"Ist die Verbindung schlecht oder das Wort schwierig, ersetzt du jeden Buchstaben durch ein Wort aus der internationalen Tafel (međunarodna tablica sricanja). Nie durch erfundene Wörter.\nA Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nDie Buchstaben Č, Ć, Đ, Š und Ž stehen nicht in der Tafel: Buchstabiere den Grundbuchstaben und sage bei Bedarf, dass er ein diakritisches Zeichen (kvačica) trägt. Ziffern: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (Prüfungsfragen schreiben oft nur die erste Hälfte, zum Beispiel nada, una, biso).\nBeispiel: Galeb ist Golf, Alfa, Lima, Echo, Bravo. Sprich langsam und deutlich.",
		ref: "Übung 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Eine SECURITE-Meldung senden",
		answer:
			"SECURITE ist eine Warnung vor einer Gefahr für die Schifffahrt, zum Beispiel vor einem treibenden Baumstamm oder einem erloschenen Licht.\nDie Ankündigung geht auf Kanal 16 hinaus: SECURITE dreimal, ALLE FUNKSTELLEN (svim postajama) dreimal, HIER IST (ovdje) und dreimal der Bootsname, dann sagst du, auf welchem Arbeitskanal du die Information gibst.\nDie Meldung selbst gibst du auf diesem Arbeitskanal: was gesehen wurde, wo (Position) und wann, dann OUT (gotovo).",
		ref: "Übung 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "Was sind die Teile einer Funkstelle?",
		reworded: true,
		answer:
			"Eine UKW-Seefunkanlage hat vier Teile: den Sender-Empfänger (empfängt und sendet), das Handmikrofon (Hörer, Mikrofon und Sprechtaste), die Antenne und die Stromversorgung (Gleichstrom, meist eine 12-V-Batterie).\nHauptbedienelemente: Volume (schaltet das Gerät ein und ändert die Lautstärke), Squelch (Rauschsperre, entfernt das Rauschen, drehe sie nur, bis das Rauschen verschwindet), Dual Watch (du hörst Kanal 16 und einen weiteren ab), die rote Taste 16, die Taste 1/25 W für die Sendeleistung und die Sprechtaste (PTT) am Mikrofon.\nDie Antenne ist eine Stabantenne und sendet und empfängt in alle Richtungen. Montiere sie möglichst hoch und die Anlage in Griffweite vom Steuerstand. Einen Funktest machst du nie auf Kanal 16.\nZur Anlage brauchst du eine Genehmigung der Schiffsfunkstelle (dozvola za radijsku postaju na plovilu; ausgestellt von HAKOM, der kroatischen Regulierungsbehörde für Netzwerkindustrien) und ein Schiffstagebuch für die Funkeinträge (radio dnevnik), das vor dem ersten Gebrauch das Hafenkapitanat (lučka kapetanija) beglaubigt.",
		ref: "Übung 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Welche Kanäle nutzen ORP, Marinas und Hafenkapitanate, und wann sind sie besetzt?",
		reworded: true,
		answer:
			"Küstenfunkstellen (Rijeka Radio, Split Radio, Dubrovnik Radio) hören Kanal 16 ununterbrochen ab. Split Radio sendet Funkmitteilungen (radio oglasi) und die Wettervorhersage auf den Kanälen 07, 21, 23, 28, 81 und 84 viermal täglich, um 05:45, 12:45, 19:45 und 00:45 Uhr UTC (die Ortszeit ist im Winter eine Stunde und im Sommer zwei Stunden später). Eine Bandansage für die mittlere Adria wird auf Kanal 67 laufend wiederholt, auf Kroatisch, Englisch, Deutsch und Italienisch (ältere Lehrbücher nennen etwa alle zehn Minuten).\nHafenkapitanat (lučka kapetanija): Kanal 10, ununterbrochen (24 h). Außenstelle des Hafenkapitanats (ispostava): Kanal 10, zu den Dienstzeiten.\nMarinas und kleine Häfen: Kanal 17, ununterbrochen, Sendeleistung bis 1 W.\nHafenbehörden (lučki operativni centar): Kanal 09, ununterbrochen. Lotsendienst: Kanal 12, Bereitschaft.",
		ref: "Übung 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "Was ist DSC und wie benutzt du es?",
		reworded: true,
		answer:
			"GMDSS ist das weltweite Seenot- und Sicherheitsfunksystem. Das kroatische Meer ist Seegebiet A1 (područje A1), also genügt UKW.\nDSC (Digitaler Selektivruf) sendet eine kurze digitale Nachricht auf Kanal 70. Jede Funkstelle hat ihre eigene MMSI aus neun Ziffern, die ersten drei sind das Land (238 für Kroatien). Rufarten: Distress, Urgency, Safety, Routine und Ship's business.\nIn Seenot hebe die Abdeckung der DISTRESS-Taste an, wähle bei Bedarf die Art der Gefahr, halte die Taste einige Sekunden gedrückt und sprich gleich danach MAYDAY per Sprechfunk auf Kanal 16.\nEinen Fehlalarm widerrufe sofort auf Kanal 16: Nenne Name, Rufzeichen und MMSI.\nWenn du einen DSC-Ruf empfängst, schlägt das Gerät Alarm. Sieh auf das Display: Einen gewöhnlichen Einzelruf bestätige per DSC und wechsle auf den Kanal, den der Ruf vorgeschlagen hat; auf einen DSC-Notruf melde dich auf Kanal 16. In den Küstengewässern reagieren auf einen DSC-Notruf zuerst die Küstenfunkstellen.",
		ref: "Übung 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
