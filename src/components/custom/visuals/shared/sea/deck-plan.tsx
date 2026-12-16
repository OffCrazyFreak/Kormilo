interface IDeckPlanProps {
	x: number;
	y: number;
	heading: number;
	scale?: number;
	fill?: string;
	sail?: boolean;
}

export default function DeckPlan({
	x,
	y,
	heading,
	scale = 1,
	fill = "#0b4662",
	sail = false,
}: IDeckPlanProps) {
	return (
		<g transform={`translate(${x} ${y}) rotate(${heading}) scale(${scale})`}>
			<path
				d="M0-12Q10-4 6 11H-6Q-10-4 0-12"
				fill="#074057"
				opacity=".38"
				transform="translate(1 1)"
			/>
			<path
				d="M0-12Q8-6 5 10H-5Q-8-6 0-12"
				stroke="white"
				strokeWidth="1.25"
				fill={fill}
			/>
			<path d="M0-10L3-6H-3Z M-4 5H4V9H-4Z" fill="#d79e66" />
			<path d="M-3.8-4Q0-7 3.8-4L3.2 4H-3.2Z" fill="#fffae8" />
			<path d="M-3-3Q0-5.5 3-3L2-1H-2Z" fill="#1c4154" />
			<path
				d="M-3 6V8H3V6M-1 1H1"
				stroke="#fff9dc"
				strokeWidth=".8"
				fill="none"
			/>
			{sail && (
				<g stroke="#36556c" strokeWidth=".5">
					<path d="M0-10Q6-6 6 0L0-1Z" fill="#ffe4ae" />
					<path d="M0-1Q10 1 11 8L0 6Z" fill="#fffdf3" />
					<circle r=".9" fill="#ad7641" />
				</g>
			)}
		</g>
	);
}
