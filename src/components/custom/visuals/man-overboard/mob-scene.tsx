import { useTranslations } from "use-intl";
import BuoyMark from "@/components/custom/visuals/man-overboard/buoy-mark";
import FallMark from "@/components/custom/visuals/man-overboard/fall-mark";
import {
	type FallSide,
	fallPointFor,
	type IMobStep,
	SCENE_HEIGHT,
	SCENE_TOP,
	SCENE_WIDTH,
	trackFor,
} from "@/components/custom/visuals/man-overboard/mob-steps";
import PersonMark from "@/components/custom/visuals/man-overboard/person-mark";
import { smoothPath } from "@/components/custom/visuals/man-overboard/smooth-path";
import WindArrow from "@/components/custom/visuals/man-overboard/wind-arrow";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import DeckPlan from "@/components/custom/visuals/shared/sea/deck-plan";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import SurveyWater from "../shared/sea/survey-water";

interface IMobSceneProps {
	side: FallSide;
	step: IMobStep;
	label: string;
	showLabels: boolean;
}

/** Top-down view: the boat's track so far, the boat, and the person drifting from the spot of the fall. */
export default function MobScene({
	side,
	step,
	label,
	showLabels,
}: IMobSceneProps) {
	const t = useTranslations("visuals.man-overboard.scene");
	const track = trackFor(side).slice(0, step.trackEnd + 1);
	const { boat, person } = step;
	const fall = fallPointFor(side);

	return (
		<Stage
			disabled={!showLabels}
			caption={step.engineStopped ? t("engineStopped") : t("windAndWaves")}
			model={{
				id: "man-overboard",
				kind: side,
				weight: step.trackEnd,
				rescue: { fall, ...step },
			}}
			frame={{ boats: [boat, { ...person, heading: 0 }], lines: track }}
			label={label}
		>
			<svg
				viewBox={`0 ${SCENE_TOP} ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
				className="block w-full"
				role="img"
				aria-label={label}
			>
				<SurveyWater
					top={SCENE_TOP}
					width={SCENE_WIDTH}
					height={SCENE_HEIGHT}
				/>
				<WindArrow
					x={side === "desno" ? 40 : SCENE_WIDTH - 40}
					y={SCENE_TOP + 14}
				/>

				<path
					d={smoothPath(track)}
					fill="none"
					stroke={PALETTE.ocean}
					strokeWidth="2.5"
					strokeDasharray="6 4"
					strokeLinecap="round"
					opacity="0.8"
				/>
				{step.mark && <FallMark at={fall} showLabel={showLabels} />}

				{step.lookout && (
					<line
						x1={boat.x}
						y1={boat.y}
						x2={person.x}
						y2={person.y}
						stroke={PALETTE.sun}
						strokeWidth="2"
						strokeDasharray="2 4"
						strokeLinecap="round"
					/>
				)}
				{step.buoy && (
					<BuoyMark at={person} offsetX={side === "desno" ? 12 : -12} />
				)}
				<PersonMark at={person} />

				{!step.engineStopped && (
					<g
						transform={`translate(${boat.x} ${boat.y}) rotate(${boat.heading})`}
						stroke="white"
						strokeWidth="2"
						strokeLinecap="round"
						opacity="0.9"
					>
						<path d="M-4 17 L-8 30 M4 17 L8 30" />
					</g>
				)}
				<DeckPlan
					x={boat.x}
					y={boat.y}
					heading={boat.heading}
					scale={1.4}
					fill={PALETTE.navy}
				/>
				{step.engineStopped && showLabels && (
					<g fontSize="9" fontWeight="700" textAnchor="middle">
						<rect
							x={boat.x - 26}
							y={boat.y + 24}
							width="52"
							height="15"
							rx="6"
							fill="white"
							opacity="0.9"
						/>
						<text x={boat.x} y={boat.y + 35} fill={PALETTE.navy}>
							{t("engineStopped")}
						</text>
					</g>
				)}
			</svg>
		</Stage>
	);
}
