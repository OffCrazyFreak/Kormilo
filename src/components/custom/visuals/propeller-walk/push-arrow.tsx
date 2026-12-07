import type {
	ISwing,
	Side,
} from "@/components/custom/visuals/propeller-walk/propeller-walk-logic";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IPushArrowProps {
	side: Side;
	y: number;
	/** Half the hull's width at this height, so the arrow starts at the side. */
	edge: number;
	strength: ISwing["strength"];
	label: string;
	arrowId: string;
}

/** A sideways arrow from the hull showing where that end of the boat is pushed. */
export default function PushArrow({
	side,
	y,
	edge,
	strength,
	label,
	arrowId,
}: IPushArrowProps) {
	const direction = side === "lijevo" ? -1 : 1;
	const length = strength === "jako" ? 36 : 18;
	const start = 115 + direction * (edge + 4);
	const end = start + direction * length;

	return (
		<g>
			<line
				x1={start}
				y1={y}
				x2={end}
				y2={y}
				stroke={PALETTE.navy}
				strokeWidth={3}
				strokeDasharray={strength === "jako" ? undefined : "4 3"}
				markerEnd={`url(#${arrowId})`}
			/>
			<text
				x={(start + end) / 2}
				y={y - 9}
				textAnchor="middle"
				fontSize="12"
				fontWeight="600"
				fill={PALETTE.navy}
			>
				{label}
			</text>
		</g>
	);
}
