import { useId } from "react";
import { useTranslations } from "use-intl";
import AnchorMark from "@/components/custom/visuals/anchoring-scope/anchor-mark";
import {
	anchorDistance,
	formatChainRange,
	formatMetres,
	sideScale,
	type Weather,
} from "@/components/custom/visuals/anchoring-scope/scope";
import StepArrow from "@/components/custom/visuals/anchoring-scope/step-arrow";
import {
	anchorDown,
	bowShare,
	type StepId,
} from "@/components/custom/visuals/anchoring-scope/steps";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import Viewport from "@/components/custom/visuals/shared/stage/viewport";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import { mooring } from "./mooring";

interface ISideViewProps {
	depth: number;
	weather: Weather;
	step?: StepId;
	showLengths: boolean;
}

const WIDTH = 360;
const WATER_Y = 60;
const ANCHOR_X = 56;
const BOAT_LENGTH = 44;
const ROOM = WIDTH - ANCHOR_X - BOAT_LENGTH - 8;
const HALO = { stroke: "white", strokeWidth: 3, paintOrder: "stroke" } as const;

/** Side view: boat, chain or rope, anchor on the seabed and the depth. */
export default function SideView({
	depth,
	weather,
	step,
	showLengths,
}: ISideViewProps) {
	const t = useTranslations("visuals.anchoring-scope");
	const arrowId = useId();
	const scale = sideScale(depth, ROOM);
	const bedY = WATER_Y + depth * scale;
	const height = bedY + 40;
	const reach = anchorDistance(depth, weather) * scale;
	const bowX = Math.min(ANCHOR_X + reach * bowShare(step), ROOM + ANCHOR_X);
	const down = anchorDown(step);
	const dx = bowX - ANCHOR_X;
	const chain = `M${bowX} ${WATER_Y + 3} Q${bowX - dx * 0.35} ${bedY} ${ANCHOR_X + dx * 0.3} ${bedY} L${ANCHOR_X} ${bedY}`;

	function movement() {
		return step === "prilaz"
			? t("sideView.slowly")
			: step === "krmom"
				? t("sideView.astern")
				: "";
	}
	return (
		<Viewport
			label={t("sideView.label", { depth: formatMetres(depth) })}
			disabled={!showLengths}
			draw={(s) =>
				mooring(
					s,
					dx * 1.72,
					depth * scale * 2,
					down,
					movement(),
					weather === "wind"
						? t("sideView.strongWind")
						: t("sideView.windOrCurrent"),
					formatMetres(depth),
					bowShare(step) >= 1
						? weather === "wind"
							? t("sideView.chainMore")
							: t("sideView.chain", {
									range: t("chainRange", formatChainRange(depth)),
								})
						: "",
				)
			}
		>
			<svg
				viewBox={`0 0 ${WIDTH} ${height}`}
				role="img"
				aria-label={t("sideView.label", { depth: formatMetres(depth) })}
				className="w-full"
			>
				<defs>
					<RouteArrowMarker id={arrowId} color={PALETTE.ocean} />
				</defs>

				<rect width={WIDTH} height={height} fill={PALETTE.foam} />
				<rect
					y={WATER_Y}
					width={WIDTH}
					height={bedY - WATER_Y}
					fill={PALETTE.sea}
				/>
				<rect y={bedY} width={WIDTH} height={40} fill={PALETTE.land} />
				<line
					x1={0}
					x2={WIDTH}
					y1={bedY}
					y2={bedY}
					stroke={PALETTE.landEdge}
					strokeWidth="2"
				/>

				<line
					x1={12}
					x2={70}
					y1={18}
					y2={18}
					stroke={PALETTE.ocean}
					strokeWidth="2.5"
					markerEnd={`url(#${arrowId})`}
				/>
				<text x={12} y={11} fontSize="12" fill={PALETTE.ocean}>
					{weather === "wind"
						? t("sideView.strongWind")
						: t("sideView.windOrCurrent")}
				</text>

				<line
					x1={22}
					x2={22}
					y1={WATER_Y}
					y2={bedY}
					stroke={PALETTE.navy}
					strokeWidth="1.5"
					strokeDasharray="3 3"
				/>
				<text
					x={8}
					y={bedY + 16}
					fontSize="12"
					fontWeight="700"
					fill={PALETTE.navy}
				>
					{t("sideView.depth", { depth: formatMetres(depth) })}
				</text>

				{!down && (
					<line
						x1={ANCHOR_X}
						x2={ANCHOR_X}
						y1={WATER_Y}
						y2={bedY}
						stroke={PALETTE.sun}
						strokeWidth="2"
						strokeDasharray="4 3"
					/>
				)}

				{down && (
					<path
						d={chain}
						fill="none"
						stroke={PALETTE.navy}
						strokeWidth="2"
						strokeLinecap="round"
					/>
				)}
				{down && <AnchorMark x={ANCHOR_X} y={bedY} />}

				<g transform={`translate(${bowX} ${WATER_Y})`}>
					<path
						d={`M0 -7 H${BOAT_LENGTH} V3 H8 Q2 2 0 -7 z`}
						fill={PALETTE.navy}
					/>
					<rect
						x={16}
						y={-15}
						width={16}
						height={8}
						rx={2}
						fill={PALETTE.ocean}
					/>
				</g>

				{step === "prilaz" && (
					<StepArrow
						from={bowX + 20}
						to={bowX - 10}
						label={t("sideView.slowly")}
						y={WATER_Y - 22}
					/>
				)}
				{step === "krmom" && (
					<StepArrow
						from={bowX + 24}
						to={Math.min(bowX + 54, WIDTH - 6)}
						label={t("sideView.astern")}
						y={WATER_Y - 22}
					/>
				)}

				{showLengths && (
					<text
						x={WIDTH - 8}
						y={bedY + 16}
						fontSize="12"
						fill={PALETTE.navy}
						textAnchor="end"
						style={HALO}
					>
						<tspan fontWeight="700">
							{weather === "wind"
								? t("sideView.chainMore")
								: t("sideView.chain", {
										range: t("chainRange", formatChainRange(depth)),
									})}
						</tspan>
						<tspan x={WIDTH - 8} dy={14}>
							{weather === "wind"
								? t("sideView.ratioMore")
								: t("sideView.ratio")}
						</tspan>
					</text>
				)}
			</svg>
		</Viewport>
	);
}
