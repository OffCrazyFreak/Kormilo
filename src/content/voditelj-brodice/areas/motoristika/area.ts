import type { IArea } from "@/content/types";

const area: Omit<IArea<"motoristika">, "order"> = {
	slug: "motoristika",
	title: "Motoristika i zaštitne mjere",
	summary:
		"Kako radi motor brodice, kako ga pripremiti, pratiti i popraviti, sigurno točiti gorivo i čuvati more.",
	subject: "motoristika",
	icon: "Cog",
};

export default area;
