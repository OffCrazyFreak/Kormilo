interface IFlameIconProps {
	x: number;
	y: number;
	scale?: number;
}

/** A flame with its base on (x, y). */
export default function FlameIcon({ x, y, scale = 1 }: IFlameIconProps) {
	return (
		<g transform={`translate(${x} ${y}) scale(${scale})`}>
			<path
				d="M0 0 C-11 0 -13 -12 -7 -20 C-6 -14 -3 -13 -3 -13 C-4 -24 3 -30 4 -36 C12 -27 14 -8 8 -2 C6 0 3 0 0 0 z"
				fill="#f26b1d"
				stroke="#b3360f"
				strokeWidth="1.2"
			/>
			<path
				d="M0 0 C-5 0 -6 -6 -3 -10 C-2 -7 0 -7 0 -7 C0 -12 3 -14 4 -17 C7 -11 6 -3 3 -1 C2 0 1 0 0 0 z"
				fill="#ffd23f"
			/>
		</g>
	);
}
