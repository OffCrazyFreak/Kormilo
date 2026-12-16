import Stage from "@/components/custom/visuals/shared/offshore/stage";
import DeckPlan from "@/components/custom/visuals/shared/sea/deck-plan";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import StreamArrow from "@/components/custom/visuals/wind-current-arrows/stream-arrow";
import {
	BOAT_HEADING,
	DIRECTION_ANGLE,
	DIRECTIONS,
	type Direction,
	movingAngle,
	type StreamKind,
} from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";
import SurveyWater from "../shared/sea/survey-water";

const CENTER = 120;

const LETTER_SPOT: Record<Direction, { x: number; y: number }> = {
	N: { x: CENTER, y: 17 },
	E: { x: 223, y: CENTER + 5 },
	S: { x: CENTER, y: 231 },
	W: { x: 17, y: CENTER + 5 },
};

interface IStreamSceneProps {
	kind: StreamKind;
	named: Direction;
	label: string;
	/** Question media: only the boat and the arrow, with no drift arrow and just the north letter. */
	hideAnswer: boolean;
}

/** A boat sailing east with the wind or current arrow on the side it is named by, and a red arrow for where it pushes the boat. */
export default function StreamScene({
	kind,
	named,
	label,
	hideAnswer,
}: IStreamSceneProps) {
	const pushAngle = movingAngle(kind, named);
	const letters = hideAnswer ? (["N"] as const) : DIRECTIONS;

	return (
		<Stage
			model={{
				id: "wind-current-arrows",
				kind,
			}}
			frame={{ value: pushAngle, track: DIRECTION_ANGLE[named] }}
			label={label}
		>
			<svg
				viewBox="0 0 240 240"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<SurveyWater width={240} height={240} />
				<circle cx={120} cy={120} r={93} fill="none" stroke="#1b6179" />
				<circle
					cx={120}
					cy={120}
					r={89}
					fill="none"
					stroke="#296876"
					strokeDasharray="1 6"
					strokeWidth={4}
				/>
				<g stroke={PALETTE.seaDeep} strokeWidth="1" strokeDasharray="3 5">
					<line x1={CENTER} x2={CENTER} y1="28" y2="212" />
					<line x1="28" x2="212" y1={CENTER} y2={CENTER} />
				</g>

				{letters.map((direction) => (
					<text
						key={direction}
						x={LETTER_SPOT[direction].x}
						y={LETTER_SPOT[direction].y}
						textAnchor="middle"
						fontSize="14"
						fontWeight={!hideAnswer && direction === named ? 800 : 500}
						fill={
							!hideAnswer && direction === named ? PALETTE.navy : PALETTE.mute
						}
					>
						{direction}
					</text>
				))}

				<g
					transform={`translate(${CENTER} ${CENTER}) rotate(${DIRECTION_ANGLE[named]})`}
				>
					<StreamArrow kind={kind} pointsInward={kind === "wind"} />
				</g>

				{!hideAnswer && (
					<g transform={`translate(${CENTER} ${CENTER}) rotate(${pushAngle})`}>
						<line
							x1="0"
							x2="0"
							y1="-28"
							y2="-36"
							stroke={SIGNAL.red}
							strokeWidth="5"
							strokeLinecap="round"
						/>
						<polygon
							points="-8,-34 8,-34 0,-45"
							fill={SIGNAL.red}
							stroke={SIGNAL.red}
							strokeLinejoin="round"
						/>
					</g>
				)}

				<DeckPlan x={CENTER} y={CENTER} heading={BOAT_HEADING} scale={2} />
			</svg>
		</Stage>
	);
}
