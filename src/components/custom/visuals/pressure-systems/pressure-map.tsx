import { useEffect, useId, useState } from "react";
import { useTranslations } from "use-intl";
import PlayToggle from "../shared/play-toggle";
import sea from "../shared/sea/adriatic.webp";
import { ISOBARS, type PressureSystem, WIND } from "./pressure-math";

interface IPressureMapProps {
	system: PressureSystem;
	hideArrows: boolean;
}

const PORTS = [
	["Rijeka", 234, 17],
	["Zadar", 295, 142],
	["Split", 389, 207],
	["Dubrovnik", 514, 296],
	["Ancona", 163, 194],
	["Pula", 189, 63],
] as const;

export default function PressureMap({ system, hideArrows }: IPressureMapProps) {
	const t = useTranslations("visuals.pressure-systems");
	const id = useId();
	const [playing, setPlaying] = useState(false);
	useEffect(() => {
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		setPlaying(!preference.matches);
		function pauseIfReduced() {
			if (preference.matches) setPlaying(false);
		}
		preference.addEventListener("change", pauseIfReduced);
		return () => preference.removeEventListener("change", pauseIfReduced);
	}, []);
	const high = system === "anticiklona";
	const color = high ? "#ffcd70" : "#94f4ff";
	const { arrows, trails } = WIND[system];
	const letter = t(`systems.${system}.letter`);
	const label = hideArrows
		? t("map.hiddenLabel", { letter })
		: t("map.label", { system });
	return (
		<div className="space-y-2">
			<svg
				className="block w-full rounded-xl bg-[#14334a]"
				viewBox="0 0 700 385"
				fill="white"
				role="img"
				aria-label={label}
			>
				<defs>
					<radialGradient id={`${id}tint`}>
						<stop stopColor={high ? "#ed9a2c" : "#167ee9"} stopOpacity=".84" />
						<stop offset="1" stopColor="#0d2940" stopOpacity=".22" />
					</radialGradient>
					<pattern
						id={`${id}net`}
						width="76.56"
						height="105"
						patternUnits="userSpaceOnUse"
					>
						<path
							d="M0 105V0H76.56"
							fill="none"
							stroke="#bae0ee"
							strokeWidth="1"
							opacity=".36"
						/>
					</pattern>
				</defs>
				<image
					href={sea}
					x="0"
					y="-102"
					width="700"
					height="743.75"
					opacity=".68"
					style={{ filter: "saturate(.6) contrast(1.3)" }}
				/>
				<rect width="700" height="385" fill="#06253a" opacity=".48" />
				<rect width="700" height="385" fill={`url(#${id}tint)`} />
				<rect width="700" height="385" fill={`url(#${id}net)`} />
				{ISOBARS.map(({ x, y, path }, i) => (
					<g key={path}>
						<path
							d={path}
							fill="none"
							stroke={color}
							strokeWidth="1.7"
							opacity=".94"
						/>
						<rect
							x={x - 24}
							y={y - 10}
							rx="4"
							width="48"
							height="22"
							fill="#092238"
						/>
						<text
							x={x}
							y={y + 7}
							fill={color}
							fontSize="17"
							fontWeight="700"
							textAnchor="middle"
						>
							{high ? 1028 - i * 4 : 1000 + 4 * i}
						</text>
					</g>
				))}
				{!hideArrows && (
					<>
						<style>
							{"@keyframes pressure-wind{to{stroke-dashoffset:-52}}"}
						</style>
						{trails.map((path, i) => (
							<path
								key={path}
								d={path}
								stroke="white"
								fill="none"
								opacity={i % 3 ? 0.48 : 0.76}
								strokeWidth={i % 4 ? 1 : 1.75}
								strokeLinecap="round"
								strokeDasharray="12 40"
								style={{
									animation: `pressure-wind ${1.3 + (i % 5) * 0.22}s linear infinite`,
									animationDelay: `${-i * 0.435}s`,
									animationPlayState: playing ? "running" : "paused",
								}}
							/>
						))}
						{arrows.map(({ path, head }) => (
							<g
								key={path}
								style={{ filter: "drop-shadow(0 1px 3px #003552)" }}
							>
								<path
									d={path}
									fill="none"
									stroke="white"
									strokeWidth="4"
									strokeLinecap="round"
								/>
								<path transform={head} d="M9 0L-8 -8 -5 0 -8 8Z" />
							</g>
						))}
					</>
				)}
				<g
					textAnchor="middle"
					style={{ filter: "drop-shadow(0 2px 6px #082642)" }}
				>
					<text x="317" y="204" fontSize="46" fontWeight="800">
						{letter}
					</text>
					<text x="317" y="225" fontSize="17" fontWeight="700">
						{high ? 1030 : 998} {t("chart.pressure")}
					</text>
				</g>
				{PORTS.map(([city, x, y]) => (
					<g key={city} transform={`translate(${x} ${y})`}>
						<circle r="3" stroke="#122d42" strokeWidth="1.5" />
						<text
							x="7"
							y="5"
							stroke="#102e43"
							strokeWidth="3"
							paintOrder="stroke"
							fontWeight="600"
							fontSize="16"
						>
							{city}
						</text>
					</g>
				))}
				<rect x="14" y="337" width="269" height="34" fill="#092337" rx="6" />
				<path d="M26 354H57" stroke={color} strokeWidth="2" />
				<text x="67" y="359" fontSize="17">
					{t("map.interval")}
				</text>
				<g transform="translate(662 45)" textAnchor="middle">
					<text y="-12">{t("map.north")}</text>
					<path d="M0 -6L-7 16 0 11 7 16Z" />
				</g>
			</svg>
			{!hideArrows && (
				<div className="flex items-center justify-between gap-2">
					<p className="text-sm">{t("map.hemisphere")}</p>
					<PlayToggle
						playing={playing}
						onToggle={() => setPlaying(!playing)}
						tone="night"
					/>
				</div>
			)}
		</div>
	);
}
