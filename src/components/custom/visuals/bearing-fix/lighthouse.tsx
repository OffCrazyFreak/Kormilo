import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface ILighthouseProps {
	/** Position of the light, which is the point the bearings are taken to. */
	x: number;
	y: number;
	label?: string;
}

/** A small charted lighthouse: white tower, lit top. */
export default function Lighthouse({ x, y, label }: ILighthouseProps) {
	return (
		<g>
			<path
				d={`M${x - 5} ${y + 13} L${x - 3} ${y + 2} H${x + 3} L${x + 5} ${y + 13} Z`}
				fill={SIGNAL.white}
				stroke={PALETTE.navy}
				strokeWidth="1.2"
			/>
			<circle cx={x} cy={y} r="3.2" fill={PALETTE.sun} stroke={PALETTE.navy} />
			{label && (
				<text
					x={x - 9}
					textAnchor="end"
					y={y + 4}
					fontSize="11"
					fontWeight="600"
					fill={PALETTE.navy}
				>
					{label}
				</text>
			)}
		</g>
	);
}
