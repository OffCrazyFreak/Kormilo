import type { IAreasTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: IAreasTranslation = {
	areas: [
		{
			slug: "karte-navigacija",
			title: "Seekarten und Navigation",
			summary:
				"Eine Seekarte lesen, Kurs, Entfernung, Kompass und die Position bestimmen.",
			subject: "pomorska-plovidba",
			order: 1,
			icon: "Map",
		},
		{
			slug: "plovne-oznake",
			title: "Seezeichen und Leuchttürme",
			summary:
				"IALA-Zeichen auf See, Lateral- und Kardinaltonnen und das Lesen einer Feuerkennung.",
			subject: "pomorska-plovidba",
			order: 2,
			icon: "Signpost",
		},
		{
			slug: "svjetla-znakovi",
			title: "Lichter und Signale",
			summary:
				"Positionslichter, Signalkörper und Schallsignale, an denen du andere Fahrzeuge erkennst.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 3,
			icon: "Lightbulb",
		},
		{
			slug: "izbjegavanje-sudara",
			title: "Kollisionsverhütung",
			summary:
				"Wer Kurshalter ist, wer ausweichen muss und wie du das rechtzeitig machst.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 4,
			icon: "ShieldAlert",
		},
		{
			slug: "meteorologija",
			title: "Wetterkunde (Meteorologie)",
			summary:
				"Die Winde der Adria, Anzeichen für einen Wetterwechsel und wo du den Wetterbericht findest.",
			subject: "pomorstvo-propisi-meteorologija",
			order: 5,
			icon: "Wind",
		},
		{
			slug: "pomorstvo-manevriranje",
			title: "Seemannschaft und Manövrieren",
			summary:
				"Bootstypen, Stabilität, Leinen und Knoten, Ankern, Anlegen und die Rettung einer Person über Bord.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 6,
			icon: "Anchor",
		},
		{
			slug: "sigurnost-prva-pomoc",
			title: "Sicherheit und Erste Hilfe",
			summary:
				"Ausrüstung, Notsignale, der Such- und Rettungsdienst, Feuer und Wassereinbruch, Überleben auf See und Erste Hilfe.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 7,
			icon: "LifeBuoy",
		},
		{
			slug: "propisi",
			title: "Vorschriften",
			summary:
				"Begriffe, Fahrtgebiete, Befugnisse A, B und C, Papiere, Prüfungen des Bootes und die Regeln an der Küste und im Hafen.",
			subject: "pomorstvo-propisi-meteorologija",
			order: 8,
			icon: "Scale",
		},
		{
			slug: "motoristika",
			title: "Motorkunde und Schutzmaßnahmen",
			summary:
				"Wie ein Bootsmotor funktioniert, wie du ihn vorbereitest, überwachst und reparierst, sicher tankst und das Meer schützt.",
			subject: "motoristika",
			order: 9,
			icon: "Cog",
		},
		{
			slug: "vhf-radio",
			title: "Seefunkdienst (UKW-Sprechfunk)",
			summary:
				"Das UKW-Funkgerät, Kanäle, Buchstabieren, die Rufe MAYDAY, PAN PAN und SECURITE und das routinemäßige Funkgespräch.",
			subject: "radiotelefonija",
			order: 10,
			icon: "Radio",
		},
	],
};

export default translation;
