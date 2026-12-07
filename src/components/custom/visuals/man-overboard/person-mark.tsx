import type { IPoint } from "@/components/custom/visuals/man-overboard/mob-steps";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IPersonMarkProps {
	at: IPoint;
}

/** Head and raised arm of the person in the water, with a ripple ring. */
export default function PersonMark({ at }: IPersonMarkProps) {
	return (
		<g transform={`translate(${at.x} ${at.y})`}>
			<circle r="9" fill="none" stroke="white" strokeWidth="1.5" />
			<path
				d="M2 -2 L7 -9"
				stroke={PALETTE.navy}
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<circle r="4.5" fill={PALETTE.sun} stroke={PALETTE.navy} />
		</g>
	);
}
