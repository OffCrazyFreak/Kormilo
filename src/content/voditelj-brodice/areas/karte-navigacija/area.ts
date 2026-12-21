import type { IArea } from "@/content/types";

const area: Omit<IArea<"karte-navigacija">, "order"> = {
	slug: "karte-navigacija",
	title: "Karte i navigacija",
	summary:
		"Čitanje pomorske karte, kurs, udaljenost, kompas i određivanje pozicije.",
	subject: "pomorska-plovidba",
	icon: "Map",
};

export default area;
