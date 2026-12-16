import { useId, useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import { type PressureTrend, TREND_READINGS } from "./pressure-math";

interface ITrendChartProps {
	trend: PressureTrend;
	hideAnswer: boolean;
}

function height(pressure: number) {
	return 130 - (pressure - 1010) * 10;
}

const ticks = Array.from({ length: 51 }, (_, i) => i * 5 - 125);

export default function TrendChart({ trend, hideAnswer }: ITrendChartProps) {
	const t = useTranslations("visuals.pressure-systems.chart");
	const format = useFormatter();
	const shade = useId();
	const [hour, seek] = useState(6);
	const data = TREND_READINGS[trend];
	const value = data[hour] ?? data[6];
	const previous = data[hour - 3];
	const time = `${hour + 9}:00`;
	function reading(n: number) {
		return format.number(n, {
			minimumFractionDigits: 1,
			maximumFractionDigits: 1,
			useGrouping: false,
		});
	}
	const delta =
		previous !== undefined
			? `${reading(value - previous)} ${t("pressure")} / 3 h`
			: "";
	const points = data
		.map((n, i) => [70 + i * 70, height(n)].join(","))
		.join("L");
	const shown = reading(value);
	const display = `${time} · ${shown} ${t("pressure")}`;
	return (
		<div className="space-y-3">
			<svg
				className="block w-full rounded-xl bg-[#0a2435]"
				viewBox="0 0 700 170"
				fill="#ddf3f5"
				role="img"
				aria-label={
					hideAnswer
						? [
								t("hiddenLabel"),
								...data.map(
									(n, i) => `${i + 9}:00 · ${reading(n)} ${t("pressure")}`,
								),
							].join(", ")
						: t("label", { trend })
				}
			>
				<defs>
					<linearGradient id={shade} x2="0" y2="1">
						<stop stopColor="#4cdccd" stopOpacity=".4" />
						<stop offset="1" stopColor="#4cdccd" stopOpacity=".02" />
					</linearGradient>
				</defs>
				{[1010, 1015, 1020].map((n) => (
					<g key={n} transform={`translate(0 ${height(n)})`}>
						<text x="12" y="5" fontSize="18">
							{n}
						</text>
						<path d="M66 0H494" stroke="#375666" strokeDasharray="4 4" />
					</g>
				))}
				<path d={`M70 130L${points}V130Z`} fill={`url(#${shade})`} />
				<path d={`M${points}`} stroke="#64ddcd" strokeWidth="3" fill="none" />
				{data.map((n, i) => (
					<g
						key={n}
						transform={`translate(${70 + i * 70} 0)`}
						onPointerDown={hideAnswer ? undefined : () => seek(i)}
						style={{ cursor: hideAnswer ? "default" : "pointer" }}
					>
						{i === hour && (
							<path d="M0 15V133" stroke="#fdd285" strokeDasharray="3 3" />
						)}
						<circle
							cy={height(n)}
							r={i === hour ? 7 : 4}
							fill={i === hour ? "#ffce75" : "white"}
						/>
						<text textAnchor="middle" y="157" fontSize="17">
							{i + 9}:00
						</text>
						<rect x="-35" width="70" height="170" fill="transparent" />
					</g>
				))}
				<g transform="translate(606 91)" textAnchor="middle">
					{ticks.map((angle) => (
						<path
							key={angle}
							transform={`rotate(${angle})`}
							d={`M0 -76V${angle % 25 ? -70 : -65}`}
							stroke={angle < 0 ? "#6fdade" : "#ffce75"}
							strokeWidth={angle % 25 ? 1 : 2.4}
						/>
					))}
					<path
						d="M-5 -39L0 -66 5 -39Z"
						transform={`rotate(${(value - 1015) * 10})`}
						fill="#ffce75"
					/>
					<text fontSize="29" fontWeight="600" y="4">
						{shown}
					</text>
					<text fontSize="17" y="25">
						{t("pressure")}
					</text>
					<text y="61" fill="#ffce75">
						{hideAnswer ? time : delta || time}
					</text>
				</g>
			</svg>
			{!hideAnswer && (
				<LabelledSlider
					min={0}
					max={6}
					value={hour}
					label={t("hours")}
					display={display}
					valueText={delta ? [display, delta].join(", ") : display}
					onChange={seek}
				/>
			)}
		</div>
	);
}
