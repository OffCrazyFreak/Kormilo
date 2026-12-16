import { type ReactNode, useId, useState } from "react";
import { useTranslations } from "use-intl";
import ChartPaper, { type ChartRegion } from "../shared/offshore/chart-paper";
import type { ChartPart } from "./chart-parts";

interface IChartWindowProps {
	region?: ChartRegion;
	children: ReactNode;
	focus: readonly [number, number];
	symbols?: boolean;
	onRegion?: (part: ChartPart) => void;
}
export default function ChartWindow({
	children,
	region,
	focus,
	symbols,
	onRegion,
}: IChartWindowProps) {
	const grid = useId();
	const [zoom, setZoom] = useState(false);
	const t = useTranslations("visuals.chart-reading");
	const left = Math.max(0, Math.min(350, focus[0] - 175));
	const top = Math.max(0, Math.min(210, focus[1] - 105));
	return (
		<div className="space-y-2">
			<svg
				viewBox={zoom ? [left, top, 350, 210].join(" ") : "0 0 700 420"}
				className="block w-full rounded-xl border border-ink/15 bg-[#fffdf0]"
				fontFamily="Georgia,serif"
				fill="#19282d"
				role="img"
				aria-label={t(symbols ? "symbolsChartLabel" : "chartLabel")}
				onPointerUp={(event) => {
					const region =
						event.target instanceof Element
							? event.target
									.closest("[data-region]")
									?.getAttribute("data-region")
							: null;
					if (region === "land" || region === "shallow" || region === "deep")
						onRegion?.(region);
				}}
			>
				<defs>
					<pattern
						id={grid}
						width="100"
						height="136"
						x="50"
						y="6"
						patternUnits="userSpaceOnUse"
					>
						<path
							d="M100 0H0V136"
							stroke="#71878c"
							fill="none"
							strokeWidth=".8"
						/>
					</pattern>
				</defs>
				<ChartPaper width={700} height={420} reading region={region} />
				<g pointerEvents="none">
					<rect width="700" height="420" fill={`url(#${grid})`} />
					<g
						transform="translate(593 99)"
						fill="none"
						stroke="#97426c"
						opacity=".84"
					>
						<circle r="55" />
						<circle r="43" />
						{Array.from({ length: 72 }, (_, index) => index).map((i) => (
							<path
								key={i * 5}
								transform={`rotate(${i * 5})`}
								d={`M0 -55V-${i % 6 ? (i % 2 ? 51 : 48) : 43}`}
							/>
						))}
						{Array.from({ length: 8 }, (_, index) => index).map((i) => (
							<path
								key={i * 45}
								d={`M0 0L-4 -4 0 -${i % 2 ? 20 : 29} 4 -4Z`}
								fill={i % 2 ? "none" : "#97426c"}
								transform={`rotate(${i * 45})`}
							/>
						))}
						<text y="-59" textAnchor="middle" fill="#97426c">
							N
						</text>
					</g>

					{!symbols && (
						<>
							<path
								d="M352 177Q392 157 393 134Q372 135 352 177"
								fill="#cb3694"
								opacity=".75"
							/>
							<circle cx="352" cy="177" r="4" stroke="black" fill="white" />
							<text x="401" y="181" fontSize="14">
								{t("chart.light")}
							</text>
						</>
					)}
					{[0, 1].map((i) => (
						<g key={i} transform={i ? "translate(700 420) rotate(180)" : ""}>
							<path
								d="M0 420V0H700"
								fill="none"
								stroke="#fffae5"
								strokeWidth="36"
							/>
							<path d="M18 402V18H682" fill="none" stroke="#393a35" />
							{Array.from({ length: 70 }, (_, index) => index).map((j) => (
								<path
									key={j * 10}
									stroke="#242924"
									d={`M${j * 10} 18v-${j % 5 ? 4 : 9}`}
								/>
							))}
							{Array.from({ length: 31 }, (_, index) => index).map((j) => (
								<path
									key={6 + j * 13.6}
									stroke="#242924"
									d={`M18 ${6 + j * 13.6}h-${j % 5 ? 4 : 9}`}
								/>
							))}
						</g>
					))}
					{Array.from({ length: 7 }, (_, index) => index).map((i) => (
						<text key={43 + i} x={55 + 100 * i} y="12" fontSize="12">
							{i === 0 ? "015° " : ""}
							{43 + i}′
						</text>
					))}
					{[38, 37].map((a, i) => (
						<text
							key={a}
							transform={`translate(12 ${135 + 136 * i}) rotate(-90)`}
							fontSize="12"
						>
							43° {a}′
						</text>
					))}
				</g>
				{children}
			</svg>
			<div className="flex items-center justify-between gap-2">
				<span className="text-xs text-ink/80">{t("practice")}</span>
				<button
					className="min-h-11 shrink-0 rounded-lg border border-ink/25 px-3 text-sm text-ink"
					type="button"
					onClick={() => setZoom(!zoom)}
				>
					{t(zoom ? "whole" : "zoom")}
				</button>
			</div>
		</div>
	);
}
