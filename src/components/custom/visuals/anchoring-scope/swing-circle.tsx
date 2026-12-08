import { useId } from "react";
import { useTranslations } from "use-intl";
import AnchorMark from "@/components/custom/visuals/anchoring-scope/anchor-mark";
import ShoreBearings from "@/components/custom/visuals/anchoring-scope/shore-bearings";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import HazardRock from "@/components/custom/visuals/shared/sea/hazard-rock";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface ISwingCircleProps {
	/** Boat length as a share of the anchor to stern distance. */
	boatShare: number;
	showCircle: boolean;
	showBearings: boolean;
}

const CX = 180;
const CY = 128;
const R = 80;
const ICON_LENGTH = 22;
const GHOST_BEARINGS = [0, 180, 270];

function polar(bearing: number, distance: number) {
	const rad = (bearing * Math.PI) / 180;

	return { x: CX + distance * Math.sin(rad), y: CY - distance * Math.cos(rad) };
}

/** Top view: the boat lies downwind of the anchor and swings in a circle whose radius runs from anchor to stern. */
export default function SwingCircle({
	boatShare,
	showCircle,
	showBearings,
}: ISwingCircleProps) {
	const t = useTranslations("visuals.anchoring-scope.swingCircle");
	const arrowId = useId();
	const length = Math.max(20, R * boatShare);
	const scale = length / ICON_LENGTH;
	const centre = R - 10 * scale;
	const boat = polar(90, centre);
	const bow = polar(90, R - length);

	return (
		<svg
			viewBox="0 0 360 236"
			role="img"
			aria-label={t("label")}
			className="w-full"
		>
			<defs>
				<RouteArrowMarker id={arrowId} color={PALETTE.ocean} />
			</defs>

			<rect width="360" height="236" fill={PALETTE.sea} />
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
					r={R}
					fill="white"
					fillOpacity="0.35"
					stroke={PALETTE.navy}
					strokeWidth="1.5"
					strokeDasharray="5 4"
				/>
			)}

			{showCircle &&
				GHOST_BEARINGS.map((bearing) => {
					const ghost = polar(bearing, centre);

					return (
						<BoatIcon
							key={bearing}
							x={ghost.x}
							y={ghost.y}
							heading={bearing + 180}
							scale={scale}
							fill={PALETTE.seaDeep}
						/>
					);
				})}

			<line
				x1={CX}
				y1={CY}
				x2={bow.x}
				y2={bow.y}
				stroke={PALETTE.navy}
				strokeWidth="1.5"
			/>
			<BoatIcon x={boat.x} y={boat.y} heading={270} scale={scale} />
			<AnchorMark x={CX} y={CY + 7} scale={0.7} />

			<line
				x1="14"
				x2="62"
				y1={CY}
				y2={CY}
				stroke={PALETTE.ocean}
				strokeWidth="2.5"
				markerEnd={`url(#${arrowId})`}
			/>
			<text x="14" y={CY - 8} fontSize="12" fill={PALETTE.ocean}>
				{t("wind")}
			</text>

			<HazardRock x={248} y={44} label="" />
			<text x={268} y={46} fontSize="12" fill={PALETTE.navy} textAnchor="start">
				{t("shallows")}
			</text>
			<BoatIcon x={110} y={210} heading={20} fill={PALETTE.mute} />

			{showCircle && (
				<g stroke={PALETTE.sun} strokeWidth="2" fill="none">
					<line x1={CX} x2={CX + R} y1={CY + 18} y2={CY + 18} />
					<line x1={CX} x2={CX} y1={CY + 12} y2={CY + 24} />
					<line x1={CX + R} x2={CX + R} y1={CY + 6} y2={CY + 24} />
					<text
						x={CX + R / 2}
						y={CY + 34}
						fontSize="12"
						fontWeight="700"
						fill={PALETTE.navy}
						stroke="white"
						strokeWidth="3"
						paintOrder="stroke"
						textAnchor="middle"
					>
						{t("radius")}
					</text>
				</g>
			)}

			{showBearings && <ShoreBearings from={boat} />}
		</svg>
	);
}
