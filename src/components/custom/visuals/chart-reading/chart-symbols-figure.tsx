import { useTranslations } from "use-intl";
import type { SymbolPart } from "@/components/custom/visuals/chart-reading/chart-parts";
import Anchor from "./anchor";
import ChartWindow from "./chart-window";

interface IChartSymbolsFigureProps {
	active?: SymbolPart;
	onPick: (part: SymbolPart) => void;
}
const ink = "#182d37";
const magenta = "#ae1266";
const points: Record<SymbolPart, readonly [number, number]> = {
	board: [316, 130],
	cable: [411, 245],
	pipeline: [235, 342],
	anchorage: [249, 95],
	dangerous: [537, 217],
	prohibited: [345, 300],
};
export default function ChartSymbolsFigure({
	active,
	onPick,
}: IChartSymbolsFigureProps) {
	const t = useTranslations("visuals.chart-reading");
	const focus = points[active ?? "cable"];
	return (
		<ChartWindow symbols focus={focus}>
			<g stroke={magenta} strokeWidth="3" fill="none" strokeDasharray="9 5">
				<path d="M470 202L522 166 613 194 564 251 492 260Z" />
				<path d="M254 253L345 219 476 320 365 359 288 337Z" />
			</g>
			<g
				className="cursor-pointer"
				onPointerUp={() => onPick("cable")}
				transform="translate(337 158) rotate(49)"
			>
				<path d="M0 0H273" stroke="transparent" strokeWidth="34" />
				<path
					d={`M0 0${"q6 -10 12 0t12 0".repeat(11)}q6 -10 12 0`}
					fill="none"
					stroke={magenta}
					strokeWidth="3"
				/>
			</g>
			<g className="cursor-pointer" onPointerUp={() => onPick("pipeline")}>
				<path d="M177 265L280 402" stroke="transparent" strokeWidth="32" />
				<path
					d="M177 265L280 402"
					stroke={magenta}
					strokeWidth="3"
					strokeDasharray="13 6"
				/>
				<text
					transform="translate(236 346) rotate(53)"
					fontSize="19"
					textAnchor="middle"
					fill={magenta}
					stroke="#fffdf0"
					strokeWidth="6"
					paintOrder="stroke"
				>
					{t("pipelineLabel")}
				</text>
			</g>
			<path d="M316 130L337 158" stroke={ink} strokeWidth="2" />
			<rect
				x="295"
				y="109"
				width="42"
				height="42"
				fill="white"
				stroke={ink}
				strokeWidth="2"
			/>
			<Anchor x={316} y={130} color={ink} inverted size={1.6} />
			<Anchor x={249} y={95} color={ink} size={2} />
			<Anchor x={345} y={300} color={magenta} crossed size={2} />
			<Anchor x={519} y={217} color={magenta} size={1.8} />
			<path
				d="M551 235C527 224 549 211 545 204Q550 209 552 216Q559 209 554 193C574 216 568 231 551 235Z"
				fill={magenta}
			/>
			{(Object.keys(points) as SymbolPart[]).map((id) => (
				<circle
					key={id}
					cx={points[id][0]}
					cy={points[id][1]}
					r={id === "dangerous" ? 40 : 32}
					className="cursor-pointer"
					onPointerUp={() => onPick(id)}
					fill={active === id ? "#fb793416" : "transparent"}
					stroke={active === id ? "#cb411c" : "none"}
					strokeWidth="3"
				/>
			))}
		</ChartWindow>
	);
}
