import type { IArea } from "@/content/types";

const area: Omit<IArea<"vhf-radio">, "order"> = {
	slug: "vhf-radio",
	title: "Pomorska radiotelefonska služba (VHF)",
	summary:
		"VHF uređaj, kanali, sricanje i pozivi MAYDAY, PAN PAN, SECURITE te rutinski razgovor preko radija.",
	subject: "radiotelefonija",
	icon: "Radio",
};

export default area;
