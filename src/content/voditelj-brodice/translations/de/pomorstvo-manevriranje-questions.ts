import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "pomorstvo-manevriranje-001",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Woran erkennst du am leichtesten eine Pasara?",
		options: [
			{
				id: "a",
				text: "Sie hat ein gerade abgeschnittenes Heck (Spiegel, zrcalo)",
				correct: true,
			},
			{
				id: "b",
				text: "Sie hat einen flachen Boden und ein flaches Heck",
				correct: false,
			},
			{ id: "c", text: "Sie hat zwei Rümpfe", correct: false },
			{ id: "d", text: "Sie hat ein spitzes Heck wie den Bug", correct: false },
		],
		explanation:
			"Eine Pasara hat einen spitzen Bug (pramac) und ein gerade abgeschnittenes Heck (krma), den Spiegel (zrcalo). Ein spitzes Heck haben die Gajeta und der Leut, einen flachen Boden die Batana.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-002",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt:
			"Welches traditionelle Boot hat einen flachen Boden und ein flaches Heck?",
		options: [
			{ id: "a", text: "Gajeta", correct: false },
			{ id: "b", text: "Batana", correct: true },
			{ id: "c", text: "Leut", correct: false },
			{ id: "d", text: "Guc", correct: false },
		],
		explanation:
			"Die Batana ist ein kleines Fischerboot mit flachem Boden und flachem Heck (krma). Gajeta, Guc und Leut haben einen spitzen Bug (pramac) und ein spitzes Heck.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-003",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Wodurch unterscheidet sich ein Guc von einer Gajeta?",
		options: [
			{ id: "a", text: "Er ist schmaler", correct: true },
			{ id: "b", text: "Er hat einen Spiegel am Heck", correct: false },
			{ id: "c", text: "Er hat einen flachen Boden", correct: false },
			{ id: "d", text: "Er ist immer aus GFK", correct: false },
		],
		explanation:
			"Der Guc ähnelt der Gajeta in der Form sehr, mit spitzem Bug und Heck, ist aber schmaler.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-004",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt:
			"Aus welchen Materialien werden Boote (brodice) heute am häufigsten gebaut?",
		options: [
			{ id: "a", text: "Aus GFK und Holz", correct: true },
			{ id: "b", text: "Aus Stahl und Beton", correct: false },
			{ id: "c", text: "Nur aus Aluminium", correct: false },
			{ id: "d", text: "Nur aus Gummi", correct: false },
		],
		explanation:
			"Am häufigsten sind GFK (Glasfaserkunststoff) und Holz. Kleinere Boote werden auch aus Gummi gebaut, und es gibt Boote aus Aluminium, Stahl und Sperrholz.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-005",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Was ist der Tiefgang (gaz) eines Boots (brodica)?",
		options: [
			{
				id: "a",
				text: "Der senkrechte Abstand vom Kiel zur Wasserlinie",
				correct: true,
			},
			{ id: "b", text: "Der Abstand vom Deck zur Wasserlinie", correct: false },
			{ id: "c", text: "Die größte Breite des Boots", correct: false },
			{ id: "d", text: "Das Gewicht des Boots mit Ladung", correct: false },
		],
		explanation:
			"Der Tiefgang (gaz) zeigt, wie tief das Boot eintaucht: Er wird vom Kiel bis zur Wasserlinie gemessen. Von ihm hängt ab, wie flach du fahren darfst.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-006",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Wie wird die Rumpflänge eines Boots (brodica) gemessen?",
		options: [
			{
				id: "a",
				text: "Vom äußersten Punkt am Bug bis zum äußersten Punkt am Heck des Rumpfs, ohne Ruder und Bugspriet",
				correct: true,
			},
			{ id: "b", text: "Entlang der Wasserlinie", correct: false },
			{ id: "c", text: "Vom Kiel bis zum Deck", correct: false },
		],
		explanation:
			"Die Rumpflänge ist der Abstand zwischen dem äußersten Punkt am Bug und dem äußersten Punkt am Heck des Rumpfs selbst. Ruder, Bugspriet und Heckplattformen werden nicht mitgerechnet (Pravilnik, die Verordnung, NN 13/20).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-007",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "Wie verteilst du die Ladung auf einem Boot (brodica) richtig?",
		options: [
			{
				id: "a",
				text: "Schwere Sachen nach unten und gleichmäßig verteilt, gesichert",
				correct: true,
			},
			{
				id: "b",
				text: "Schwere Sachen nach oben, damit man sie leichter erreicht",
				correct: false,
			},
			{
				id: "c",
				text: "Alles in den Bug, damit das Boot schneller gleitet",
				correct: false,
			},
			{
				id: "d",
				text: "Auf eine Seite, und die Besatzung sitzt auf der anderen",
				correct: false,
			},
		],
		explanation:
			"Der Schwerpunkt soll tief und in der Mitte liegen. Darum kommt die schwere Ladung nach unten, gleichmäßig über Länge und Breite verteilt, und wird gesichert, damit sie nicht rutscht.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-008",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt:
			"Was ist bei einem kleinen Boot für Sport und Freizeit die häufigste Gefahr für die Stabilität?",
		options: [
			{
				id: "a",
				text: "Falsch auf dem Boot verteilte Personen",
				correct: true,
			},
			{ id: "b", text: "Zu viel Kraftstoff im Tank", correct: false },
			{ id: "c", text: "Fahrt mit niedriger Geschwindigkeit", correct: false },
			{ id: "d", text: "Die Farbe des Rumpfs", correct: false },
		],
		explanation:
			"Auf kleinen Booten sind Personen die größte und beweglichste Last. Wenn alle auf eine Seite rücken oder aufstehen, krängt das Boot leicht oder kentert.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-009",
		area: "pomorstvo-manevriranje",
		lesson: "konopi",
		level: "common",
		type: "true-false",
		prompt: "Ein Tau, an dem du gerissene Fasern siehst, musst du ersetzen.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Gerissene Fasern bedeuten, dass das Tau geschwächt ist und genau dann reißen kann, wenn du es am dringendsten brauchst. Ersetze so ein Tau.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-010",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Welcher Knoten macht am Ende eines Taus eine Schlinge, die sich unter Last nicht zuzieht?",
		media: {
			visual: "knot-steps",
			props: { knot: "pasnjak" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Palstek (pašnjak)", correct: true },
			{ id: "b", text: "Kreuzknoten (muški uzao)", correct: false },
			{ id: "c", text: "Achtknoten (osmica)", correct: false },
			{ id: "d", text: "Webeleinstek (vrzni uzao)", correct: false },
		],
		explanation:
			"Der Palstek (pašnjak) ergibt eine feste Schlinge, die nicht rutscht und sich nicht zuzieht, und er lässt sich leicht lösen. Man nutzt ihn zum Festmachen an einem Poller (bitva) und um eine Person aus dem Wasser zu ziehen.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-011",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Mit welchem Knoten verbindest du zwei Taue gleicher Dicke?",
		media: { visual: "knot-steps", props: { knot: "muski" }, revealOnly: true },
		options: [
			{ id: "a", text: "Mit dem Kreuzknoten (muški uzao)", correct: true },
			{ id: "b", text: "Mit dem Webeleinstek (vrzni uzao)", correct: false },
			{ id: "c", text: "Mit dem Ankerstek (sidreni uzao)", correct: false },
			{ id: "d", text: "Mit dem Achtknoten (osmica)", correct: false },
		],
		explanation:
			"Der Kreuzknoten (muški uzao) verbindet zwei Taue gleicher Dicke. Für Taue unterschiedlicher Dicke ist der Schotstek (zastavni uzao) besser.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-012",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Du musst ein dünnes Tau mit einem viel dickeren verbinden. Welchen Knoten wählst du?",
		options: [
			{ id: "a", text: "Schotstek (zastavni uzao)", correct: true },
			{ id: "b", text: "Kreuzknoten (muški uzao)", correct: false },
			{ id: "c", text: "Webeleinstek (vrzni uzao)", correct: false },
			{ id: "d", text: "Achtknoten (osmica)", correct: false },
		],
		explanation:
			"Der Schotstek (zastavni uzao) hält auch bei Tauen unterschiedlicher Dicke. Der Kreuzknoten (muški uzao) gibt in diesem Fall leicht nach.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-013",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Mit welchem Knoten hängst du schnell einen Fender an die Reling?",
		media: { visual: "knot-steps", props: { knot: "vrzni" }, revealOnly: true },
		options: [
			{ id: "a", text: "Mit dem Webeleinstek (vrzni uzao)", correct: true },
			{ id: "b", text: "Mit dem Schotstek (zastavni uzao)", correct: false },
			{ id: "c", text: "Mit dem Kreuzknoten (muški uzao)", correct: false },
			{ id: "d", text: "Mit dem Ankerstek (sidreni uzao)", correct: false },
		],
		explanation:
			"Der Webeleinstek (vrzni uzao) ist schnell um einen Pfosten, eine Reling oder einen Poller (bitva) gelegt und lässt sich leicht einstellen, darum ist er für Fender praktisch.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-014",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Wozu dient der Achtknoten (osmica)?",
		options: [
			{
				id: "a",
				text: "Er verdickt das Tauende, damit es nicht durch ein Loch oder einen Block rutscht",
				correct: true,
			},
			{ id: "b", text: "Er verbindet zwei Taue", correct: false },
			{ id: "c", text: "Er befestigt das Tau am Anker", correct: false },
			{
				id: "d",
				text: "Er verkürzt ein Tau, ohne es zu schneiden",
				correct: false,
			},
		],
		explanation:
			"Der Achtknoten (osmica) ist ein Knoten ganz am Ende des Taus. Darum kann das Ende nicht durch ein Loch, einen Block oder eine Öse laufen.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-015",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Ein Boot (brodica) mit einem rechtsdrehenden Propeller fährt rückwärts. Wohin schwenkt das Heck (krma) aus?",
		options: [
			{ id: "a", text: "Nach links", correct: true },
			{ id: "b", text: "Nach rechts", correct: false },
			{
				id: "c",
				text: "Nirgendwohin, es fährt geradeaus rückwärts",
				correct: false,
			},
		],
		explanation:
			"Ein rechtsdrehender Propeller drückt das Heck bei Rückwärtsfahrt nach links. Ein linksdrehender drückt es nach rechts.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-016",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Mit welcher Bordseite legst du mit einem Boot (brodica) mit rechtsdrehendem Propeller leichter an?",
		options: [
			{ id: "a", text: "Mit der Backbordseite (lijevi bok)", correct: true },
			{ id: "b", text: "Mit der Steuerbordseite (desni bok)", correct: false },
			{ id: "c", text: "Das ist egal", correct: false },
		],
		explanation:
			"Am Ende des Anlegens fährst du kurz rückwärts. Ein rechtsdrehender Propeller zieht das Heck (krma) dann nach links, zum Ufer hin, darum legst du leichter mit der Backbordseite (lijevi bok) an.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-017",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "multi",
		prompt:
			"Welche Kräfte zählen zu den äußeren Kräften, die auf ein Boot (brodica) wirken?",
		options: [
			{ id: "a", text: "Wind", correct: true },
			{ id: "b", text: "Meeresströmung", correct: true },
			{ id: "c", text: "Propeller", correct: false },
			{ id: "d", text: "Wellen", correct: true },
		],
		explanation:
			"Äußere Kräfte sind Wind, Strömung, Wellen und flaches Wasser. Propeller, Ruder (kormilo), Anker (sidro) und Leinen sind innere Kräfte, die der Skipper (voditelj brodice) steuert.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-018",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt:
			"Mit welchen Leinen wird ein Boot (brodica) üblicherweise längsseits am Ufer festgemacht?",
		options: [
			{
				id: "a",
				text: "Mit Bugleine, Heckleine und Spring (špring)",
				correct: true,
			},
			{ id: "b", text: "Nur mit einer Bugleine", correct: false },
			{
				id: "c",
				text: "Mit der Ankerleine und einer Schleppleine",
				correct: false,
			},
			{ id: "d", text: "Mit zwei Heckleinen", correct: false },
		],
		explanation:
			"Bug- und Heckleine halten das Boot am Ufer, und die Spring (špring) verhindert, dass es nach vorn oder zurück rutscht.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-019",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Was ist das Mediterrane Festmachen (četverovez)?",
		options: [
			{
				id: "a",
				text: "Das Heck ist an Land festgemacht, der Bug liegt am Anker oder an einer Muringtonne",
				correct: true,
			},
			{
				id: "b",
				text: "Festmachen mit vier Leinen längsseits am Ufer",
				correct: false,
			},
			{
				id: "c",
				text: "Das Festmachen von vier Booten nebeneinander",
				correct: false,
			},
			{ id: "d", text: "Ankern mit vier Ankern", correct: false },
		],
		explanation:
			"Beim Mediterranen Festmachen (četverovez) ist das Heck (krma) an Land festgemacht, und den Bug (pramac) hält der Anker (sidro) oder eine Muringtonne (plutača, mooring). So haben mehr Fahrzeuge am selben Ufer Platz.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-020",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Wie näherst du dich dem Ufer am besten, wenn Wind weht?",
		options: [
			{
				id: "a",
				text: "Langsam, wenn möglich mit dem Bug (pramac) in den Wind",
				correct: true,
			},
			{
				id: "b",
				text: "Schnell, damit der Wind das Boot nicht versetzen kann",
				correct: false,
			},
			{ id: "c", text: "Mit dem Wind von achtern und Vollgas", correct: false },
			{ id: "d", text: "Mit der Seite zum Wind", correct: false },
		],
		explanation:
			"Mit dem Bug im Wind liegt das Boot ruhiger, und du kannst es besser kontrollieren. Bei langsamer Annäherung kannst du einen Fehler immer noch korrigieren.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-021",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Welcher Grund ist zum Ankern am besten?",
		options: [
			{ id: "a", text: "Schlamm und Sand", correct: true },
			{ id: "b", text: "Stein", correct: false },
			{ id: "c", text: "Kies", correct: false },
			{ id: "d", text: "Felsen", correct: false },
		],
		explanation:
			"In weichem Grund, Schlamm und Sand, gräbt sich der Anker (sidro) gut ein und hält. Stein ist am schlechtesten, und Kies hält nur bei ruhigem Wetter.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-022",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"Du ankerst bei ruhigen Bedingungen in 5 m Wassertiefe. Die Kette läuft am Bug 1 m über dem Wasser aus. Wie viel Kette gibst du ungefähr?",
		options: [
			{ id: "a", text: "6 m", correct: false },
			{ id: "b", text: "18 bis 24 m", correct: true },
			{ id: "c", text: "Etwa 60 m", correct: false },
			{ id: "d", text: "Genau 10 m", correct: false },
		],
		explanation:
			"Addiere 5 m Wassertiefe und 1 m Bughöhe. Bei ruhigen Bedingungen ergibt das 3- bis 4-Fache von 6 m eine Kettenlänge von 18 bis 24 m. Plane bei Wind mehr ein.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-023",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Wie näherst du dich dem Ankerplatz richtig?",
		options: [
			{
				id: "a",
				text: "Langsam, mit dem Bug (pramac) gegen Wind oder Strömung, und nach dem Fallenlassen des Ankers fährst du rückwärts",
				correct: true,
			},
			{
				id: "b",
				text: "Mit voller Fahrt, und der Anker wird in der Fahrt geworfen",
				correct: false,
			},
			{
				id: "c",
				text: "Mit dem Wind von achtern, damit der Wind dich hinschiebt",
				correct: false,
			},
		],
		explanation:
			"Du näherst dich gegen den Wind oder die Strömung, stoppst das Boot und lässt den Anker (sidro) fallen. Dann treibt dich der Wind oder leichte Rückwärtsfahrt vom Anker weg, und der Anker gräbt sich ein.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-024",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"Welcher Länge entspricht der Radius des Kreises, in dem sich ein vor Anker liegendes Boot (brodica) dreht?",
		options: [
			{
				id: "a",
				text: "Dem Abstand vom Anker bis zum Heck (krma) des Boots",
				correct: true,
			},
			{ id: "b", text: "Der Wassertiefe", correct: false },
			{ id: "c", text: "Der Länge des Boots", correct: false },
			{ id: "d", text: "Der halben Kettenlänge", correct: false },
		],
		explanation:
			"Ein Boot kann sich um den Anker in einem vollen Kreis drehen, und der Radius reicht vom Anker bis zum Heck (krma). In diesem Kreis dürfen keine anderen Fahrzeuge und keine Untiefen sein.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-025",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Du darfst über einem Seekabel ankern, wenn die See ruhig ist.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Über Seekabeln und Rohrleitungen ist das Ankern immer verboten, weil der Anker sie beschädigen kann.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-026",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "Bei starkem Wind gibst du mehr Kette als bei schönem Wetter.",
		options: [
			{ id: "t", text: "Richtig", correct: true },
			{ id: "f", text: "Falsch", correct: false },
		],
		explanation:
			"Eine längere Kette zieht den Anker flacher über den Grund, darum hält er besser. Bei ruhigen Bedingungen ist das 3- bis 4-Fache des Abstands vom Grund zum Bug ein Richtwert.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-027",
		area: "pomorstvo-manevriranje",
		lesson: "plovidba-po-nevremenu",
		level: "B",
		type: "single",
		prompt: "Wie richtest du ein kleines Boot (brodica) zu großen Wellen aus?",
		options: [
			{
				id: "a",
				text: "Die Welle mit dem Bug (pramac) unter einem kleinen Winkel nehmen, mit verringerter Geschwindigkeit",
				correct: true,
			},
			{ id: "b", text: "Die Welle genau von der Seite nehmen", correct: false },
			{
				id: "c",
				text: "Mit voller Fahrt fahren, damit du schnell hindurch bist",
				correct: false,
			},
			{ id: "d", text: "Den Motor ausschalten und warten", correct: false },
		],
		explanation:
			"Eine Welle mit dem Bug unter einem kleinen Winkel verkraftet ein Boot am besten. Eine Welle von der Seite ist am gefährlichsten, weil sie das Boot krängen und zum Kentern bringen kann.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-028",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Eine Person ist von der Steuerbordseite (desni bok) ins Wasser gefallen (čovjek u moru). Was tust du sofort?",
		options: [
			{
				id: "a",
				text: "Ruder (kormilo) ganz nach Steuerbord, zur Seite des Sturzes",
				correct: true,
			},
			{
				id: "b",
				text: "Ruder nach Backbord, weg von der Person",
				correct: false,
			},
			{
				id: "c",
				text: "Sofort rückwärts auf die Person zufahren",
				correct: false,
			},
			{ id: "d", text: "Gas geben und geradeaus fahren", correct: false },
		],
		explanation:
			"Das Ruder zur Seite des Sturzes bewegt Heck und Propeller von der Person weg. Erst danach verringerst du die Geschwindigkeit und kehrst im Kreis zurück.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-029",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "multi",
		prompt: "Was tust du in den ersten Momenten, wenn jemand ins Wasser fällt?",
		options: [
			{
				id: "a",
				text: "Du wirfst der Person einen Rettungsring oder etwas, das schwimmt",
				correct: true,
			},
			{
				id: "b",
				text: "Eine Person behält sie ständig im Blick und zeigt mit der Hand auf sie",
				correct: true,
			},
			{ id: "c", text: "Alle springen ihr ins Wasser nach", correct: false },
			{
				id: "d",
				text: "Du verringerst die Geschwindigkeit und kehrst im Kreis zurück",
				correct: true,
			},
		],
		explanation:
			"Der Rettungsring (kolut) hilft der Person, oben zu bleiben, die Person, die zeigt, sorgt dafür, dass du sie nicht aus den Augen verlierst, und im Kreis kehrst du zur Stelle des Sturzes zurück. Wer hinterherspringt, hat zwei Personen im Wasser statt einer.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-030",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Du hast die Person im Wasser erreicht. Was tust du, bevor du sie aus dem Wasser ziehst?",
		options: [
			{
				id: "a",
				text: "Du schaltest den Motor aus oder in die Neutralstellung (ler)",
				correct: true,
			},
			{
				id: "b",
				text: "Du gibst Gas, damit das Boot ruhig steht",
				correct: false,
			},
			{ id: "c", text: "Du drehst das Heck (krma) zur Person", correct: false },
		],
		explanation:
			"Ein drehender Propeller kann eine Person im Wasser schwer verletzen. Darum muss der Motor in der Neutralstellung (ler) oder aus sein, solange du sie aus dem Wasser ziehst.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-031",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"Wie heißt das Manöver, mit dem große Schiffe zu einer Person über Bord zurückkehren?",
		options: [
			{ id: "a", text: "Williamson-Turn", correct: true },
			{ id: "b", text: "Gewöhnliche Wende", correct: false },
			{ id: "c", text: "Mediterranes Festmachen (četverovez)", correct: false },
			{ id: "d", text: "Spring (špring)", correct: false },
		],
		explanation:
			"Ein Boot (brodica) kehrt mit einer gewöhnlichen Wende im Kreis zurück. Große Schiffe brauchen viel Platz, darum fahren sie einen Williamson-Turn.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-032",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "true-false",
		prompt:
			"Wenn ein Boot (brodica) rückwärts fährt, wirkt das Ruder (kormilo) genauso gut wie bei Vorausfahrt.",
		options: [
			{ id: "t", text: "Richtig", correct: false },
			{ id: "f", text: "Falsch", correct: true },
		],
		explanation:
			"Bei Vorausfahrt strömt der Propellerstrahl über das Ruder und verstärkt es. Bei Rückwärtsfahrt gibt es diesen Strahl nicht, darum wirkt das Ruder kaum.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-033",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Ein Boot (brodica) hat zwei Motoren. Wie drehst du es auf der Stelle nach rechts?",
		options: [
			{
				id: "a",
				text: "Linker Motor vorwärts, rechter rückwärts",
				correct: true,
			},
			{
				id: "b",
				text: "Rechter Motor vorwärts, linker rückwärts",
				correct: false,
			},
			{ id: "c", text: "Beide Motoren rückwärts", correct: false },
			{
				id: "d",
				text: "Beide Motoren vorwärts, Ruder nach rechts",
				correct: false,
			},
		],
		explanation:
			"Der linke Propeller schiebt die linke Seite nach vorn, der rechte zieht die rechte Seite zurück, darum dreht sich das Boot fast auf der Stelle nach rechts.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-034",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Was gilt für den Palstek (pašnjak)?",
		media: { visual: "knot-steps", props: { knot: "pasnjak" } },
		options: [
			{
				id: "a",
				text: "Er ergibt eine Schlinge, die sich nicht zuzieht und sich leicht lösen lässt",
				correct: true,
			},
			{
				id: "b",
				text: "Er verbindet zwei Taue gleicher Dicke und zieht sich unter Last zu",
				correct: false,
			},
			{
				id: "c",
				text: "Er dient nur dazu, ein Tau in einem Block zu stoppen",
				correct: false,
			},
			{
				id: "d",
				text: "Unter Last zieht er sich so fest, dass er sich nicht mehr lösen lässt",
				correct: false,
			},
		],
		explanation:
			"Der Palstek (pašnjak) ist eine Schlinge, die hält, nicht rutscht und sich nicht zuzieht, und wenn du ihn entlastest, lässt er sich leicht lösen. Darum fragen die Prüfenden ihn am häufigsten ab, übe ihn also, bis du ihn ohne Hinsehen knüpfst.",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
