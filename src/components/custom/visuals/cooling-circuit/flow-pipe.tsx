import type { IArrowSpot } from "@/components/custom/visuals/cooling-circuit/cooling-geometry";

type Water = "sea" | "fresh";

const WATER_COLORS: Record<Water, { fill: string; dots: string }> = {
	sea: { fill: "#138bdd", dots: "#b7f5ff" },
	fresh: { fill: "#f04838", dots: "#fff1bd" },
};

const DOT_PERIOD = 12;

interface IFlowPipeProps {
	path: string;
	water: Water;
	arrows: IArrowSpot[];
	/** Dots move along the pipe; when false they stand still, so the pipe still reads. */
	playing: boolean;
}

/** One water pipe with dots that move in the flow direction and fixed arrowheads that show it without motion. */
export default function FlowPipe({
	path,
	water,
	arrows,
	playing,
}: IFlowPipeProps) {
	const colors = WATER_COLORS[water];
	const dotProps = {
		d: path,
		fill: "none",
		stroke: colors.dots,
		strokeWidth: 5,
		strokeLinecap: "round" as const,
		strokeLinejoin: "round" as const,
		strokeDasharray: `0 ${DOT_PERIOD}`,
	};

	return (
		<g>
			<style>{`@keyframes cooling-flow {to{stroke-dashoffset:-${DOT_PERIOD}}}`}</style>
			<path
				d={path}
				fill="none"
				stroke={"#031822"}
				strokeWidth="14"
				strokeLinejoin="round"
			/>
			<path
				d={path}
				fill="none"
				stroke={colors.fill}
				strokeWidth="10"
				strokeLinejoin="round"
			/>

			<path
				{...dotProps}
				style={{
					animation: "cooling-flow .8s linear infinite",
					animationPlayState: playing ? "running" : "paused",
				}}
			/>
			{arrows.map((arrow) => (
				<polygon
					key={`${arrow.x}-${arrow.y}`}
					points="-6,5 6,5 0,-7"
					transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.angle})`}
					fill={"#031822"}
					stroke="white"
					strokeWidth="1.5"
					strokeLinejoin="round"
				/>
			))}
		</g>
	);
}
