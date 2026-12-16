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
			<path
				d="M-3 -1L-7 3M5 -4L7 -9"
				stroke="#a56746"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<ellipse
				cy="2"
				rx="5"
				ry="3.6"
				fill="#ff651e"
				stroke={PALETTE.navy}
				strokeWidth=".7"
			/>
			<path d="M-3 2v2M3 2v2" stroke="white" strokeWidth="1.6" />
			<circle cy="-1" r="3.4" fill="#f2bc7c" stroke="#583122" />
			<path d="M-3 -1Q-1 -8 3 -2Z" fill="#583122" />
		</g>
	);
}
