import { useCallback, useRef, useState } from "react";
import { useLocale, useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import Stage from "../shared/offshore/stage";
import PlayToggle from "../shared/play-toggle";
import { useAutoplay } from "../shared/use-autoplay";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "../shared/visual-props";
import {
	WAVE_HALF_ANGLE,
	WAVE_HEADING_CASES,
	WAVE_HEADING_IDS,
	type WaveHeadingId,
} from "./wave-heading-cases";
import WaveScene from "./wave-scene";

interface IWaveHeadingProps {
	heading?: WaveHeadingId;
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IWaveHeadingProps {
	return {
		heading: readOption(props, "heading", WAVE_HEADING_IDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

function sector(angle: number) {
	const fromBow = Math.min(angle, 360 - angle);
	if (fromBow <= WAVE_HALF_ANGLE) return "bow";
	if (fromBow >= 150) return "stern";
	if (Math.abs(fromBow - 90) <= 15) return "beam";
	return undefined;
}

function useMotionGauge(locale: string) {
	const pitch = useRef<HTMLSpanElement>(null),
		roll = useRef<HTMLSpanElement>(null);
	const onMotion = useCallback(
		(p: number, r: number) => {
			for (const [node, value] of [
				[pitch.current, p],
				[roll.current, r],
			] as const) {
				if (!node) continue;
				node.textContent = `${Math.abs(value).toLocaleString(locale, {
					minimumFractionDigits: 1,
					maximumFractionDigits: 1,
				})}°`;
				node.style.setProperty(
					"--amount",
					`${Math.min(100, Math.abs(value) * 3)}%`,
				);
			}
		},
		[locale],
	);
	return { pitch, roll, onMotion };
}
export default function WaveHeading({
	heading,
	hideAnswer = false,
}: IWaveHeadingProps) {
	const t = useTranslations("visuals.wave-heading");
	const locale = useLocale();
	const [angle, setAngle] = useState(
		heading ? WAVE_HEADING_CASES[heading].heading : 25,
	);
	const [height, setHeight] = useState(1.15);
	const [playing, setPlaying] = useAutoplay();
	const [flat, setFlat] = useState(false);
	const clock = useRef(0);
	const { pitch, roll, onMotion } = useMotionGauge(locale);
	const label = hideAnswer ? t("hiddenLabel") : t("sceneLabel", { angle });
	const scene = (
		<WaveScene
			clock={clock}
			heading={angle}
			height={height}
			label={label}
			moving={playing}
			onMotion={onMotion}
		/>
	);
	if (hideAnswer) return scene;
	const selected = sector(angle);
	const metres = `${height.toLocaleString(locale, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	})} m`;
	return (
		<div className="space-y-3">
			<div className="relative">
				<Stage
					clock={clock}
					model={{ id: "wave-heading" }}
					frame={{ value: angle, waveHeight: height, onMotion }}
					label={label}
					moving={playing}
					caption={`${angle}° / ${metres}`}
					onDiagram={setFlat}
				>
					{scene}
				</Stage>
				<div
					className={
						flat
							? "mt-2 flex flex-wrap justify-around gap-2"
							: "pointer-events-none absolute right-2 bottom-2 rounded-lg bg-[#031925]/85 px-3 py-2"
					}
				>
					{(["pitch", "roll"] as const).map((key) => (
						<div
							key={key}
							className="flex items-center justify-between gap-2 text-xs text-white"
						>
							{t(`scene.${key}`)}
							<span
								ref={key === "pitch" ? pitch : roll}
								className="min-w-12 text-right font-mono text-[#ffbe74] after:block after:h-1 after:rounded after:bg-[linear-gradient(to_right,#ffbe74_var(--amount),#ffffff33_var(--amount))]"
							/>
						</div>
					))}
				</div>
			</div>
			<div className="flex items-center gap-3 px-1">
				<PlayToggle
					playing={playing}
					onToggle={() => setPlaying((v) => !v)}
					playLabel={t("play")}
					pauseLabel={t("pause")}
					tone="night"
				/>
				<p className="font-semibold">
					{selected ? t(`cases.${selected}.title`) : t("oblique")}
				</p>
			</div>
			<div className="grid gap-2 px-1 lg:grid-cols-2 lg:gap-4">
				<div>
					<LabelledSlider
						label={t("sourceLabel")}
						min={0}
						max={360}
						value={angle}
						display={`${angle}°`}
						onChange={setAngle}
						onPointerCommit={(value) => {
							const nearest = Math.round(value / 90) * 90;
							if (Math.abs(value - nearest) <= 4) setAngle(nearest);
						}}
					/>
					<div className="flex justify-between gap-1">
						{(["bow", "starboard", "stern", "port", "bow"] as const).map(
							(name, i) => {
								const degrees = i * 90;
								return (
									<button
										key={degrees}
										type="button"
										className="min-h-11 break-words text-xs text-[#c9e6ef] hover:underline aria-pressed:text-[#ffbd76]"
										aria-pressed={angle === degrees}
										onClick={() => setAngle(degrees)}
									>
										{t(`scene.${name}`)}
									</button>
								);
							},
						)}
					</div>
				</div>
				<LabelledSlider
					label={t("height")}
					min={0.1}
					max={2.2}
					step={0.05}
					value={height}
					display={metres}
					onChange={setHeight}
				/>
			</div>
			<p className="px-1 pb-1 text-sm text-[#9df0df]">
				{selected ? t(`cases.${selected}.text`) : t("compare")}
			</p>
		</div>
	);
}
