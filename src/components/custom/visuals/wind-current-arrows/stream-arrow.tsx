import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import type { StreamKind } from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";

interface IStreamArrowProps {
	kind: StreamKind;
	/** True when the tip points at the boat (wind), false when it points to the scene edge (current). */
	pointsInward: boolean;
}

const NEAR = 48;
const FAR = 84;
const HEAD = 11;

/** Drawn on the north side of the scene (up is -y); the caller rotates it to the named side. Wind is air streaks, current is a wavy line. */
export default function StreamArrow({ kind, pointsInward }: IStreamArrowProps) {
	const shaftStart = pointsInward ? NEAR + HEAD - 1 : NEAR;
	const shaftEnd = pointsInward ? FAR : FAR - HEAD + 1;
	const tip = pointsInward ? NEAR : FAR;
	const base = pointsInward ? NEAR + HEAD : FAR - HEAD;

	return (
		<g>
			{kind === "wind" ? (
				<g stroke={PALETTE.navy} strokeLinecap="round">
					<line x1="0" x2="0" y1={-shaftStart} y2={-shaftEnd} strokeWidth="3" />
					<line
						x1="-9"
						x2="-9"
						y1={-shaftStart - 4}
						y2={-shaftEnd + 2}
						strokeWidth="2"
					/>
					<line
						x1="9"
						x2="9"
						y1={-shaftStart - 4}
						y2={-shaftEnd + 2}
						strokeWidth="2"
					/>
				</g>
			) : (
				<path
					d={`M0 ${-shaftStart} q6 -4 0 -8 t0 -8 t0 -8`}
					fill="none"
					stroke={PALETTE.navy}
					strokeWidth="3.5"
					strokeLinecap="round"
				/>
			)}
			<polygon
				points={`-8,${-base} 8,${-base} 0,${-tip}`}
				fill={PALETTE.navy}
				stroke={PALETTE.navy}
				strokeWidth="1"
				strokeLinejoin="round"
			/>
		</g>
	);
}
