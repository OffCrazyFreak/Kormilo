import {
	bearingVector,
	CENTER,
	RING_OUTER,
} from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import { normalizeDegrees } from "@/components/custom/visuals/shared/bearing";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface IReadingMarkProps {
	bearing: number;
	arrowId: string;
}

export function formatDegrees(bearing: number): string {
	return `${String(Math.round(normalizeDegrees(bearing))).padStart(3, "0")}°`;
}

function pointAt(bearing: number, radius: number) {
	const vector = bearingVector(bearing);

	return { x: CENTER.x + vector.x * radius, y: CENTER.y + vector.y * radius };
}

/** The bow at the rose centre points where you sail; the reading is on that side, the opposite side is 180° off. */
export default function ReadingMark({ bearing, arrowId }: IReadingMarkProps) {
	const bow = pointAt(bearing, RING_OUTER - 16);
	const hit = pointAt(bearing, RING_OUTER);
	const label = pointAt(bearing, RING_OUTER + 24);
	const opposite = pointAt(bearing + 180, RING_OUTER);
	const oppositeLabel = pointAt(bearing + 180, RING_OUTER + 20);

	return (
		<g>
			<line
				x1={CENTER.x}
				y1={CENTER.y}
				x2={bow.x}
				y2={bow.y}
				stroke={SIGNAL.red}
				strokeWidth="3"
				strokeLinecap="round"
				markerEnd={`url(#${arrowId})`}
			/>
			<circle cx={opposite.x} cy={opposite.y} r="4" fill={PALETTE.mute} />
			<text
				x={oppositeLabel.x}
				y={oppositeLabel.y + 4}
				textAnchor="middle"
				fontSize="11"
				fontWeight="600"
				fill={PALETTE.navy}
				fillOpacity="0.75"
				stroke="white"
				strokeWidth="3"
				paintOrder="stroke"
			>
				{formatDegrees(bearing + 180)}
			</text>
			<circle
				cx={hit.x}
				cy={hit.y}
				r="6"
				fill={PALETTE.sun}
				stroke={PALETTE.navy}
				strokeWidth="1.5"
			/>
			<rect
				x={label.x - 24}
				y={label.y - 11}
				width="48"
				height="22"
				rx="11"
				fill={PALETTE.navy}
			/>
			<text
				x={label.x}
				y={label.y + 5}
				textAnchor="middle"
				fontSize="13"
				fontWeight="700"
				fill="white"
			>
				{formatDegrees(bearing)}
			</text>
		</g>
	);
}
