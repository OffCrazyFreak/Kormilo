import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

const SPACING = 44;
const ROWS = 8;

function crestPath(y: number) {
	return `M-20 ${y} q10 -7 20 0${" t20 0".repeat(17)}`;
}

const ROW_YS = Array.from(
	{ length: ROWS },
	(_, row) => row * SPACING - SPACING,
);

interface IWaveLinesProps {
	/** Seconds for one wave to travel one row; 0 keeps the waves still. */
	shift: number;
}

/** Horizontal wave crests that slide down the scene by one row, so a looping shift looks endless. */
export default function WaveLines({ shift }: IWaveLinesProps) {
	return (
		<g
			style={
				shift > 0
					? { animation: `wave-heading-slide ${shift}s linear infinite` }
					: undefined
			}
		>
			{ROW_YS.map((y) => (
				<path
					key={y}
					d={crestPath(y)}
					fill="none"
					stroke={PALETTE.ocean}
					strokeWidth="2"
					strokeLinecap="round"
					opacity="0.5"
				/>
			))}
		</g>
	);
}

export const WAVE_SPACING = SPACING;
