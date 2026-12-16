import { useId } from "react";
import { measure, type START } from "./dividers-steps";

interface IBrassDividersProps {
	route: typeof START;
	onScale: boolean;
}
const LEG = 198;

export default function BrassDividers({ route, onScale }: IBrassDividersProps) {
	const { A, B } = route;
	const { span, midY, upperY } = measure(route);
	const brass = useId();
	const midpointX = (A.x + B.x) / 2;
	const angle = (Math.atan2(B.y - A.y, B.x - A.x) * 180) / Math.PI;
	const opening = (Math.asin(span / 2 / LEG) * 180) / Math.PI;
	const height = Math.sqrt(LEG ** 2 - (span / 2) ** 2);
	const x = onScale ? 700 : midpointX;
	const y = onScale ? upperY + span / 2 : midY;
	return (
		<g
			className="pointer-events-none motion-reduce:transition-none!"
			style={{
				transform: `translate(${x}px,${y}px) rotate(${onScale ? -90 : angle}deg)`,
				transition: onScale
					? "transform 1250ms cubic-bezier(.42,0,.2,1)"
					: "none",
				filter: "drop-shadow(3px 5px 3px #44260555)",
			}}
		>
			<defs>
				<linearGradient id={brass}>
					{[
						"#76421c",
						"#edb75c",
						"#ffefac",
						"#cd872f",
						"#9a5a1f",
						"#ffd682",
						"#854418",
					].map((tone, i) => (
						<stop key={tone} offset={i / 6} stopColor={tone} />
					))}
				</linearGradient>
			</defs>
			<g transform={`translate(0 ${-height})`} stroke="#503013" strokeWidth="2">
				{[-opening, opening].map((turn) => (
					<g key={turn} transform={`rotate(${turn})`}>
						<path d="M-3 149H3L0 198Z" fill="#627888" stroke="#1b2c37" />
						<path d="M-9 0H9L6 152H-6Z" fill={`url(#${brass})`} />
						<path d="M-4 23L-3 135" stroke="#fff0a9" strokeWidth="1.5" />
						<rect
							x="-7"
							y="144"
							width="14"
							height="12"
							rx="3"
							fill={`url(#${brass})`}
						/>
						<circle cy="150" r="2" fill="#ffe59c" />
					</g>
				))}
				<circle r="18" fill={`url(#${brass})`} />
				<circle r="11" fill="#a96c27" stroke="#fff0bc" />
				<circle r="7" fill="#efc071" />
				<path d="M-5 4L5 -4" strokeWidth="3" />
			</g>
		</g>
	);
}
