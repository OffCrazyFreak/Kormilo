import { useTranslations } from "use-intl";
import {
	areaOnChartCm,
	type ScaleId,
	SHEET_CM,
} from "@/components/custom/visuals/chart-scale/scales";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import ChartPaper from "../shared/offshore/chart-paper";

interface IScaleSheetProps {
	scale: ScaleId;
	showLabels: boolean;
	label: string;
}

const CM_PX = 30;
const SHEET_PX = SHEET_CM * CM_PX;
const LEFT = 20;
const TOP = 16;
const WIDTH = SHEET_PX + 2 * LEFT;
const HEIGHT = TOP + SHEET_PX + 52;
const CALLOUT_BELOW_PX = 40;
// The locator ring only marks a square that would be too small to see; it is not to scale.
const LOCATOR_BELOW_PX = 8;
const HALO = {
	paintOrder: "stroke",
	stroke: "white",
	strokeWidth: 3,
	strokeLinejoin: "round",
} as const;

/** A 10 x 10 cm piece of chart with a centimetre grid and the same real square, drawn to scale. */
export default function ScaleSheet({
	scale,
	showLabels,
	label,
}: IScaleSheetProps) {
	const t = useTranslations("visuals.chart-scale.sheet");
	const side = areaOnChartCm(scale) * CM_PX;
	const centre = LEFT + SHEET_PX / 2;
	const middle = TOP + SHEET_PX / 2;
	const gridLines = Array.from({ length: SHEET_CM + 1 }, (_, index) => index);
	const rulerY = TOP + SHEET_PX + 28;

	return (
		<svg
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			className="block w-full rounded-2xl"
			role="img"
			aria-label={label}
		>
			<rect width={WIDTH} height={HEIGHT} fill={PALETTE.foam} />
			<rect
				x={LEFT}
				y={TOP}
				width={SHEET_PX}
				height={SHEET_PX}
				fill={PALETTE.sea}
			/>
			<g transform={`translate(${LEFT} ${TOP})`}>
				<ChartPaper width={SHEET_PX} height={SHEET_PX} />
			</g>

			{gridLines.map((n) => (
				<g key={n} stroke="#273d4d" strokeWidth="1.25">
					<path
						d={`M${LEFT + n * CM_PX} ${TOP}v-6 M${LEFT} ${TOP + n * CM_PX}h-6`}
					/>
					{n < SHEET_CM &&
						[1, 2, 3, 4].map((tick) => (
							<path
								key={tick}
								d={`M${LEFT + (n + tick / 5) * CM_PX} ${TOP}v-3 M${LEFT} ${TOP + (n + tick / 5) * CM_PX}h-3`}
							/>
						))}
				</g>
			))}
			{gridLines.map((index) => (
				<g key={index} stroke={PALETTE.seaDeep} strokeWidth="1" opacity="0.8">
					<line
						x1={LEFT + index * CM_PX}
						x2={LEFT + index * CM_PX}
						y1={TOP}
						y2={TOP + SHEET_PX}
					/>
					<line
						x1={LEFT}
						x2={LEFT + SHEET_PX}
						y1={TOP + index * CM_PX}
						y2={TOP + index * CM_PX}
					/>
				</g>
			))}

			<rect
				x={LEFT}
				y={TOP}
				width={SHEET_PX}
				height={SHEET_PX}
				fill="none"
				stroke={PALETTE.navy}
				strokeWidth="2"
			/>

			<rect
				x={centre - side / 2}
				y={middle - side / 2}
				width={side}
				height={side}
				fill={SIGNAL.red}
				fillOpacity="0.6"
				stroke={side > 8 ? PALETTE.navy : "none"}
				strokeWidth="1.5"
				className="transition-all duration-500 motion-reduce:transition-none"
				style={{
					x: centre - side / 2,
					y: middle - side / 2,
					width: side,
					height: side,
				}}
			/>

			{side < LOCATOR_BELOW_PX ? (
				<circle
					cx={centre}
					cy={middle}
					r="8"
					fill="none"
					stroke={SIGNAL.red}
					strokeWidth="1.5"
				/>
			) : null}

			{showLabels && side < CALLOUT_BELOW_PX ? (
				<g>
					<line
						x1={centre + 6}
						y1={middle + 6}
						x2={centre + 34}
						y2={middle + 34}
						stroke={PALETTE.navy}
						strokeWidth="1.5"
					/>
					<text
						x={centre + 38}
						y={middle + 44}
						fontSize="12"
						fontWeight="600"
						fill={PALETTE.navy}
						{...HALO}
					>
						{t("sameArea")}
					</text>
				</g>
			) : null}

			<line
				x1={LEFT}
				x2={LEFT + CM_PX}
				y1={rulerY}
				y2={rulerY}
				stroke={PALETTE.navy}
				strokeWidth="2.5"
			/>
			<line
				x1={LEFT}
				x2={LEFT}
				y1={rulerY - 5}
				y2={rulerY + 5}
				stroke={PALETTE.navy}
				strokeWidth="2.5"
			/>
			<line
				x1={LEFT + CM_PX}
				x2={LEFT + CM_PX}
				y1={rulerY - 5}
				y2={rulerY + 5}
				stroke={PALETTE.navy}
				strokeWidth="2.5"
			/>

			{showLabels ? (
				<text
					x={LEFT + CM_PX + 10}
					y={rulerY + 4}
					fontSize="12"
					fill={PALETTE.navy}
				>
					{t("ruler")}
				</text>
			) : null}
		</svg>
	);
}
