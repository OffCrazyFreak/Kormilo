import type { IPoint } from "@/components/custom/visuals/man-overboard/mob-steps";
import { SIGNAL } from "@/components/custom/visuals/shared/visual-palette";

interface IBuoyMarkProps {
	at: IPoint;
	/** Which side of the person it floats on, away from the boat's final position. */
	offsetX: number;
}

/** Red and white lifebuoy floating next to the person. */
export default function BuoyMark({ at, offsetX }: IBuoyMarkProps) {
	return (
		<g transform={`translate(${at.x + offsetX} ${at.y - 3})`}>
			<circle r="5.5" fill="none" stroke={SIGNAL.red} strokeWidth="3.5" />
			<circle
				r="5.5"
				fill="none"
				stroke="white"
				strokeWidth="3.5"
				strokeDasharray="2.9 5.7"
			/>
		</g>
	);
}
