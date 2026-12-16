import { useId } from "react";
import { useTranslations } from "use-intl";
import AnchorMark from "@/components/custom/visuals/anchoring-scope/anchor-mark";
import ShoreBearings from "@/components/custom/visuals/anchoring-scope/shore-bearings";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import HazardRock from "@/components/custom/visuals/shared/sea/hazard-rock";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import Stage from "../shared/offshore/stage";

interface ISwingCircleProps {
	/** Boat length as a share of the anchor to stern distance. */
	boatShare: number;
	wind?: number;
	showCircle: boolean;
	showBearings: boolean;
}

const CX = 180;
const CY = 128;

const ICON_LENGTH = 22;

function polar(bearing: number, distance: number) {
	const rad = (bearing * Math.PI) / 180;

	return { x: CX + distance * Math.sin(rad), y: CY - distance * Math.cos(rad) };
}

/** Top view: the boat lies downwind of the anchor and swings in a circle whose radius runs from anchor to stern. */
export default function SwingCircle({
	boatShare,
	wind = 90,
	showCircle,
	showBearings,
}: ISwingCircleProps) {
	const t = useTranslations("visuals.anchoring-scope.swingCircle");
	const arrowId = useId();
	const length = 32;
	const reach = 40 * Math.sqrt((1 - boatShare) / boatShare / 9);
	const radius = length + reach;
	const scale = length / ICON_LENGTH;
	const centre = radius - 10 * scale;
	const boat = polar(wind, centre);
	const bow = polar(wind, reach);

	return (
		<Stage
			disabled={!showCircle}
			model={{
				id: "anchoring-scope",
				kind: "top",
				variant: showBearings ? "provjeri" : undefined,
			}}
			frame={{ value: wind, track: reach / length }}
			label={t("label")}
		>
			<svg
				viewBox="0 0 360 236"
				role="img"
				aria-label={t("label")}
				className="w-full"
			>
				<defs>
					<radialGradient id={`${arrowId}water`}>
						<stop stopColor="#0d5368" />
						<stop offset="1" stopColor="#0a9097" />
					</radialGradient>
					<RouteArrowMarker id={arrowId} color="#effffe" />
				</defs>

				<rect width="360" height="236" fill={`url(#${arrowId}water)`} />
				<rect width="360" height="20" fill={PALETTE.land} />
				<line
					x1="0"
					x2="360"
					y1="20"
					y2="20"
					stroke={PALETTE.landEdge}
					strokeWidth="2"
				/>

				{showCircle && (
					<circle
						cx={CX}
						cy={CY}
						r={radius}
						fill="white"
						fillOpacity="0.1"
						stroke="#ffda92"
						strokeWidth="1.5"
						strokeDasharray="5 4"
					/>
				)}

				<line
					x1={CX}
					y1={CY}
					x2={bow.x}
					y2={bow.y}
					stroke="#ffda92"
					strokeWidth="1.5"
				/>
				<BoatIcon x={boat.x} y={boat.y} heading={wind + 180} scale={scale} />
				<AnchorMark color="white" x={CX} y={CY + 7} scale={0.7} />

				<g transform={`translate(42 122) rotate(${wind - 90})`}>
					<line
						x1="-24"
						y1="0"
						x2="24"
						y2="0"
						stroke="#effffe"
						strokeWidth="2.5"
						markerEnd={`url(#${arrowId})`}
					/>
				</g>
				<text x="42" y="81" fontSize="12" textAnchor="middle" fill="#effffe">
					{t("wind")}
				</text>
				<HazardRock x={248} y={44} label="" />
				<text x={268} y={46} fontSize="12" fill="#effffe" textAnchor="start">
					{t("shallows")}
				</text>
				<BoatIcon x={110} y={210} heading={20} fill={PALETTE.mute} />

				{showCircle && (
					<text x="180" y="229" fontSize="12" textAnchor="middle" fill="white">
						{t("radius")}
					</text>
				)}
				{showBearings && <ShoreBearings from={boat} />}
			</svg>
		</Stage>
	);
}
