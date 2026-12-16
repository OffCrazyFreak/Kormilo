import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	type IHarbourScenario,
	poseAt,
	ROLES_SHOWN_AT,
	trackPath,
} from "@/components/custom/visuals/harbour-entry/harbour-scenarios";
import HarbourVessel from "@/components/custom/visuals/harbour-entry/harbour-vessel";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import SurveyWater from "../shared/sea/survey-water";

interface IHarbourSceneProps {
	scenario: IHarbourScenario;
	/** Share of the animation, 0 to 1. */
	t: number;
	/** Question media: boats and zone only, with no names, tracks or give-way marks. */
	hideAnswer?: boolean;
}

const ENTRANCE = { x: 150, y: 120 };
const RADIUS = 120;

/** Top-down harbour mouth: the 1 NM half circle in front of the entrance and the two vessels. */
export default function HarbourScene({
	scenario,
	t,
	hideAnswer = false,
}: IHarbourSceneProps) {
	const translate = useTranslations("visuals.harbour-entry");
	const arrowId = useId();
	const rolesShown = !hideAnswer && t >= ROLES_SHOWN_AT;

	return (
		<Stage
			disabled={hideAnswer}
			caption={translate("scene.radius")}
			model={{
				id: "harbour-entry",
				tracks: scenario.vessels.map((v) => ({
					points: v.keys.map(({ x, y }) => ({ x, y })),
					giveWay: v.givesWay,
				})),
				kind: scenario.vessels[0].large ? "large" : "open",
				variant: scenario.vessels[1].large ? "large" : "open",
			}}
			frame={{
				value: Number(rolesShown),
				boats: scenario.vessels.map((v) => poseAt(v.keys, t)),
			}}
		>
			<svg
				viewBox="0 0 300 350"
				className="mx-auto block w-full max-w-md"
				role="img"
				aria-label={
					hideAnswer
						? translate("scene.hiddenLabel")
						: translate("scene.label", {
								title: translate(`scenarios.${scenario.id}.title`),
								explanation: translate(`scenarios.${scenario.id}.explanation`),
							})
				}
			>
				<defs>
					<RouteArrowMarker id={arrowId} />
				</defs>
				<SurveyWater height={350} />

				<path
					d={`M${ENTRANCE.x - RADIUS} ${ENTRANCE.y} A${RADIUS} ${RADIUS} 0 0 0 ${ENTRANCE.x + RADIUS} ${ENTRANCE.y} z`}
					fill="white"
					fillOpacity="0.4"
					stroke={PALETTE.navy}
					strokeWidth="1.5"
					strokeDasharray="5 4"
				/>
				<path
					d="M0 0 H300 V120 H0 z"
					fill={PALETTE.land}
					stroke={PALETTE.landEdge}
				/>
				<rect
					x="60"
					y="30"
					width="180"
					height="66"
					rx="14"
					fill={PALETTE.sea}
					stroke={PALETTE.landEdge}
				/>
				<rect x="132" y="90" width="36" height="31" fill={PALETTE.sea} />
				<path
					d="M132 90 V120 M168 90 V120"
					stroke={PALETTE.landEdge}
					strokeWidth="2"
				/>

				{[-1, 1].map((side) => (
					<g key={side} transform={`translate(${150 + side * 22} 119)`}>
						<circle r="5" fill="#21303c" />
						<circle r="3" fill={side < 0 ? "#fd5446" : "#30ee9f"} />
					</g>
				))}
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<path key={i} d={`M${70 + i * 28} 90v-18h4v18`} fill="#9f7243" />
				))}
				<g fontSize="10" fill={PALETTE.navy}>
					{!hideAnswer && (
						<text x="150" y="16" textAnchor="middle" fontWeight="700">
							{translate("scene.source")}
						</text>
					)}
					<text x="68" y="44">
						{translate("scene.harbour")}
					</text>
					<text x="126" y="104" textAnchor="end">
						{translate("scene.entrance")}
					</text>
					<line
						x1={ENTRANCE.x}
						y1={ENTRANCE.y}
						x2="266"
						y2="151"
						stroke={PALETTE.navy}
						strokeWidth="1.2"
					/>
					<rect x="193" y="136" width="30" height="14" rx="4" fill="white" />
					<text x="208" y="147" textAnchor="middle" fontWeight="700">
						{translate("scene.radius")}
					</text>
				</g>

				{!hideAnswer &&
					scenario.vessels.map((vessel) => (
						<path
							key={vessel.id}
							d={trackPath(vessel.keys)}
							fill="none"
							stroke={vessel.large ? PALETTE.ocean : PALETTE.navy}
							strokeOpacity="0.4"
							strokeWidth="2"
							strokeDasharray="3 5"
							markerEnd={`url(#${arrowId})`}
						/>
					))}

				{(["hull", "tag"] as const).map((layer) =>
					scenario.vessels.map((vessel) => {
						const pose = poseAt(vessel.keys, t);

						return (
							<HarbourVessel
								key={`${layer}-${vessel.id}`}
								x={pose.x}
								y={pose.y}
								heading={pose.heading}
								large={vessel.large}
								outbound={vessel === scenario.vessels[0]}
								name={translate(`vessels.${vessel.id}`)}
								role={
									rolesShown
										? vessel.givesWay
											? "give-way"
											: "stand-on"
										: null
								}
								named={!hideAnswer}
								layer={layer}
							/>
						);
					}),
				)}
			</svg>
		</Stage>
	);
}
