import { useId } from "react";
import { useTranslations } from "use-intl";
import LightRing from "@/components/custom/visuals/overtaking-zone/light-ring";
import {
	CENTER,
	type IOwnPose,
	LANE,
	type OwnKind,
	SIZE,
} from "@/components/custom/visuals/overtaking-zone/overtaking-geometry";
import SceneTag from "@/components/custom/visuals/overtaking-zone/scene-tag";
import SectorOverlay from "@/components/custom/visuals/overtaking-zone/sector-overlay";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import SurveyWater from "../shared/sea/survey-water";

/** Below this the tag would leave the drawing, so it goes above the boat. */
const TAG_FLIP_Y = SIZE - 38;

interface IOvertakingSceneProps {
	own: IOwnPose;
	ownKind: OwnKind;
	/** Draws your track when you pass on a parallel course. */
	showLane: boolean;
	showLabels: boolean;
	label: string;
}

/** Top-down view: the other vessel in the middle, heading up, and your boat around it. */
export default function OvertakingScene({
	own,
	ownKind,
	showLane,
	showLabels,
	label,
}: IOvertakingSceneProps) {
	const t = useTranslations("visuals.overtaking-zone.scene");
	const clipId = useId();

	return (
		<Stage
			model={{
				id: "overtaking-zone",
				kind: ownKind,
				variant: "large",
				lane: showLane,
			}}
			frame={{ boats: [own, { x: 180, y: 180, heading: 0 }] }}
			label={label}
		>
			<svg
				viewBox={`0 0 ${SIZE} ${SIZE}`}
				className="block w-full"
				role="img"
				aria-label={label}
			>
				<defs>
					<clipPath id={clipId}>
						<rect width={SIZE} height={SIZE} rx="16" />
					</clipPath>
				</defs>
				<rect width={SIZE} height={SIZE} rx="16" fill={PALETTE.sea} />
				<SurveyWater width={360} height={360} />

				<g clipPath={`url(#${clipId})`}>
					<SectorOverlay showLabels={showLabels} />
				</g>

				{showLane && (
					<line
						x1={LANE.x}
						y1={LANE.fromY}
						x2={LANE.x}
						y2={LANE.toY}
						stroke={PALETTE.navy}
						strokeOpacity="0.4"
						strokeWidth="2"
						strokeDasharray="3 5"
					/>
				)}

				{showLabels && <LightRing />}
				<BoatIcon
					x={CENTER}
					y={CENTER}
					heading={0}
					scale={1.6}
					fill={PALETTE.ocean}
				/>

				<BoatIcon
					x={own.x}
					y={own.y}
					heading={own.heading}
					scale={1.4}
					fill={PALETTE.navy}
				/>
				{ownKind === "sail" && (
					<path
						transform={`translate(${own.x} ${own.y}) rotate(${own.heading}) scale(1.4)`}
						d="M0 -8 Q9 2 0 10"
						fill={PALETTE.light}
						stroke={PALETTE.navy}
						strokeWidth="1.2"
					/>
				)}

				<SceneTag x={CENTER} y={CENTER - 42} text={t("otherVessel")} />
				<SceneTag
					x={own.x}
					y={own.y > TAG_FLIP_Y ? own.y - 24 : own.y + 32}
					text={t("you")}
				/>
			</svg>
		</Stage>
	);
}
