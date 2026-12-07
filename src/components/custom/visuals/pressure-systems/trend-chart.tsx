import { motion, useReducedMotion } from "motion/react";
import {
	type PressureTrend,
	TREND_READINGS,
} from "@/components/custom/visuals/pressure-systems/pressure-math";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface ITrendChartProps {
	trend: PressureTrend;
	/** Question media: a neutral colour, so a red curve does not hint at bad weather. */
	hideAnswer?: boolean;
}

const SHAPE_LABEL: Record<PressureTrend, string> = {
	raste: "tlak postupno raste",
	pada: "tlak postupno pada",
	nagli: "tlak je prvo gotovo ravan, a zatim naglo pada",
};

const LEFT = 44;
const RIGHT = 300;
const TOP = 12;
const BOTTOM = 150;

function xAt(index: number, count: number): number {
	return LEFT + 10 + ((RIGHT - LEFT - 20) / (count - 1)) * index;
}

/** Barometer readings over a few hours; the values are a sketch of the shape, not hPa. */
export default function TrendChart({
	trend,
	hideAnswer = false,
}: ITrendChartProps) {
	const reduce = useReducedMotion();
	const readings = TREND_READINGS[trend];
	const points = readings.map((y, i) => ({
		x: xAt(i, readings.length),
		y,
	}));
	const path = points
		.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`)
		.join(" ");
	const stroke = trend === "nagli" && !hideAnswer ? SIGNAL.red : PALETTE.ocean;

	return (
		<svg
			viewBox="0 0 320 190"
			className="block w-full rounded-2xl"
			role="img"
			aria-label={`Krivulja tlaka zraka kroz nekoliko sati, očitanja barometra: ${SHAPE_LABEL[trend]}`}
		>
			<rect width="320" height="190" fill={PALETTE.foam} rx="16" />

			<path
				d={`M${LEFT} ${TOP} V${BOTTOM} H${RIGHT}`}
				fill="none"
				stroke={PALETTE.navy}
				strokeWidth="1.5"
			/>
			<text
				x={LEFT - 8}
				y={TOP + 8}
				textAnchor="end"
				fontSize="11"
				fill={PALETTE.mute}
			>
				tlak
			</text>
			<text
				x={RIGHT}
				y={BOTTOM + 20}
				textAnchor="end"
				fontSize="11"
				fill={PALETTE.mute}
			>
				sati
			</text>

			{points.map((p) => (
				<line
					key={p.x}
					x1={p.x}
					x2={p.x}
					y1={BOTTOM}
					y2={BOTTOM + 5}
					stroke={PALETTE.navy}
					strokeWidth="1.5"
				/>
			))}

			<motion.path
				key={trend}
				d={path}
				fill="none"
				stroke={stroke}
				strokeWidth="4"
				strokeLinecap="round"
				strokeLinejoin="round"
				initial={reduce ? false : { pathLength: 0 }}
				animate={{ pathLength: 1 }}
				transition={{ duration: 0.8, ease: "easeOut" }}
			/>
			{points.map((p) => (
				<circle
					key={p.x}
					cx={p.x}
					cy={p.y}
					r="5"
					fill="white"
					stroke={stroke}
					strokeWidth="2.5"
				/>
			))}
		</svg>
	);
}
