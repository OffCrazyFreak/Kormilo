import type { IGlossaryTerm } from "@/content/types";
import izbjegavanjeSudara from "@/content/voditelj-brodice/translations/hu/glossary/izbjegavanje-sudara";
import karteNavigacija from "@/content/voditelj-brodice/translations/hu/glossary/karte-navigacija";
import meteorologija from "@/content/voditelj-brodice/translations/hu/glossary/meteorologija";
import motoristika from "@/content/voditelj-brodice/translations/hu/glossary/motoristika";
import plovneOznake from "@/content/voditelj-brodice/translations/hu/glossary/plovne-oznake";
import pomorstvoManevriranje from "@/content/voditelj-brodice/translations/hu/glossary/pomorstvo-manevriranje";
import propisi from "@/content/voditelj-brodice/translations/hu/glossary/propisi";
import sigurnostPrvaPomoc from "@/content/voditelj-brodice/translations/hu/glossary/sigurnost-prva-pomoc";
import svjetlaZnakovi from "@/content/voditelj-brodice/translations/hu/glossary/svjetla-znakovi";
import vhfRadio from "@/content/voditelj-brodice/translations/hu/glossary/vhf-radio";

const glossary: IGlossaryTerm[] = [
	...karteNavigacija,
	...plovneOznake,
	...svjetlaZnakovi,
	...izbjegavanjeSudara,
	...meteorologija,
	...pomorstvoManevriranje,
	...sigurnostPrvaPomoc,
	...propisi,
	...motoristika,
	...vhfRadio,
];

export default glossary;
