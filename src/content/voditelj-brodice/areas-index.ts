import { AREA_SLUGS } from "@/content/active-course";
import type { AreaSlug, IArea } from "@/content/types";
import izbjegavanjeSudara from "./areas/izbjegavanje-sudara/area";
import karteNavigacija from "./areas/karte-navigacija/area";
import meteorologija from "./areas/meteorologija/area";
import motoristika from "./areas/motoristika/area";
import plovneOznake from "./areas/plovne-oznake/area";
import pomorstvoManevriranje from "./areas/pomorstvo-manevriranje/area";
import propisi from "./areas/propisi/area";
import sigurnostPrvaPomoc from "./areas/sigurnost-prva-pomoc/area";
import svjetlaZnakovi from "./areas/svjetla-znakovi/area";
import vhfRadio from "./areas/vhf-radio/area";

const areasBySlug = {
	"izbjegavanje-sudara": izbjegavanjeSudara,
	"karte-navigacija": karteNavigacija,
	meteorologija: meteorologija,
	motoristika: motoristika,
	"plovne-oznake": plovneOznake,
	"pomorstvo-manevriranje": pomorstvoManevriranje,
	propisi: propisi,
	"sigurnost-prva-pomoc": sigurnostPrvaPomoc,
	"svjetla-znakovi": svjetlaZnakovi,
	"vhf-radio": vhfRadio,
} satisfies { [Slug in AreaSlug]: Omit<IArea<Slug>, "order"> };

export function orderAreas(areas: Omit<IArea, "order">[]): IArea[] {
	return areas.map((area) => ({
		...area,
		order: AREA_SLUGS.indexOf(area.slug) + 1,
	}));
}

// Area metadata without lessons or questions, so pages such as the landing stay small.
const areasIndex = orderAreas(AREA_SLUGS.map((slug) => areasBySlug[slug]));

export default areasIndex;
