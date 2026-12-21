import { orderAreas } from "@/content/voditelj-brodice/areas-index";
import type { IAreasTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: IAreasTranslation = {
	areas: orderAreas([
		{
			slug: "karte-navigacija",
			title: "Charts and navigation",
			summary:
				"Reading a nautical chart, course, distance, compass and fixing your position.",
			subject: "pomorska-plovidba",
			icon: "Map",
		},
		{
			slug: "plovne-oznake",
			title: "Navigation marks and lighthouses",
			summary:
				"IALA marks at sea, lateral and cardinal buoys and reading a light characteristic.",
			subject: "pomorska-plovidba",
			icon: "Signpost",
		},
		{
			slug: "svjetla-znakovi",
			title: "Lights and signals",
			summary:
				"Navigation lights, day shapes and sound signals that tell you which kind of vessel you are looking at.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "Lightbulb",
		},
		{
			slug: "izbjegavanje-sudara",
			title: "Collision avoidance",
			summary:
				"Who is the stand-on vessel, who gives way and how to do it in good time.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "ShieldAlert",
		},
		{
			slug: "meteorologija",
			title: "Weather (meteorology)",
			summary:
				"Winds of the Adriatic, signs of changing weather and where to find the forecast.",
			subject: "pomorstvo-propisi-meteorologija",
			icon: "Wind",
		},
		{
			slug: "pomorstvo-manevriranje",
			title: "Seamanship and manoeuvring",
			summary:
				"Types of boats, stability, ropes and knots, anchoring, berthing and recovering a person overboard.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "Anchor",
		},
		{
			slug: "sigurnost-prva-pomoc",
			title: "Safety and first aid",
			summary:
				"Equipment, distress signals, the search and rescue service, fire and flooding, survival and first aid.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "LifeBuoy",
		},
		{
			slug: "propisi",
			title: "Regulations",
			summary:
				"Definitions, areas of navigation, authorisations A, B and C, documents, surveys and the rules along the coast and in harbour.",
			subject: "pomorstvo-propisi-meteorologija",
			icon: "Scale",
		},
		{
			slug: "motoristika",
			title: "Engines and protective measures",
			summary:
				"How a boat engine works, how to prepare, monitor and repair it, how to refuel safely and how to protect the sea.",
			subject: "motoristika",
			icon: "Cog",
		},
		{
			slug: "vhf-radio",
			title: "Marine radiotelephone service (VHF)",
			summary:
				"The VHF set, channels, spelling, MAYDAY, PAN PAN and SECURITE calls and routine radio conversation.",
			subject: "radiotelefonija",
			icon: "Radio",
		},
	]),
};

export default translation;
