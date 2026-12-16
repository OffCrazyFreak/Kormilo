import { useId } from "react";

interface IHorizonProps {
	daylight?: number;
}

const stars = Array.from({ length: 48 }, (_, i) => ({
	x: (73 * i + 3) % 319,
	y: (i * i * 23 + 17) % 88,
	r: i % 5 === 0 ? 0.81 : 0.38,
}));
const ripples = Array.from({ length: 135 }, (_, i) => ({
	x: (i * 137) % 320,
	y: 115 + ((23 * i) % 89),
	width: 3 + ((i * 7) % 16),
}));

/** Shared horizon at y=112 in the 320 by 200 fallback view. */
export default function Horizon({ daylight = 0 }: IHorizonProps) {
	const id = useId();
	return (
		<g>
			<defs>
				<linearGradient id={id} x2="0" y2="1">
					<stop stopColor="#04142b" />
					<stop offset=".35" stopColor="#253e6a" />
					<stop offset=".56" stopColor="#995f7f" />
					<stop offset=".561" stopColor="#285381" />
					<stop offset="1" stopColor="#020e23" />
				</linearGradient>
				<linearGradient id={`${id}sun`} x2="0" y2="1">
					<stop stopColor="#3899d1" />
					<stop offset=".35" stopColor="#ffd599" />
					<stop offset=".56" stopColor="#f69c55" />
					<stop offset=".561" stopColor="#27c7c2" />
					<stop offset="1" stopColor="#034365" />
				</linearGradient>
				<radialGradient id={`${id}halo`}>
					<stop stopColor="#fffce1" />
					<stop offset="1" stopColor="#fffce1" stopOpacity="0" />
				</radialGradient>
			</defs>
			<rect width="320" height="200" fill={`url(#${id})`} />
			<g fill="#eaffff">
				{stars.map(({ x, y, r }) => (
					<circle key={x} cx={x} cy={y} r={r} />
				))}
			</g>
			<rect
				width="320"
				height="200"
				opacity={daylight}
				fill={`url(#${id}sun)`}
			/>
			<g transform={`translate(57 ${54 + daylight * 31})`}>
				<circle r="29" opacity=".48" fill={`url(#${id}halo)`} />
				<circle r={6 + daylight * 5} fill="#fff9cd" />
			</g>
			<path
				d="M0 94l22 4 17 6 55 -2 17 5 36 2 45 -7 33 -3 25 -9 18 2 15 -8 37 1v27H0Z"
				fill="#204766"
				opacity=".78"
			/>
			<path
				d="M0 102l19 -3 19 5 54 8h-92Zm210 10 41 -10 21 -1 28 -6 20 2v15Z"
				fill="#122d43"
			/>
			<g fill="#ffd491">
				{[245, 254, 258, 277, 286, 290, 295, 312].map((x) => (
					<circle key={x} cx={x} cy={109 - (x % 4)} r=".68" />
				))}
			</g>
			<g fill="#86cbe6">
				{ripples.map(({ x, y, width }) => (
					<rect
						key={x}
						x={x}
						y={y}
						width={width}
						height={y / 220}
						opacity={0.08 + (x % 5) * 0.05}
					/>
				))}
			</g>
			<g fill="#ffe5b4" opacity=".5">
				{ripples.slice(0, 29).map(({ x, y, width }) => (
					<rect key={x} x={42 + (x % 20)} y={y} width={width} height=".85" />
				))}
			</g>
		</g>
	);
}
