import { useId } from "react";

interface IChartPaperProps {
	width: number;
	height: number;
	edgeTicks?: boolean;
	corner?: "ne" | "sw" | "both" | "none";
}
const coast =
	"M0 0 H106 L99 6 84 7 76 12 70 10 54 16 48 23 37 22 32 28 37 34 29 39 22 37 20 44 14 46 12 55 5 61 0 59 Z";
const rock = "M47 36 Q49 30 55 32 L63 29 67 34 61 36 58 40 52 38 Z";
const hills = [
	"M0 47L9 43 14 33 25 31 28 21 41 16 46 11 67 7 74 0",
	"M0 33Q17 31 19 20T51 0",
	"M0 21L11 19 13 12 28 8 30 0",
];
const widths = [30, 19, 10, 1];
const tones = ["#bde6e8", "#96d3dd", "#7fc7d4", "#f6e8a7"];
const ticks = Array.from({ length: 44 }, (_, i) => i);
export default function ChartPaper({
	width,
	height,
	corner = "both",
	edgeTicks = true,
}: IChartPaperProps) {
	const clip = useId();
	const sheet = width / 340;
	return (
		<g pointerEvents="none" clipPath={`url(#${clip})`}>
			<defs>
				<clipPath id={clip}>
					<rect width={width} height={height} />
				</clipPath>
			</defs>
			<rect width={width} height={height} fill="#fffdf0" />
			{(["ne", "sw"] as const).map((place) =>
				corner === "both" || corner === place ? (
					<g
						key={place}
						transform={
							place === "ne"
								? `translate(${width} 0) scale(${-sheet} ${sheet})`
								: `translate(0 ${height}) scale(${sheet} ${-sheet})`
						}
					>
						{widths.map((w, i) => (
							<path
								key={w}
								d={`${coast} ${rock}`}
								stroke={i === 3 ? "#625840" : tones[i]}
								fill={tones[i]}
								strokeLinejoin="round"
								strokeWidth={w}
							/>
						))}
						{hills.map((path) => (
							<path
								key={path}
								d={path}
								fill="none"
								stroke="#ad8c52"
								strokeWidth=".69"
							/>
						))}
						<path
							d="M1 42 Q9 34 11 25 T30 16 L57 4"
							stroke="#765938"
							strokeWidth="1.25"
							fill="none"
						/>
						{ticks.slice(1, 15).map((i) => (
							<rect
								key={i}
								x={18 + i * 2.9}
								y={15 - i * 0.78 + (i % 3) * 1.61}
								width={i % 2 ? 1.67 : 2.52}
								height={2.25}
								fill="#674f3a"
								transform="rotate(-10 25 11)"
							/>
						))}
						<path
							d="M31 27L39 35 44 31M37 24l9 5M19 45l7 6"
							fill="none"
							stroke="#2b3846"
							strokeWidth="1.5"
						/>
						<path d="M36 34Q45 34 49 47Q37 43 36 34" fill="#aa2273" />
						<circle cx="36" cy="34" r="1.55" stroke="#573252" fill="white" />
					</g>
				) : null,
			)}
			{edgeTicks &&
				ticks.map((i) => (
					<path
						key={i}
						d={`M${(i * width) / 44} 0v${i % 5 ? 2 : 4}M${(i * width) / 44} ${height}v-${i % 5 ? 2 : 4}M0 ${(i * height) / 44}h${i % 5 ? 2 : 4}M${width} ${(i * height) / 44}h-${i % 5 ? 2 : 4}`}
						stroke="#43474b"
						strokeWidth=".69"
					/>
				))}
		</g>
	);
}
