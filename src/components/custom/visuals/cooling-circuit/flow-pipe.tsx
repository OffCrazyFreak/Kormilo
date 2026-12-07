import { motion } from "motion/react";
import type { IArrowSpot } from "@/components/custom/visuals/cooling-circuit/cooling-geometry";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

export type Water = "sea" | "fresh";

const WATER_COLORS: Record<Water, { fill: string; dots: string }> = {
	sea: { fill: "#bfe0fa", dots: PALETTE.ocean },
	fresh: { fill: PALETTE.sunPale, dots: SIGNAL.red },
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
			<path
				d={path}
				fill="none"
				stroke={PALETTE.navy}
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

			{playing ? (
				<motion.path
					{...dotProps}
					animate={{ strokeDashoffset: [0, -DOT_PERIOD] }}
					transition={{
						duration: 0.8,
						ease: "linear",
						repeat: Number.POSITIVE_INFINITY,
					}}
				/>
			) : (
				<path {...dotProps} />
			)}

			{arrows.map((arrow) => (
				<polygon
					key={`${arrow.x}-${arrow.y}`}
					points="-6,5 6,5 0,-7"
					transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.angle})`}
					fill={PALETTE.navy}
					stroke="white"
					strokeWidth="1.5"
					strokeLinejoin="round"
				/>
			))}
		</g>
	);
}
