import { useAnimationFrame, useInView } from "motion/react";
import { useId, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import {
	classifySituation,
	type IVesselState,
} from "@/components/custom/visuals/collision-situations/collision-rules";
import type { IScenario } from "@/components/custom/visuals/collision-situations/collision-scenarios";
import VesselMarker from "@/components/custom/visuals/collision-situations/vessel-marker";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import PlayRow from "@/components/custom/visuals/shared/play-row";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import EncounterTimeline from "../shared/sea/encounter-timeline";
import SurveyWater from "../shared/sea/survey-water";

interface ICollisionSceneProps {
	scenario: IScenario;
	/** Question media: both vessels hold course and nothing marks who gives way. */
	hideAnswer?: boolean;
}

const LOOP_SECONDS = 5;
const TURN_AT = 0.25;
const TURN_DEGREES = 40;

/** Position after `t` (0 to 1) of the loop; a give-way vessel turns to starboard early, a stand-on vessel holds course. */
function positionAt(
	vessel: IVesselState,
	speed: number,
	t: number,
	turns: boolean,
): IVesselState {
	const step = (
		from: IVesselState,
		heading: number,
		duration: number,
	): IVesselState => {
		const radians = (heading * Math.PI) / 180;

		return {
			...from,
			heading,
			x: from.x + Math.sin(radians) * speed * duration,
			y: from.y - Math.cos(radians) * speed * duration,
		};
	};

	if (!turns || t <= TURN_AT) {
		return step(vessel, vessel.heading, t);
	}

	return step(
		step(vessel, vessel.heading, TURN_AT),
		vessel.heading + TURN_DEGREES,
		t - TURN_AT,
	);
}

function trackPoints(vessel: IVesselState, speed: number, turns: boolean) {
	return [0, TURN_AT, 1].map((t) => positionAt(vessel, speed, t, turns));
}
function trackPath(points: IVesselState[]): string {
	return points
		.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`)
		.join(" ");
}

export default function CollisionScene({
	scenario,
	hideAnswer = false,
}: ICollisionSceneProps) {
	const t = useTranslations("visuals.collision-situations");
	const arrowId = useId();
	const [playing, setPlaying] = useAutoplay();
	const [progress, setProgress] = useState(0);
	const verdict = classifySituation(
		scenario.own,
		scenario.other,
		scenario.windFrom,
	);
	const ownTurns = !hideAnswer && verdict.giveWay !== "b";
	const otherTurns = !hideAnswer && verdict.giveWay !== "a";
	const [ownSpeed, otherSpeed] = scenario.speeds;

	const ownPath = trackPoints(scenario.own, ownSpeed, ownTurns);
	const otherPath = trackPoints(scenario.other, otherSpeed, otherTurns);
	const rootRef = useRef<HTMLDivElement>(null);
	const onScreen = useInView(rootRef);

	useAnimationFrame((_, delta) => {
		if (!playing || !onScreen) return;
		setProgress((previous) => (previous + delta / 1000 / LOOP_SECONDS) % 1);
	});

	return (
		<div ref={rootRef} className="space-y-2">
			<Stage
				disabled={hideAnswer}
				model={{
					id: "collision-situations",
					kind: scenario.own.kind,
					variant: scenario.other.kind,
					wind: scenario.windFrom,
					tracks: [
						{ points: ownPath, giveWay: ownTurns },
						{ points: otherPath, giveWay: otherTurns },
					],
				}}
				frame={{
					boats: [
						positionAt(scenario.own, ownSpeed, progress, ownTurns),
						positionAt(scenario.other, otherSpeed, progress, otherTurns),
					],
				}}
				moving={playing}
			>
				<svg
					viewBox="0 0 300 300"
					className="block w-full"
					role="img"
					aria-label={
						hideAnswer
							? t("scene.hiddenLabel")
							: t("scene.label", {
									title: t(`titles.${scenario.id}`),
									explanation: t(`explanations.${scenario.explanationId}`),
								})
					}
				>
					<defs>
						<RouteArrowMarker id={arrowId} />
					</defs>
					<SurveyWater />

					{scenario.windFrom !== undefined && (
						<g transform={`rotate(${scenario.windFrom} 270 32)`}>
							<line
								x1="270"
								y1="12"
								x2="270"
								y2="48"
								stroke={PALETTE.navy}
								strokeWidth="3"
							/>
							<path d="M262 40 L270 54 L278 40 z" fill={PALETTE.navy} />
						</g>
					)}
					{scenario.windFrom !== undefined && (
						<text
							x="270"
							y="70"
							textAnchor="middle"
							fontSize="10"
							fill={PALETTE.navy}
						>
							{t("scene.wind")}
						</text>
					)}

					<path
						d={trackPath(ownPath)}
						fill="none"
						stroke={PALETTE.navy}
						strokeOpacity="0.4"
						strokeWidth="2"
						strokeDasharray="3 5"
						markerEnd={`url(#${arrowId})`}
					/>
					<path
						d={trackPath(otherPath)}
						fill="none"
						stroke={PALETTE.ocean}
						strokeOpacity="0.4"
						strokeWidth="2"
						strokeDasharray="3 5"
						markerEnd={`url(#${arrowId})`}
					/>

					<VesselMarker
						vessel={positionAt(
							scenario.other,
							otherSpeed,
							progress,
							otherTurns,
						)}
						role={hideAnswer ? null : otherTurns ? "give-way" : "stand-on"}
						own={false}
					/>
					<VesselMarker
						vessel={positionAt(scenario.own, ownSpeed, progress, ownTurns)}
						role={hideAnswer ? null : ownTurns ? "give-way" : "stand-on"}
						own
					/>
				</svg>
			</Stage>

			<div className="flex flex-wrap justify-between gap-2 rounded-lg bg-[#0b3446] p-2 text-sm text-white">
				<span>
					<span aria-hidden className="text-[#54ffff]">
						▲{" "}
					</span>
					{t("scene.you")}{" "}
					{!hideAnswer && t(ownTurns ? "roles.giveWay" : "roles.standOn")}
				</span>
				<span>
					<span aria-hidden className="text-[#fff7df]">
						▲{" "}
					</span>
					{t("scene.otherVessel")}{" "}
					{!hideAnswer && t(otherTurns ? "roles.giveWay" : "roles.standOn")}
				</span>
			</div>
			<PlayRow playing={playing} onToggle={() => setPlaying(!playing)}>
				<p className="text-[0.8rem] text-ink/70">
					{t("scene.legend")}
					{!hideAnswer &&
						t("scene.legendRoles", {
							rule: t("rule", { number: verdict.rule }),
						})}
				</p>
			</PlayRow>
			{!hideAnswer && (
				<EncounterTimeline
					progress={progress}
					onSeek={(v) => {
						setPlaying(false);
						setProgress(v);
					}}
				/>
			)}
		</div>
	);
}
