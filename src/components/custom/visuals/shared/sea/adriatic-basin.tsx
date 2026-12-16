import { useId } from "react";
import map from "./adriatic.webp";

export default function AdriaticBasin() {
	const grid = useId();
	return (
		<g aria-hidden>
			<image href={map} width="320" height="340" />
			<defs>
				<pattern
					id={grid}
					width="35"
					height="48"
					x="21.75"
					y="21.2"
					patternUnits="userSpaceOnUse"
				>
					<path
						d="M0 48V0H35"
						stroke="#173b43"
						strokeOpacity=".24"
						strokeWidth=".65"
						fill="none"
					/>
				</pattern>
			</defs>
			<rect width="320" height="340" fill={`url(#${grid})`} />
			<g
				fontFamily="monospace"
				fontSize="7"
				fill="#163847"
				stroke="#fff9e7"
				strokeWidth="2"
				paintOrder="stroke"
			>
				{[12, 14, 16, 18].map((deg) => (
					<text
						key={deg}
						x={160 + (deg - 15.95) * 35}
						y={10}
						textAnchor="middle"
					>
						{deg}°E
					</text>
				))}
				{[40, 42, 44, 46].map((deg) => (
					<text key={deg} x={3} y={170 - (deg - 42.9) * 48 + 2}>
						{deg}°N
					</text>
				))}
			</g>
		</g>
	);
}
