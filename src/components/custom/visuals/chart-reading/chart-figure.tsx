import { useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import {
	type ChartPart,
	DEPTH_MARKS,
	type Seabed,
	SOUNDINGS,
} from "./chart-parts";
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
	const format = useFormatter();
	const [clicked, setClicked] = useState<Seabed | number>("sand");
	const { focus, highlight, radius } = selection(
		active,
		showSeabed,
		activeSeabed,
		clicked,
	);
	const region = selectedRegion(active);
	function pickDepth(bottom: Seabed | number) {
		setClicked(bottom);
		if (active !== "sounding" || clicked === bottom) onPickPart("sounding");
	}
	return (
		<>
			<ChartWindow
				region={region}
				focus={focus}
				onRegion={showSeabed ? undefined : onPickPart}
			>
				{DEPTH_MARKS.map(({ x, y, depth, decimal }, i) => (
					<text
						key={`${x}-${y}`}
						x={x - 6}
						y={y + 4}
						fontStyle="italic"
						fontSize="14"
						className={showSeabed ? "pointer-events-none" : "cursor-pointer"}
						onPointerUp={() => pickDepth(i)}
					>
						{depth}
						{decimal > 0 && (
							<tspan dy="3" fontSize="10">
								{decimal}
							</tspan>
						)}
					</text>
				))}
				{highlight && !region && (
					<ellipse
						cx={focus[0]}
						cy={focus[1]}
						rx={radius}
						ry="19"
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
					<select
						aria-label={t("parts.sounding.label")}
						className="sr-only focus:not-sr-only focus:bg-paper"
						value={typeof clicked === "number" ? clicked : ""}
						onChange={(event) => setClicked(Number(event.target.value))}
					>
						<option disabled value="">
							{t("parts.sounding.label")}
						</option>
						{DEPTH_MARKS.map(({ x, y, depth, decimal }, i) => (
							<option key={`${x}-${y}`} value={i}>
								{format.number(depth + decimal / 10)} m
							</option>
						))}
					</select>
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

function selection(
	active: ChartPart | undefined,
	showSeabed: boolean,
	seabed: Seabed | undefined,
	clicked: Seabed | number,
) {
	const depth = showSeabed ? seabed : clicked;
	const named = SOUNDINGS.find((item) => item.bottom === depth);
	const point = typeof depth === "number" ? DEPTH_MARKS[depth] : named;
	const focus =
		active === "sounding" && point
			? ([point.x, point.y] as const)
			: marks[active ?? "sounding"];
	return {
		focus,
		highlight: showSeabed ? !!seabed : !!active,
		radius:
			active === "sounding"
				? typeof depth === "number"
					? 15
					: depth === "coral"
						? 35
						: 26
				: 26,
	};
}

function selectedRegion(active?: ChartPart) {
	return active === "land" || active === "shallow" || active === "deep"
		? active
		: undefined;
}
