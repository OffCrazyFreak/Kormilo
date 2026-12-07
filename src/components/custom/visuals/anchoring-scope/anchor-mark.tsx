import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IAnchorMarkProps {
	x: number;
	y: number;
	scale?: number;
	color?: string;
}

/** Simple anchor: ring, shank and two curved flukes, its crown at (x, y). */
export default function AnchorMark({
	x,
	y,
	scale = 1,
	color = PALETTE.navy,
}: IAnchorMarkProps) {
	return (
		<g
			transform={`translate(${x} ${y}) scale(${scale})`}
			stroke={color}
			strokeWidth="2.2"
			fill="none"
			strokeLinecap="round"
		>
			<circle cx={0} cy={-15} r={2.5} />
			<line x1={0} y1={-12.5} x2={0} y2={0} />
			<line x1={-5} y1={-9} x2={5} y2={-9} />
			<path d="M-8 -6 Q-7 0 0 0 Q7 0 8 -6" />
		</g>
	);
}
