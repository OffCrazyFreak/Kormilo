import { useTranslations } from "use-intl";
import {
	bearingVector,
	CENTER,
	RING_INNER,
	RING_OUTER,
} from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

const TICKS = Array.from({ length: 72 }, (_, index) => index * 5);
const NUMBERS = Array.from({ length: 12 }, (_, index) => index * 30);

function onRing(bearing: number, radius: number) {
	const vector = bearingVector(bearing);

	return { x: CENTER.x + vector.x * radius, y: CENTER.y + vector.y * radius };
}

/** The chart's compass rose: a degree ring from 0 at true north, clockwise. */
export default function ChartRose() {
	const t = useTranslations("visuals.chart-triangles");
	const north = onRing(0, RING_OUTER + 14);

	return (
		<g>
			<circle
				cx={CENTER.x}
				cy={CENTER.y}
				r={RING_OUTER}
				fill="white"
				fillOpacity="0.7"
				stroke={PALETTE.navy}
				strokeWidth="1.2"
			/>
			<circle
				cx={CENTER.x}
				cy={CENTER.y}
				r={RING_INNER}
				fill="none"
				stroke={PALETTE.navy}
				strokeWidth="0.8"
			/>

			{TICKS.map((bearing) => {
				const inner = onRing(
					bearing,
					bearing % 10 === 0 ? RING_INNER : RING_OUTER - 5,
				);
				const outer = onRing(bearing, RING_OUTER);

				return (
					<line
						key={bearing}
						x1={inner.x}
						y1={inner.y}
						x2={outer.x}
						y2={outer.y}
						stroke={PALETTE.navy}
						strokeWidth="0.7"
					/>
				);
			})}

			{NUMBERS.map((bearing) => {
				const point = onRing(bearing, RING_INNER - 9);

				return (
					<text
						key={bearing}
						x={point.x}
						y={point.y + 3}
						textAnchor="middle"
						fontSize="8.5"
						fill={PALETTE.navy}
					>
						{bearing}
					</text>
				);
			})}

			<path
				d={`M${north.x} ${north.y - 6} L${north.x - 5} ${north.y + 6} L${north.x + 5} ${north.y + 6} Z`}
				fill={PALETTE.navy}
			/>
			<line
				x1={CENTER.x}
				y1={CENTER.y - RING_INNER + 18}
				x2={CENTER.x}
				y2={CENTER.y + RING_INNER - 18}
				stroke={PALETTE.navy}
				strokeOpacity="0.35"
			/>
			<line
				x1={CENTER.x - RING_INNER + 18}
				y1={CENTER.y}
				x2={CENTER.x + RING_INNER - 18}
				y2={CENTER.y}
				stroke={PALETTE.navy}
				strokeOpacity="0.35"
			/>
			<circle cx={CENTER.x} cy={CENTER.y} r="2.5" fill={PALETTE.navy} />
			<text
				x={CENTER.x}
				y={CENTER.y + 30}
				textAnchor="middle"
				fontSize="9"
				fontWeight="600"
				fill={PALETTE.navy}
				stroke="white"
				strokeWidth="3"
				paintOrder="stroke"
			>
				{t("roseTrue")}
			</text>
		</g>
	);
}
