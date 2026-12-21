import { orderAreas } from "@/content/voditelj-brodice/areas-index";
import type { IAreasTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: IAreasTranslation = {
	areas: orderAreas([
		{
			slug: "karte-navigacija",
			title: "Karte in navigacija",
			summary:
				"Branje pomorske karte, kurz, razdalja, kompas in določanje položaja.",
			subject: "pomorska-plovidba",
			icon: "Map",
		},
		{
			slug: "plovne-oznake",
			title: "Plovne oznake in svetilniki",
			summary:
				"Oznake IALA na morju, lateralne in kardinalne boje ter branje značilnosti luči.",
			subject: "pomorska-plovidba",
			icon: "Signpost",
		},
		{
			slug: "svjetla-znakovi",
			title: "Luči in znaki",
			summary:
				"Navigacijske luči, dnevni znaki in zvočni signali, ki ti povedo, kakšno plovilo gledaš.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "Lightbulb",
		},
		{
			slug: "izbjegavanje-sudara",
			title: "Izogibanje trčenju",
			summary:
				"Katero plovilo ohrani smer in hitrost, katero se mora izogniti in kako to storiti pravočasno.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "ShieldAlert",
		},
		{
			slug: "meteorologija",
			title: "Vreme (meteorologija)",
			summary:
				"Vetrovi na Jadranu, znaki spreminjanja vremena in kje najti napoved.",
			subject: "pomorstvo-propisi-meteorologija",
			icon: "Wind",
		},
		{
			slug: "pomorstvo-manevriranje",
			title: "Pomorstvo in manevriranje",
			summary:
				"Vrste čolnov, stabilnost, vrvi in vozli, sidranje, privez in reševanje človeka iz morja.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "Anchor",
		},
		{
			slug: "sigurnost-prva-pomoc",
			title: "Varnost in prva pomoč",
			summary:
				"Oprema, signali v sili, služba za iskanje in reševanje, požar in vdor vode, preživetje in prva pomoč.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			icon: "LifeBuoy",
		},
		{
			slug: "propisi",
			title: "Predpisi",
			summary:
				"Opredelitve, območja plovbe, pooblastila A, B in C, dokumenti, pregledi ter pravila ob obali in v pristanišču.",
			subject: "pomorstvo-propisi-meteorologija",
			icon: "Scale",
		},
		{
			slug: "motoristika",
			title: "Motorji in zaščitni ukrepi",
			summary:
				"Kako deluje čolnski motor, kako ga pripraviti, spremljati in popraviti, kako varno točiti gorivo in kako zaščititi morje.",
			subject: "motoristika",
			icon: "Cog",
		},
		{
			slug: "vhf-radio",
			title: "Pomorska radiotelefonska služba (VHF)",
			summary:
				"Naprava VHF, kanali, črkovanje, klici MAYDAY, PAN PAN in SECURITE ter rutinski radijski pogovor.",
			subject: "radiotelefonija",
			icon: "Radio",
		},
	]),
};

export default translation;
