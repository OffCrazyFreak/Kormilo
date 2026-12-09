import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: the radio communication list. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-108",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie bedienst du ein UKW-Funkgerät?",
		reworded: true,
		answer:
			"Schalte das Gerät mit dem Volume-Knopf ein, nach dem Einschalten steht es auf Kanal 16. Dreh die Rauschsperre (Squelch) nur so weit, bis das Rauschen verschwindet, nie bis zum Anschlag, denn sonst verlierst du schwache und weit entfernte Rufe.\nHalte beim Sprechen die Sprechtaste (PTT) am Mikrofon gedrückt, wenn du sie loslässt, hörst du zu. Hör vor einem Anruf, ob der Kanal frei ist, und sprich langsam, deutlich und kurz.\nFür Gespräche auf kurze Entfernung nimm 1 W, für Seenot, Dringlichkeit und Sicherheit die volle Leistung (25 W). Bist du unterwegs, lass das UKW-Funkgerät eingeschaltet und hör Kanal 16 (156,8 MHz) ab. Im Hafen darfst du das UKW-Funkgerät nur für Hafenbetrieb, Manöver und für Seenot, Dringlichkeit und Sicherheit nutzen.",
		ref: "Funk 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-109",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie sendest du eine MAYDAY-Meldung?",
		reworded: true,
		answer:
			"MAYDAY sendest du nur, wenn Menschen oder das Fahrzeug in unmittelbarer Lebensgefahr sind, zum Beispiel wenn eine Person ins Wasser fällt und du sie nicht sofort herausziehen kannst. Kanal 16, Leistung 25 W, die Entscheidung trifft der Skipper (voditelj).\nDer Reihe nach: 1. MAYDAY dreimal. 2. THIS IS und dreimal der Bootsname, dann das Rufzeichen. 3. MAYDAY und einmal Name und Rufzeichen. 4. Position. 5. Art der Gefahr. 6. Art der Hilfe, die du brauchst. 7. Anzahl der Personen und andere wichtige Angaben. 8. OVER (prijem).\nDu kannst sie auch telefonisch melden: MRCC Rijeka 195 oder 112. Wenn du DSC hast, drücke zuerst die rote DISTRESS-Taste und sprich dann sofort MAYDAY auf Kanal 16.\nMAYDAY RELAY sendest du, wenn du bemerkst, dass jemand anderes in Seenot ist, und das Fahrzeug in Not sich selbst nicht melden kann. Wenn du ein MAYDAY hörst, das innerhalb von etwa 5 Minuten niemand bestätigt, gib es mit einer MAYDAY-RELAY-Meldung weiter. Solange der Einsatz läuft, fordert die Station, die ihn leitet, mit SEELONCE MAYDAY Funkstille und hebt sie mit SEELONCE FEENEE wieder auf.",
		correction:
			"Person über Bord (čovjek u moru): Wenn du sie aus den Augen verlierst oder nicht herausziehen kannst, sende sofort MAYDAY auf Kanal 16 oder ruf 195 an (MRCC Rijeka).",
		ref: "Funk 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-110",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie sendest du eine PAN-PAN-Meldung?",
		reworded: true,
		answer:
			"PAN PAN ist die Dringlichkeit (žurnost): ein ernstes Problem, aber keine unmittelbare Lebensgefahr, zum Beispiel ein Motorausfall, der Verlust eines Propellers oder des Ruders, ein kleiner Brand, eine schwere Verletzung oder Krankheit.\nSie geht auf Kanal 16 in derselben Reihenfolge raus wie MAYDAY: PAN PAN dreimal, ALL STATIONS dreimal, THIS IS und dreimal der Bootsname, Rufzeichen, Position, das Problem und die Hilfe, die du brauchst. Wenn sich jemand meldet, wechselt ihr auf einen Arbeitskanal.\nWenn du ärztlichen Rat brauchst, füge MEDICO an und beschreibe die Person und ihren Zustand.",
		ref: "Funk 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-111",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie sendest du eine SECURITE-Meldung?",
		reworded: true,
		answer:
			"SECURITE ist eine Warnung vor einer Gefahr für die Schifffahrt, zum Beispiel ein treibender Baumstamm oder ein erloschenes Licht.\nDie Ankündigung geht auf Kanal 16 raus: SECURITE dreimal, ALL STATIONS dreimal, THIS IS und dreimal der Bootsname, dann sagst du, auf welchem Arbeitskanal du die Meldung durchgibst.\nDie Meldung selbst gibst du auf diesem Arbeitskanal durch: was bemerkt wurde, wo (Position) und wann, dann OUT (gotovo).",
		ref: "Funk 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-112",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie rufst du in der Routinekommunikation ein anderes Schiff an?",
		reworded: true,
		answer:
			"Hör zuerst, ob der Kanal frei ist. Nenne den Namen der gerufenen Station bis zu dreimal, dann THIS IS und deinen eigenen Namen, dann OVER (prijem).\nEin Anruf auf Kanal 16 darf höchstens eine Minute dauern, das Gespräch läuft auf dem vereinbarten Arbeitskanal. Längeres Rufen ist ein Verstoß gegen das Seerecht: eine Geldbuße, und dir kann auch der Befähigungsnachweis (uvjerenje) entzogen werden. Für eine Marina nimm Kanal 17.\nOVER gibt das Wort an die Gegenseite weiter, OUT (gotovo) beendet das Gespräch. Für nahe Stationen nimm die niedrige Leistung (1 W).\nBeispiel: Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER. Luna antwortet: Galeb, THIS IS Luna. Wechsle auf Kanal 72. OVER.",
		ref: "Funk 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-113",
		area: "vhf-radio",
		level: "B",
		prompt: "Wie buchstabierst du Buchstaben und Zahlen (spelovanje)?",
		reworded: true,
		answer:
			"Buchstabieren heißt, Buchstaben und Zahlen nach der internationalen Buchstabiertafel (međunarodna tablica sricanja) auszusprechen, wenn die Verbindung schlecht ist oder das Wort schwer (Name eines Bootes oder einer Insel, Rufzeichen).\nBuchstaben: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.\nZiffern: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (Prüfungsfragen schreiben oft nur den ersten Teil, zum Beispiel nada, una, biso). Beispiel: 9A2817 ist Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.",
		ref: "Funk 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-114",
		area: "vhf-radio",
		level: "B",
		prompt: "Was ist GMDSS und welche Seegebiete (područja) hat es?",
		reworded: true,
		answer:
			"GMDSS ist das weltweite Seenot- und Sicherheitsfunksystem, seit dem 1. Februar 1999 voll in Anwendung. Es verbindet Satelliten- und terrestrische Verbindungen.\nGebiete: A1 ist die Reichweite einer UKW-Küstenfunkstelle (obalna postaja), mit der ständige DSC-Alarmierung möglich ist, A2 die Reichweite einer MF-Küstenfunkstelle, A3 das Gebiet außerhalb von A1 und A2 in Reichweite eines anerkannten Satellitendienstes, den das Schiff hat (Inmarsat, etwa von 70° Nord bis 70° Süd), A4 alles außerhalb von A1, A2 und A3 (die Polargebiete über 70° N und S). Ein Schiff mit einem anerkannten Satellitendienst, der das Polargebiet abdeckt (z. B. Iridium), liegt dort in A3. Das kroatische Meer ist Gebiet A1.\nNeben DSC auf Kanal 70 gibt es EPIRB und SART.",
		ref: "Funk 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-115",
		area: "vhf-radio",
		level: "B",
		prompt: "Was ist eine EPIRB?",
		reworded: true,
		answer:
			"Eine EPIRB ist eine schwimmende Seenotfunkbake, die über einen Satelliten (406 MHz) Seenot und Position meldet. Sie ist Teil von GMDSS.",
		ref: "Funk 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-116",
		area: "vhf-radio",
		level: "B",
		prompt: "Was ist ein SART?",
		reworded: true,
		answer:
			"Ein SART ist ein Radartransponder. Auf dem Radar der Rettungskräfte zeigt er eine Punktreihe, die zu dir führt. Er ist Teil von GMDSS.",
		ref: "Funk 9",
		source: "qa-doc-question",
	},
];

export default studyCards;
