import type { ILesson } from "@/content/types";

const lesson: ILesson = {
	slug: "kako-do-dozvole",
	area: "propisi",
	order: 0,
	title: "So kommst du zum Befähigungsnachweis",
	summary:
		"A oder B, wo du dich anmeldest, was du mitbringst, was es ungefähr kostet und wie die mündliche Prüfung abläuft.",
	level: "common",
	minutes: 8,
	blocks: [
		{
			type: "text",
			level: "common",
			markdown:
				"Um in Kroatien ein Boot (brodica) führen zu dürfen, brauchst du einen **Befähigungsnachweis für Bootsführung (uvjerenje o osposobljenosti za voditelja brodice)**. Die meisten Leute legen die Kategorie **A** oder **B** ab.\n\n**Kategorie A (ab 15 Jahren)**. Ein Boot (brodica) zum persönlichen Gebrauch bis 7 m mit einem Motor bis 15 kW. Fahrtgebiete IIIa bis IV, höchstens 6 NM von der nächstgelegenen Festland- oder Inselküste.\n\n**Kategorie B (ab 16 Jahren)**. Boote (brodice) bis 15 m und Yachten (jahte) bis 18 m zum persönlichen Gebrauch oder ohne Besatzung gechartert. Fahrtgebiete III bis IV, höchstens 12 NM von der nächstgelegenen Festland- oder Inselküste. Ein Boot mit einem Motor über 15 kW darfst du ab 18 Jahren führen. Kategorie B reicht auch für bestimmte gewerbliche Tätigkeiten, etwa für die Personenbeförderung in den Gebieten IIIc und IV. Die Anforderungen hängen von der Tätigkeit, dem Fahrtgebiet und der Besatzung ab.\n\nMehr zu den Regeln findest du in der Lektion **Fahrtgebiete und Befugnisse für A, B und C**.",
		},
		{
			type: "table",
			level: "common",
			caption: "A oder B: Prüfung, Gebühr, Kurs und Gültigkeit",
			columns: ["", "Kategorie A", "Kategorie B"],
			rows: [
				["Prüfung", "1 Fach: Grundlagen der Navigation", "5 Fächer"],
				["Prüfung auf Kroatisch", "23,23 EUR", "58,40 EUR"],
				["Prüfung in einer Fremdsprache", "42,47 EUR", "108,83 EUR"],
				["Kurs", "nicht verpflichtend", "nicht verpflichtend"],
				["Gültigkeit", "nicht festgelegt", "nicht festgelegt"],
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Die Kategorie C gibt es, sie verlangt aber eine verpflichtende Ausbildung an einer Seefahrtschule (mehr in der Lektion Fahrtgebiete und Befugnisse für A, B und C). Eine Kategorie D gibt es für Skipper nicht, und wenn du hier bist, brauchst du wahrscheinlich keine der beiden.\n\n**Brauchst du einen Kurs?** Für A und B nicht: Voraussetzungen sind nur das Alter und eine bestandene Prüfung. Du kannst allein lernen und dich direkt zur Prüfung anmelden.\n\nEine Reform ist angekündigt (ein computergestützter Teil der Prüfung und eine verpflichtende praktische Ausbildung für B, voraussichtlich 2027), aber solange sie nicht beschlossen ist, gilt das, was du hier liest.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Die Zusatzprüfung im Seefunk (RTF) ist eine eigene Prüfung und kostet 19,24 EUR, in einer Fremdsprache 34,51 EUR. Seefunk ist bereits ein Fach der Prüfung B.\n\n*Gebühren geprüft am 28. Dezember 2026.*\n\nPrivate Kurse sind freiwillig. Je nach Schule kosten sie ungefähr 100 bis 350 EUR.",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Der Ablauf in 8 Schritten**\n\n1. **Wähle eine Kategorie.** Vergleiche das Mindestalter, das Boot und das Fahrtgebiet.\n2. **Wähle, wo du die Prüfung ablegst:** das Ministerium für Meer, Verkehr und Infrastruktur (Ministarstvo mora, prometa i infrastrukture) in Zagreb (voditelj.brodice@pomorstvo.hr, Tel. 01 6169 198 oder 01 6169 250) oder ein Hafenkapitanat (lučka kapetanija) an der Küste: Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče oder Dubrovnik.\n3. **Schick eine Terminanfrage** (die Vorlage steht unten). Die Termine sind nicht in allen Städten gleich.\n4. **Stell die Unterlagen zusammen** (die Liste steht unten).\n5. **Zahl die Gebühr** nach den Anweisungen des Amts, bei dem du die Prüfung ablegst.\n6. **Lern den Stoff:** Geh die Lektionen, die Fragen und die Probeprüfung in der App durch.\n7. **Komm zur Prüfung** zum vereinbarten Zeitpunkt, mit deinem Personalausweis. Das Amt teilt dir Ort und Zeit vorher mit.\n8. **Ergebnis:** Die Prüfungskommission sagt es dir gleich nach der Prüfung, und den Befähigungsnachweis (auf Kroatisch und Englisch) holst du im Amt ab.",
		},
		{
			type: "example",
			level: "common",
			title: "E-Mail-Vorlage für die Anmeldung",
			markdown:
				"**Betreff:** Anmeldung zur Prüfung für den Befähigungsnachweis, Kategorie B\n\nGuten Tag,\n\nich möchte mich zur Prüfung für den Befähigungsnachweis der Kategorie B anmelden.\n\nBitte um Auskunft über die ersten freien Termine, die nötigen Unterlagen und die Zahlungsdaten für die Gebühr.\n\nFreundliche Grüße\nVorname und Nachname\nHandynummer",
		},
		{
			type: "text",
			level: "common",
			markdown:
				"Wenn du kein Kroatisch sprichst, schreib auf Englisch und frag in deiner Nachricht, in welcher Sprache du die Prüfung ablegen kannst.",
		},
		{
			type: "remember",
			level: "common",
			title: "Unterlagen, nach denen meist gefragt wird",
			items: [
				"Ausgefüllter Antrag auf Zulassung zur Prüfung (das Amt schickt dir das Formular)",
				"Kopie deines Personalausweises",
				"Wenn du schon eine Erste-Hilfe-Prüfung bestanden hast und sie anerkennen lassen möchtest, leg einen schriftlichen Nachweis vor. Frag das Amt, ob es eine Kopie deines Führerscheins akzeptiert.",
				"Zwei Fotos, 3 x 3,5 cm",
				"Zahlungsnachweis der Gebühr",
			],
		},
		{
			type: "text",
			level: "common",
			markdown:
				"**Wie läuft die Prüfung ab?** Die Prüfung ist **mündlich**, vor einer **dreiköpfigen Prüfungskommission**. Für A legst du ein Fach ab (Grundlagen der Navigation), für B fünf: Seeschifffahrt (Navigation); Motorkunde; Seemannschaft, Vorschriften und Wetterkunde; Manövrieren, Sicherheit und Erste Hilfe; Sprechfunk. Oft bekommst du eine kurze Aufgabe auf der Seekarte (Kurs, Entfernung, Position) und knüpfst einen Knoten. Mit dem Boot gefahren wird nicht.\n\nFür jedes Fach bekommst du die Bewertung „bestanden“ oder „nicht bestanden“, und die Prüfung ist nur bestanden, wenn alle Fächer bestanden sind. Eine offizielle Liste der Fragen und eine vorgeschriebene Anzahl gibt es nicht: Teilnehmende berichten von sechs oder sieben bis zu etwa dreißig Fragen, und die Prüfung dauert mit Warten von etwa fünfzehn Minuten bis zu einer Stunde. Prüfende schätzen es, wenn du eine Situation mit eigenen Worten erklärst. Wenn du nicht bestehst, meldest du dich für einen neuen Termin an und zahlst in der Regel die Gebühr erneut. Ob du die Prüfung in einer Fremdsprache ablegen kannst, hängt vom Amt und vom Termin ab, also vereinbare das im Voraus.\n\n*Zuletzt geprüft am 23. November 2026.*",
		},
		{ type: "check", level: "common", questionId: "propisi-038" },
		{ type: "check", level: "common", questionId: "propisi-039" },
	],
	cheatSheet: [
		"Mehr zu den Regeln findest du in der Lektion Fahrtgebiete und Befugnisse für A, B und C.",
		"Ein Kurs ist für A und B nicht verpflichtend.",
		"Anmeldung: das Ministerium in Zagreb oder ein Hafenkapitanat.",
		"Unterlagen: Antrag, Ausweiskopie, zwei Fotos und Zahlungsnachweis. Zur Anerkennung einer bestandenen Erste-Hilfe-Prüfung brauchst du einen schriftlichen Nachweis.",
		"Gebühren: A 23,23 EUR, B 58,40 EUR und die separate Zusatzprüfung im Seefunk 19,24 EUR. In einer Fremdsprache: 42,47, 108,83 und 34,51 EUR.",
		"Die Prüfung ist mündlich, vor einer dreiköpfigen Kommission.",
	],
	source: "original",
};

export default lesson;
