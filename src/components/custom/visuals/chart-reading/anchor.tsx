interface IAnchorProps {
	x: number;
	y: number;
	color: string;
	/** Turns the anchor upside down, as on the shore board. */
	inverted?: boolean;
	crossed?: boolean;
	size?: number;
}

/** A small anchor, 16 units tall at size 1, centred on x and y. */
export default function Anchor({
	x,
	y,
	color,
	inverted = false,
	crossed = false,
	size = 1,
}: IAnchorProps) {
	return (
		<g
			transform={`translate(${x} ${y}) scale(${size}) ${inverted ? "rotate(180)" : ""}`}
			fill="none"
			stroke={color}
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="0" cy="-8" r="2" />
			<path d="M0 -6 V8 M-4 -3 H4 M-8 3 Q-8 9 0 9 Q8 9 8 3" />
			{crossed && <path d="M-9 -9 L9 9 M9 -9 L-9 9" strokeWidth="1.4" />}
		</g>
	);
}
