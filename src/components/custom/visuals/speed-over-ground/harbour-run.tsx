import { useEffect, useId, useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import Stage from "../shared/offshore/stage";
import PlayToggle from "../shared/play-toggle";
import ResetButton from "../shared/reset-button";
import SogFigure from "./sog-figure";
import type { CurrentSide, ISpeeds } from "./sog-math";
import { useFormatKnots } from "./use-format-knots";

interface IHarbourRunProps {
	speeds: ISpeeds;
	side: CurrentSide;
	label: string;
	log: number;
	drift: number;
}

export default function HarbourRun({
	log,
	drift,
	speeds,
	side,
	label,
}: IHarbourRunProps) {
	const t = useTranslations("visuals.speed-over-ground");
	const format = useFormatter();
	const knots = useFormatKnots();
	const id = useId();
	const beam = side === "bok";
	const {
		heading,
		setHeading,
		playing,
		setPlaying,
		elapsed,
		setElapsed,
		restart,
	} = useVoyage(beam);
	const angle = (heading * Math.PI) / 180;
	const east = log * Math.sin(angle) - drift,
		north = log * Math.cos(angle);
	const offset = (12 * east) / north;
	const miss = Math.abs(offset) >= 1;
	const fraction = Math.min(elapsed / 7, miss ? 0.84 : 1);
	const result = miss ? (offset > 0 ? "west" : "east") : "inside";
	const distance = format.number((Math.abs(offset) * 1852) / 12, {
		maximumFractionDigits: 0,
	});
	if (!beam) {
		return (
			<div className="space-y-3">
				<Stage
					model={{ id: "speed-over-ground" }}
					frame={{
						value: speeds.ground.y,
						lift: speeds.water.y,
						track: speeds.ground.x,
					}}
					label={label}
				>
					<SogFigure
						speeds={speeds}
						side={side}
						hideGround={false}
						label={label}
					/>
				</Stage>
			</div>
		);
	}
	const endX = 180 + offset * 11;
	const x = 180 + fraction * offset * 11;
	const y = 190 - 132 * fraction;
	const gps = knots(Math.hypot(north, east));
	return (
		<div className="space-y-3">
			<Stage
				model={{ id: "speed-over-ground", kind: "harbour" }}
				frame={{ track: offset, value: fraction, lift: heading }}
				caption={`GPS · ${gps}`}
				label={t("run.goal")}
			>
				<svg
					viewBox="0 0 360 236"
					role="img"
					aria-label={t("run.goal")}
					className="w-full rounded-xl"
				>
					<defs>
						<linearGradient id={id} x2="0" y2="1">
							<stop stopColor="#0d566d" />
							<stop offset=".37" stopColor="#0c9398" />
							<stop offset="1" stopColor="#083657" />
						</linearGradient>
						<pattern
							id={`${id}wave`}
							width="37"
							height="22"
							patternUnits="userSpaceOnUse"
						>
							<path
								d="M1 4L12 3M17 16L32 14"
								stroke="#92ffdf"
								opacity=".22"
								fill="none"
							/>
						</pattern>
					</defs>
					<rect width="360" height="236" fill={`url(#${id})`} />
					<rect width="360" height="236" fill={`url(#${id}wave)`} />
					{[-1, 1].map((side) => (
						<g key={side} transform={`translate(180 0) scale(${side} 1)`}>
							<path d="M25 0H180V52H25Z" fill="#ecc68b" />
							<path
								d="M15 52H180V64H15Z"
								fill="#f3e5cb"
								stroke="#7d7468"
								strokeWidth="2"
							/>
							{[36, 63, 105, 131, 160].map((u, i) => (
								<g key={u} transform={`translate(${u} ${i % 2 ? 13 : 19})`}>
									<rect width="17" height="24" fill="#fff1d2" />
									<path d="M-3 0L8 -10L20 0Z" fill="#c64d32" />
									<path
										d="M3 5H7V12H3ZM11 5H15V12H11ZM7 16H11V24H7Z"
										fill="#435466"
									/>
								</g>
							))}
							<circle
								cx="17"
								cy="58"
								r="5"
								stroke="white"
								strokeWidth="2"
								fill={side < 0 ? "#fa402a" : "#00bc69"}
							/>
						</g>
					))}
					{[87, 132, 172].map((v) => (
						<path
							key={v}
							transform={`translate(0 ${v})`}
							d="M81 0H49L55 -5M49 0L55 5 M318 0H286L292 -5M286 0L292 5"
							stroke="#96fffe"
							strokeWidth="2"
							fill="none"
						/>
					))}
					<path
						d="M180 190V58"
						stroke="#fff"
						strokeDasharray="3 5"
						opacity=".55"
					/>
					<path d={`M180 190L${endX} 58`} stroke="#ffba49" strokeWidth="3" />
					<path
						d={`M180 190l${66 * Math.sin(angle)} ${-66 * Math.cos(angle)}`}
						stroke="white"
						strokeWidth="2"
					/>
					<g transform={`translate(${x} ${y}) rotate(${heading})`}>
						<path
							d="M0 -15Q10 -6 6 13H-6Q-10 -6 0 -15"
							fill="#fff2cf"
							stroke="#16354b"
						/>
						<path d="M-5 -3Q0 -9 5 -3V4H-5Z" fill="#284656" />
						<rect x="-4" y="-2" width="8" height="5" fill="#fff" />
						<rect x="-5" y="6" width="10" height="5" fill="#c78f50" />
					</g>
				</svg>
			</Stage>
			<div className="flex items-center gap-2">
				<PlayToggle
					playing={playing && elapsed < 7}
					tone="night"
					onToggle={() => {
						if (elapsed >= 7) {
							setElapsed(0);
							setPlaying(true);
						} else setPlaying(!playing);
					}}
				/>
				<ResetButton onReset={restart} />
				<p className="text-sm">{t("run.goal")}</p>
			</div>
			<LabelledSlider
				min={0}
				max={50}
				step={0.5}
				label={t("run.heading")}
				value={heading}
				display={`${format.number(heading)}°`}
				onChange={(v) => {
					setHeading(v);
					restart();
				}}
			/>
			<p className="text-sm">
				{t("run.key")} · {t("figure.ground")} {gps}
			</p>
			<p aria-live="polite" className="font-semibold">
				{t("run.error", { distance })} {elapsed >= 7 && t(`run.${result}`)}
			</p>
		</div>
	);
}

function useVoyage(beam: boolean) {
	const [heading, setHeading] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [elapsed, setElapsed] = useState(0);
	const active = beam && playing && elapsed < 7;
	useEffect(() => {
		if (!active) return;
		let last = performance.now(),
			frame = 0;
		function step(now: number) {
			const delta = Math.max(0, Math.min(0.1, (now - last) / 1000));
			last = now;
			setElapsed((v) => Math.min(v + delta, 7));
			frame = requestAnimationFrame(step);
		}
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}, [active]);
	function restart() {
		setElapsed(0);
		setPlaying(false);
	}
	if (!beam && (playing || elapsed || heading)) {
		restart();
		setHeading(0);
	}
	return {
		heading,
		setHeading,
		playing,
		setPlaying,
		elapsed,
		setElapsed,
		restart,
	};
}
