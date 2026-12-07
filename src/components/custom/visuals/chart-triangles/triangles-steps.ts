import { formatDegrees } from "@/components/custom/visuals/chart-triangles/reading-mark";
import { normalizeDegrees } from "@/components/custom/visuals/shared/bearing";

export interface ITrianglesStep {
	title: string;
	text: string;
}

export interface IRoute {
	/** The course drawn from A to B, as the lesson's example 070°. */
	course: number;
	/** Sailing back from B to A: the reading is the back course. */
	reverse: boolean;
}

export function travelBearing({ course, reverse }: IRoute): number {
	return reverse ? normalizeDegrees(course + 180) : course;
}

function backCourseSum(course: number): string {
	const back = normalizeDegrees(course + 180);

	return course < 180
		? `${course} + 180 = ${back}°`
		: `${course} - 180 = ${back}°`;
}

/** Steps in the order of the lesson block "Kurs s karte očitaš s dva trokuta". */
export function trianglesSteps(route: IRoute): ITrianglesStep[] {
	const from = route.reverse ? "B" : "A";
	const to = route.reverse ? "A" : "B";
	const reading = formatDegrees(travelBearing(route));
	const opposite = formatDegrees(travelBearing(route) + 180);

	return [
		{
			title: "Spoji dvije točke",
			text: `Povuci crtu kursa od polazne točke ${from} do dolazne točke ${to}. Strelica pokazuje kamo ploviš.`,
		},
		{
			title: "Prvi trokut na crtu",
			text: "Jednim trokutom pokriješ crtu kursa: najdulja stranica mu leži točno na crti.",
		},
		{
			title: "Drugi trokut uz prvi",
			text: "Drugi trokut prisloni uz katetu prvog i drži ga čvrsto. Po njemu ćeš kliziti.",
		},
		{
			title: "Klizi bez okretanja",
			text: "Kliziš prvi trokut uz drugi, bez okretanja i bez odvajanja, dok najdulja stranica ne prođe kroz središte najbliže ruže. Ostaje usporedna s crtom kursa.",
		},
		{
			title: "Očitaj kut na rubu ruže",
			text: route.reverse
				? `Natrag od B do A ploviš povratnim kursom: ${backCourseSum(route.course)}. Pramac u središtu ruže gleda prema A, pa čitaš ${reading}, a ne ${opposite}.`
				: `Zamisli pramac u središtu ruže okrenut kamo ploviš, prema ${to}. Na toj strani najdulja stranica siječe vanjski krug na ${reading}. Suprotna strana, ${opposite}, bila bi pogreška za 180°.`,
		},
	];
}
