import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	SPEED_LIMIT_KN,
	SPEED_ZONE_M,
	ZONE_LINES,
} from "@/components/custom/visuals/coast-distance/coast-rules";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import SurveyWater from "../shared/sea/survey-water";

interface ICoastSceneProps {
	length: number;
	/** Distance the boat keeps from the shore; with none the boat sits in open water and no numbers show. */
	minDistance?: number;
	showLabels: boolean;
	label: string;
}

const WIDTH = 360;
const SHORE_Y = 40;
const HEIGHT = 330;
const PX_PER_M = 0.7;
const BOAT_X = 262;
const HALO = {
	paintOrder: "stroke",
	stroke: "white",
	strokeWidth: 3,
	strokeLinejoin: "round",
} as const;

function yAt(metres: number) {
	return SHORE_Y + metres * PX_PER_M;
}

/** Top-down coast: land on top, distance lines in true proportion, a boat that is not to scale. */
export default function CoastScene({
	length,
	minDistance,
	showLabels,
	label,
}: ICoastSceneProps) {
	const t = useTranslations("visuals.coast-distance.scene");
	const hatchId = useId();
	const boatLength = 16 + (length - 5);
	const boatWidth = 8 + length * 0.1;
	const boatY =
		minDistance === undefined ? yAt(SPEED_ZONE_M) + 30 : yAt(minDistance) + 11;
	const half = boatLength / 2;

	return (
		<Stage
			model={{ id: "coast-distance", limits: [...ZONE_LINES] }}
			frame={{ value: (minDistance ?? 0) / 400, lift: length }}
			label={label}
		>
			<svg
				viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<defs>
					<pattern
						id={hatchId}
						width="8"
						height="8"
						patternUnits="userSpaceOnUse"
						patternTransform="rotate(45)"
					>
						<line
							x1="0"
							y1="0"
							x2="0"
							y2="8"
							stroke={SIGNAL.red}
							strokeWidth="2"
						/>
					</pattern>
				</defs>

				<rect width={WIDTH} height={HEIGHT} fill={PALETTE.sea} />
				<SurveyWater width={360} height={330} />
				<rect width={WIDTH} height={SHORE_Y} fill={PALETTE.land} />
				<line
					x1="0"
					x2={WIDTH}
					y1={SHORE_Y}
					y2={SHORE_Y}
					stroke={PALETTE.landEdge}
					strokeWidth="3"
				/>

				{minDistance === undefined ? null : (
					<rect
						y={SHORE_Y}
						width={WIDTH}
						height={minDistance * PX_PER_M}
						fill={`url(#${hatchId})`}
						opacity="0.22"
					/>
				)}

				{ZONE_LINES.map((metres) => (
					<g key={metres}>
						<line
							x1="0"
							x2={WIDTH}
							y1={yAt(metres)}
							y2={yAt(metres)}
							stroke={metres === minDistance ? SIGNAL.red : PALETTE.ocean}
							strokeWidth={metres === minDistance ? 2.5 : 1.25}
							strokeDasharray={metres === minDistance ? undefined : "5 4"}
						/>
						{showLabels ? (
							<text
								x="8"
								y={yAt(metres) - 5}
								fontSize="12"
								fontWeight="600"
								fill={PALETTE.navy}
								{...HALO}
							>
								{metres} m
							</text>
						) : null}
					</g>
				))}

				{showLabels && minDistance !== undefined ? (
					<g>
						<line
							x1="120"
							x2="120"
							y1={SHORE_Y + 2}
							y2={yAt(minDistance) - 2}
							stroke={SIGNAL.red}
							strokeWidth="2"
						/>
						<path
							d={`M115 ${yAt(minDistance) - 9} L120 ${yAt(minDistance) - 1} L125 ${yAt(minDistance) - 9} Z`}
							fill={SIGNAL.red}
						/>
						<text
							x="130"
							y={
								minDistance === ZONE_LINES[0]
									? yAt(minDistance) - 15
									: yAt(minDistance) - 40
							}
							fontSize="12"
							fontWeight="600"
							fill={SIGNAL.red}
							{...HALO}
						>
							{t("minDistance", { distance: minDistance })}
						</text>
					</g>
				) : null}

				{showLabels ? (
					<>
						<text
							x={WIDTH - 8}
							y={yAt(SPEED_ZONE_M) - 8}
							fontSize="12"
							textAnchor="end"
							fill={PALETTE.navy}
							{...HALO}
						>
							{t("speedZone", { zone: SPEED_ZONE_M, limit: SPEED_LIMIT_KN })}
						</text>
						<text
							x={WIDTH - 8}
							y={HEIGHT - 12}
							fontSize="12"
							textAnchor="end"
							fill={PALETTE.navy}
							{...HALO}
						>
							{t("planingZone", { zone: SPEED_ZONE_M })}
						</text>
						<text x="8" y="24" fontSize="12" fill={PALETTE.mute}>
							{t("shore")}
						</text>
					</>
				) : null}

				<g transform={`translate(${BOAT_X} ${boatY})`}>
					<path
						d={`M${-half} ${-boatWidth / 2} L${half - boatWidth} ${-boatWidth / 2} Q${half} ${-boatWidth / 2} ${half} 0 Q${half} ${boatWidth / 2} ${half - boatWidth} ${boatWidth / 2} L${-half} ${boatWidth / 2} Z`}
						fill="white"
						stroke={PALETTE.navy}
						strokeWidth="2"
						strokeLinejoin="round"
					/>
					<rect
						x={-half * 0.2}
						y={-boatWidth / 4}
						width={half * 0.6}
						height={boatWidth / 2}
						rx="1.5"
						fill={PALETTE.sky}
						opacity="0.5"
					/>
				</g>
			</svg>
		</Stage>
	);
}
