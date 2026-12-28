import { useId } from "react";
import { useTranslations } from "use-intl";
import AnchorMark from "@/components/custom/visuals/anchoring-scope/anchor-mark";
import {
	anchorDistance,
	DEPTH_RANGE,
	formatMetres,
	MAX_SCOPE,
	seabedToBow,
	type Weather,
} from "@/components/custom/visuals/anchoring-scope/scope";
import StepArrow from "@/components/custom/visuals/anchoring-scope/step-arrow";
import {
	anchorDown,
	bowShare,
	type StepId,
} from "@/components/custom/visuals/anchoring-scope/steps";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface ISideViewProps {
	depth: number;
	length: number;
	weather: Weather;
	step?: StepId;
	showLengths: boolean;
}

const WIDTH = 360;
const WATER_Y = 84;
const BOW_Y = WATER_Y - 10;
const ANCHOR_X = 56;
const BOAT_LENGTH = 68;
const ROOM = WIDTH - ANCHOR_X - BOAT_LENGTH - 8;

/** Side view: boat, chain or rope, anchor on the seabed and the depth. */
export default function SideView({
	depth,
	length,
	weather,
	step,
	showLengths,
}: ISideViewProps) {
	const t = useTranslations("visuals.anchoring-scope");
	const arrowId = useId();
	const scale =
		ROOM /
		(MAX_SCOPE * Math.sqrt(seabedToBow(depth) * seabedToBow(DEPTH_RANGE.max)));
	const bedY = WATER_Y + 41 + depth * 3;
	const height = bedY + 40;
	const reach = anchorDistance(depth, length) * scale;
	const bowX = Math.min(ANCHOR_X + reach * bowShare(step), ROOM + ANCHOR_X);
	const down = anchorDown(step);
	const dx = bowX - ANCHOR_X;
	const chain = `M${bowX} ${BOW_Y} Q${bowX - dx * 0.35} ${bedY} ${ANCHOR_X + dx * 0.3} ${bedY} L${ANCHOR_X} ${bedY}`;

	return (
		<Stage
			disabled={!showLengths}
			frame={{ value: (bedY - WATER_Y) / 26, track: dx / 32 }}
			label={t("sideView.label", { depth: formatMetres(depth) })}
			model={{
				id: "anchoring-scope",
				variant: step,
				kind: down ? "down" : "up",
			}}
		>
			<svg
				viewBox={`0 0 ${WIDTH} ${height}`}
				role="img"
				aria-label={t("sideView.label", { depth: formatMetres(depth) })}
				className="w-full"
			>
				<defs>
					<linearGradient id={`${arrowId}deep`} x2="0" y2="1">
						<stop stopColor="#239aa4" />
						<stop offset="1" stopColor="#133644" />
					</linearGradient>
					<linearGradient id={`${arrowId}sky`} x2="0" y2="1">
						<stop stopColor="#89d5ed" />
						<stop offset="1" stopColor="#ffdc9d" />
					</linearGradient>
					<RouteArrowMarker id={arrowId} color={PALETTE.ocean} />
				</defs>

				<rect width={WIDTH} height={height} fill={`url(#${arrowId}sky)`} />
				<rect
					y={WATER_Y}
					width={WIDTH}
					height={bedY - WATER_Y}
					fill={`url(#${arrowId}deep)`}
				/>
				<rect y={bedY} width={WIDTH} height={40} fill={PALETTE.land} />
				<path
					d="M0 84V60L30 49L72 67L91 64L149 84M260 84L315 60L341 65L360 53V84Z"
					fill="#627c76"
				/>
				<path d="M0 84H360" stroke="#f4fff5" strokeWidth="2" />
				{[90, 117, 166, 224, 276, 311].map((x) => (
					<g key={x} transform={`translate(${x} ${bedY})`}>
						<path
							d="M0 2Q-4 -5 -8 -9M0 0L2 -12M0 2L8 -10"
							stroke="#48a384"
							strokeWidth="2"
						/>
						<ellipse rx={(x % 9) + 3} ry="3" fill="#837460" />
					</g>
				))}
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
					stroke="white"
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
						y1={BOW_Y}
						y2={bedY}
						stroke={PALETTE.sun}
						strokeWidth="2"
						strokeDasharray="4 3"
					/>
				)}

				{down && (
					<>
						<path
							d={chain}
							stroke="#ffc056"
							strokeWidth="4"
							fill="none"
							strokeDasharray="4 1"
						/>
						<path
							d={chain}
							fill="none"
							stroke="#a2511c"
							strokeWidth="1"
							strokeLinecap="round"
						/>{" "}
					</>
				)}
				{down && <AnchorMark color="#fff4dd" x={ANCHOR_X} y={bedY} />}

				<g transform={`translate(${bowX} ${WATER_Y})`}>
					<path d="M0 -10L66 -7V4H11Z" fill="#143044" />
					<path d="M0 -10L66 -7V-2H8Z" fill="#fff5db" />
					<path d="M13 -9L27 -23H45L52 -8Z" fill="#f3e7d2" />
					<path
						d="M21 -14L28 -21H35V-14ZM37 -21H44L47 -14H37Z"
						fill="#163445"
					/>
					<path
						d="M25 -24H53M40 -24V-34M52 -9V-17H65V-7M3 -10V-16L20 -14"
						fill="none"
						stroke="#233f54"
						strokeWidth="1.3"
					/>
					<path d="M0 -10L67 -7" stroke="#b6551c" strokeWidth="1.6" />
				</g>

				{step === "prilaz" && (
					<StepArrow
						from={bowX + 20}
						to={bowX - 10}
						label={t("sideView.slowly")}
						y={WATER_Y - 39}
					/>
				)}
				{step === "krmom" && (
					<StepArrow
						from={bowX + 24}
						to={Math.min(bowX + 54, WIDTH - 6)}
						label={t("sideView.astern")}
						y={WATER_Y - 39}
					/>
				)}
			</svg>
		</Stage>
	);
}
