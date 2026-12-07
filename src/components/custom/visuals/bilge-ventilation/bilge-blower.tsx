import { useReducedMotion } from "motion/react";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IBilgeBlowerProps {
	running: boolean;
	arrowId: string;
}

const DUCT_PATH = "M284 196 V96 Q284 92 288 92 H340";
const INTAKE_PATH =
	"M4 92 H68 Q94 92 94 120 V174 Q94 192 116 192 H262 Q284 192 284 172 V156";
const EXHAUST_PATH = "M284 112 V100 Q284 92 292 92 H352";

/** Ventilator in the bilge section: a pick-up low in the bilge, the blower, and the way out through the hull. */
export default function BilgeBlower({ running, arrowId }: IBilgeBlowerProps) {
	const reduce = useReducedMotion();
	const moving = running && !reduce;

	return (
		<g aria-hidden>
			<path d={DUCT_PATH} fill="none" stroke={PALETTE.navy} strokeWidth="11" />
			<path d={DUCT_PATH} fill="none" stroke={PALETTE.light} strokeWidth="7" />
			<path d="M272 196 L296 196 L290 186 L278 186 z" fill={PALETTE.navy} />

			<rect
				x="264"
				y="114"
				width="40"
				height="38"
				rx="9"
				fill={PALETTE.foam}
				stroke={PALETTE.navy}
				strokeWidth="2.5"
			/>
			<g fill={running ? PALETTE.ocean : PALETTE.mute}>
				{[0, 120, 240].map((angle) => (
					<ellipse
						key={angle}
						cx="284"
						cy="124"
						rx="4"
						ry="9"
						transform={`rotate(${angle} 284 133)`}
					/>
				))}
				{moving && (
					<animateTransform
						attributeName="transform"
						type="rotate"
						from="0 284 133"
						to="360 284 133"
						dur="0.9s"
						repeatCount="indefinite"
					/>
				)}
			</g>
			<circle cx="284" cy="133" r="3.5" fill={PALETTE.navy} />

			{running &&
				[INTAKE_PATH, EXHAUST_PATH].map((path) => (
					<path
						key={path}
						d={path}
						fill="none"
						stroke={PALETTE.sky}
						strokeWidth="3"
						strokeLinecap="round"
						strokeDasharray="7 7"
						markerEnd={`url(#${arrowId})`}
					>
						{moving && (
							<animate
								attributeName="stroke-dashoffset"
								from="0"
								to="-28"
								dur="1s"
								repeatCount="indefinite"
							/>
						)}
					</path>
				))}
		</g>
	);
}
