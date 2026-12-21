import type { IArea } from "@/content/types";

const area: Omit<IArea<"meteorologija">, "order"> = {
	slug: "meteorologija",
	title: "Meteorologija",
	summary:
		"Vjetrovi na Jadranu, znakovi promjene vremena i gdje naći prognozu.",
	subject: "pomorstvo-propisi-meteorologija",
	icon: "Wind",
};

export default area;
