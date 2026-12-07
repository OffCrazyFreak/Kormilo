export const SYSTEMS = ["anticiklona", "ciklona"] as const;
export type PressureSystem = (typeof SYSTEMS)[number];

export const TRENDS = ["raste", "pada", "nagli"] as const;
export type PressureTrend = (typeof TRENDS)[number];

export interface ISystemInfo {
	name: string;
	letter: "H" | "L";
	pressure: string;
	weather: string;
	rotation: string;
	/** What the arrows do on the map, from the rule that air flows from high to low pressure. */
	flow: string;
}

export const SYSTEM_INFO: Record<PressureSystem, ISystemInfo> = {
	anticiklona: {
		name: "Anticiklona",
		letter: "H",
		pressure: "visok tlak",
		weather: "uglavnom lijepo vrijeme",
		rotation: "u smjeru kazaljke na satu",
		flow: "Zrak ide iz visokog tlaka prema van, pa strelice izlaze iz središta.",
	},
	ciklona: {
		name: "Ciklona",
		letter: "L",
		pressure: "nizak tlak",
		weather: "oblaci, kiša, vjetar",
		rotation: "suprotno od kazaljke na satu",
		flow: "Zrak ide prema niskom tlaku, pa se strelice uvijaju prema središtu.",
	},
};

export interface IPoint {
	x: number;
	y: number;
}

export const MAP_CENTER: IPoint = { x: 160, y: 150 };

/** Angle grows counter-clockwise on the map (north up), like a compass seen from above. */
function polar(angleDeg: number, radius: number): IPoint {
	const angle = (angleDeg * Math.PI) / 180;

	return {
		x: MAP_CENTER.x + radius * Math.cos(angle),
		y: MAP_CENTER.y - radius * Math.sin(angle),
	};
}

export interface ISpiralArrow {
	line: string;
	head: string;
}

const ARM_COUNT = 5;
const INNER_RADIUS = 52;
const OUTER_RADIUS = 128;
const TURN_DEGREES = 75;
const STEPS = 16;
const HEAD_LENGTH = 11;
const HEAD_HALF_WIDTH = 5;

function toPath(points: IPoint[]): string {
	return points
		.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
		.join(" ");
}

function arrowHead(from: IPoint, tip: IPoint): string {
	const dx = tip.x - from.x;
	const dy = tip.y - from.y;
	const length = Math.hypot(dx, dy);
	const ux = dx / length;
	const uy = dy / length;
	const base = { x: tip.x - ux * HEAD_LENGTH, y: tip.y - uy * HEAD_LENGTH };
	const left = {
		x: base.x - uy * HEAD_HALF_WIDTH,
		y: base.y + ux * HEAD_HALF_WIDTH,
	};
	const right = {
		x: base.x + uy * HEAD_HALF_WIDTH,
		y: base.y - ux * HEAD_HALF_WIDTH,
	};

	return `${toPath([left, tip, right])} Z`;
}

/** Ciklona: inward and counter-clockwise. Anticiklona: outward and clockwise (northern hemisphere). */
export function spiralArrows(system: PressureSystem): ISpiralArrow[] {
	const inward = system === "ciklona";

	return Array.from({ length: ARM_COUNT }, (_, arm) => {
		const startAngle = (360 / ARM_COUNT) * arm + 90;
		const points = Array.from({ length: STEPS + 1 }, (_, step) => {
			const t = step / STEPS;
			const radius = inward
				? OUTER_RADIUS - (OUTER_RADIUS - INNER_RADIUS) * t
				: INNER_RADIUS + (OUTER_RADIUS - INNER_RADIUS) * t;
			const turn = inward ? TURN_DEGREES * t : -TURN_DEGREES * t;

			return polar(startAngle + turn, radius);
		});

		const tip = points.at(-1) ?? MAP_CENTER;
		const beforeTip = points.at(-2) ?? MAP_CENTER;

		return {
			line: toPath(points.slice(0, -1)),
			head: arrowHead(beforeTip, tip),
		};
	});
}

export const ISOBAR_RADII = [34, 68, 102, 136] as const;

/** Barometer readings, higher y is lower pressure; the numbers are a sketch, not hPa. */
export const TREND_READINGS: Record<PressureTrend, number[]> = {
	raste: [100, 92, 84, 76, 68, 60],
	pada: [60, 68, 76, 84, 92, 100],
	nagli: [60, 62, 66, 78, 104, 140],
};

export const TREND_TEXT: Record<
	PressureTrend,
	{ label: string; text: string }
> = {
	raste: {
		label: "Tlak raste",
		text: "Približava se anticiklona: uglavnom lijepo vrijeme.",
	},
	pada: {
		label: "Tlak pada",
		text: "Približava se ciklona: oblaci, kiša, vjetar.",
	},
	nagli: {
		label: "Nagli pad",
		text: "Pogoršanje i jak vjetar. Što brže pada, to je bliže i jače.",
	},
};
