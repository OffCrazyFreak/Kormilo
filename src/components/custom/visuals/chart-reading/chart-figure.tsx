import { useState } from "react";
import { useTranslations } from "use-intl";
import { type ChartPart, type Seabed, SOUNDINGS } from "./chart-parts";
import ChartWindow from "./chart-window";

interface IChartFigureProps {
	active?: ChartPart;
	showSeabed: boolean;
	activeSeabed?: Seabed;
	onPickPart: (part: ChartPart) => void;
	onPickSeabed: (seabed: Seabed) => void;
}
const marks: Record<ChartPart, readonly [number, number]> = {
	land: [65, 129],
	shallow: [242, 95],
	deep: [519, 233],
	height: [111, 90],
	reef: [510, 99],
	sounding: [399, 253],
};
export default function ChartFigure({
	active,
	showSeabed,
	activeSeabed,
	onPickPart,
	onPickSeabed,
}: IChartFigureProps) {
	const t = useTranslations("visuals.chart-reading");
	const [clicked, setClicked] = useState<Seabed>("sand");
	const point = SOUNDINGS.find(
		(item) =>
			item.bottom ===
			(showSeabed ? activeSeabed : active === "sounding" ? clicked : undefined),
	);
	function pickDepth(bottom: Seabed) {
		setClicked(bottom);
		if (active !== "sounding" || clicked === bottom) onPickPart("sounding");
	}
	const focus = point
		? ([point.x, point.y] as const)
		: marks[active ?? "sounding"];
	return (
		<>
			<ChartWindow focus={focus} onRegion={showSeabed ? undefined : onPickPart}>
				{((showSeabed && point) || (!showSeabed && active)) && (
					<ellipse
						cx={focus[0]}
						cy={focus[1]}
						rx={point?.bottom === "coral" ? 35 : 26}
						ry={active === "shallow" ? 13 : 19}
						fill="#fb793416"
						stroke="#cb411c"
						strokeWidth="3"
						pointerEvents="none"
					/>
				)}
				<g
					onPointerUp={() => onPickPart("height")}
					className={showSeabed ? "pointer-events-none" : "cursor-pointer"}
				>
					<circle cx="111" cy="90" r="25" fill="transparent" />
					<text x="111" y="96" textAnchor="middle" fontWeight="bold">
						42
					</text>
				</g>
				<g
					transform="translate(510 99)"
					onPointerUp={() => onPickPart("reef")}
					className={showSeabed ? "pointer-events-none" : "cursor-pointer"}
				>
					<circle r="26" fill="transparent" />
					<circle
						r="12"
						stroke="#102838"
						strokeWidth="2"
						fill="none"
						strokeDasharray="2 3"
					/>
					<path d="M-6 -6L6 6M-6 6L6 -6" stroke="black" strokeWidth="2" />
				</g>
				{SOUNDINGS.map(({ x, y, depth, bottom }) => (
					<g
						key={bottom}
						transform={`translate(${x} ${y})`}
						className="cursor-pointer"
						onPointerUp={() =>
							showSeabed ? onPickSeabed(bottom) : pickDepth(bottom)
						}
					>
						<circle r="27" fill="transparent" />
						<text textAnchor="middle" fontSize="17" fontWeight="bold" y="6">
							{depth} {t(`seabed.${bottom}.letter`)}
						</text>
					</g>
				))}
			</ChartWindow>
			{!showSeabed && active === "sounding" && (
				<div className="flex flex-wrap gap-1">
					{SOUNDINGS.map(({ depth, bottom }) => (
						<button
							type="button"
							className="min-h-11 rounded-lg border border-ink/20 px-3 text-sm aria-pressed:bg-emphasis aria-pressed:text-[#102638]"
							aria-pressed={bottom === clicked}
							key={bottom}
							onClick={() => setClicked(bottom)}
						>
							{depth} {t(`seabed.${bottom}.letter`)}
						</button>
					))}
				</div>
			)}
		</>
	);
}
