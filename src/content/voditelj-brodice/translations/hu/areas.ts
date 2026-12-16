import type { IAreasTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: IAreasTranslation = {
	areas: [
		{
			slug: "karte-navigacija",
			title: "Térképek és navigáció",
			summary:
				"A tengeri térkép olvasása, az útirány és a távolság meghatározása, az iránytű használata és a helymeghatározás.",
			subject: "pomorska-plovidba",
			order: 1,
			icon: "Map",
		},
		{
			slug: "plovne-oznake",
			title: "Hajózási jelek és világítótornyok",
			summary:
				"IALA-jelek a tengeren, oldaljelek és kardinális bóják, a fényjelleg leolvasása.",
			subject: "pomorska-plovidba",
			order: 2,
			icon: "Signpost",
		},
		{
			slug: "svjetla-znakovi",
			title: "Fények és jelzések",
			summary:
				"Navigációs fények, nappali jelek és hangjelzések, amelyekről felismerheted a többi vízi járművet.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 3,
			icon: "Lightbulb",
		},
		{
			slug: "izbjegavanje-sudara",
			title: "Az ütközések elkerülése",
			summary:
				"Kinek van elsőbbsége, kinek kell kitérnie, és hogyan térj ki időben.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 4,
			icon: "ShieldAlert",
		},
		{
			slug: "meteorologija",
			title: "Meteorológia",
			summary:
				"Az Adria szelei, az időjárás változásának jelei és az előrejelzés forrásai.",
			subject: "pomorstvo-propisi-meteorologija",
			order: 5,
			icon: "Wind",
		},
		{
			slug: "pomorstvo-manevriranje",
			title: "Tengeri hajózás és manőverezés",
			summary:
				"Kishajótípusok, stabilitás, kötelek és csomók, horgonyzás, kikötés és vízből mentés.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 6,
			icon: "Anchor",
		},
		{
			slug: "sigurnost-prva-pomoc",
			title: "Biztonság és elsősegély",
			summary:
				"Felszerelés, vészjelzések, kutató-mentő szolgálat, tűz és vízbetörés, túlélés és elsősegély.",
			subject: "manevriranje-sigurnost-prva-pomoc",
			order: 7,
			icon: "LifeBuoy",
		},
		{
			slug: "propisi",
			title: "Szabályok",
			summary:
				"Fogalmak, hajózási körzetek, az A, B és C kategória jogosultságai, okmányok, szemlék, valamint a part menti és kikötői szabályok.",
			subject: "pomorstvo-propisi-meteorologija",
			order: 8,
			icon: "Scale",
		},
		{
			slug: "motoristika",
			title: "Motorismeret és védelem",
			summary:
				"Hogyan működik a kishajó motorja, hogyan készítsd elő, ellenőrizd és javítsd, hogyan tankolj biztonságosan és óvd a tengert.",
			subject: "motoristika",
			order: 9,
			icon: "Cog",
		},
		{
			slug: "vhf-radio",
			title: "Tengeri rádiótelefon-szolgálat (VHF)",
			summary:
				"A VHF-készülék, a csatornák, a betűzés, a MAYDAY, PAN PAN és SECURITE hívások, valamint a rutin rádióforgalmazás.",
			subject: "radiotelefonija",
			order: 10,
			icon: "Radio",
		},
	],
};

export default translation;
