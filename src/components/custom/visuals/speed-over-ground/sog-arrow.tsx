import type { IVector } from "@/components/custom/visuals/speed-over-ground/sog-math";

interface ISogArrowProps {
	from: IVector;
	to: IVector;
	color: string;
}

const HEAD_LENGTH = 11;
const HEAD_HALF_WIDTH = 6;

/** A straight arrow with a filled head, drawn in SVG user units. */
export default function SogArrow({ from, to, color }: ISogArrowProps) {
	const length = Math.hypot(to.x - from.x, to.y - from.y);
	const ux = (to.x - from.x) / length;
	const uy = (to.y - from.y) / length;
	const base = { x: to.x - ux * HEAD_LENGTH, y: to.y - uy * HEAD_LENGTH };
	const left = {
		x: base.x - uy * HEAD_HALF_WIDTH,
		y: base.y + ux * HEAD_HALF_WIDTH,
	};
	const right = {
		x: base.x + uy * HEAD_HALF_WIDTH,
		y: base.y - ux * HEAD_HALF_WIDTH,
	};

	return (
		<g>
			<path
				d={`M${from.x} ${from.y} L${base.x} ${base.y}`}
				stroke={color}
				strokeWidth="3.5"
				strokeLinecap="round"
				fill="none"
			/>
			<polygon
				points={`${to.x},${to.y} ${left.x},${left.y} ${right.x},${right.y}`}
				fill={color}
			/>
		</g>
	);
}
