import { useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import LighthouseScene from "@/components/custom/visuals/light-characteristic-reader/lighthouse-scene";
import type { LightColor } from "@/components/custom/visuals/shared/light/light-code";
import {
	buildLightSequence,
	total,
} from "@/components/custom/visuals/shared/light/light-sequence";
import LightTimeline from "@/components/custom/visuals/shared/light/light-timeline";
import { parseLightCode } from "@/components/custom/visuals/shared/light/parse-light-code";
import { useLightPlayback } from "@/components/custom/visuals/shared/light/use-light-playback";
import LabelledSlider from "../shared/labelled-slider";

interface ILightPlayerProps {
	code: string;
	hidden?: boolean;
	/** Colour of the sector the boat is in; alternating lights keep their own colours. */
	color: LightColor;
	playing: boolean;
	onTogglePlaying: () => void;
}

/** Lighthouse and timeline for one code; remount with a key when the code or colour changes. Play state lives in the parent so a remount keeps a pause. */
export default function LightPlayer({
	code,
	hidden = false,
	color,
	playing,
	onTogglePlaying,
}: ILightPlayerProps) {
	const t = useTranslations("visuals.light-characteristic-reader");
	const tLight = useTranslations("visuals.shared-light");
	const light = parseLightCode(code);
	const segments = buildLightSequence(
		light,
		light.rhythm === "alternating" ? undefined : color,
	);
	const [speed, setSpeed] = useState(1);
	const [seconds, setSeconds] = useState(0);
	const format = useFormatter();
	const { segment, progress, seek } = useLightPlayback(
		segments,
		playing,
		speed,
	);
	const duration = total(segments);
	function toggle() {
		if (playing) setSeconds(progress.get() * duration);
		onTogglePlaying();
	}

	return (
		<div className="space-y-2">
			<LighthouseScene
				lit={segment?.on ?? true}
				color={segment?.color ?? color}
				playing={playing}
				label={hidden ? t("hiddenLabel") : t("lighthouseLabel", { code })}
			/>
			<LightTimeline
				segments={segments}
				progress={progress}
				playing={playing}
				onTogglePlaying={toggle}
				label={hidden ? t("hiddenLabel") : tLight("rhythmLabel", { code })}
			/>
			{!hidden && (
				<div className="grid gap-x-4 sm:grid-cols-2 [--slider-accent:#ffb43c]">
					<LabelledSlider
						label={t("speed")}
						value={speed}
						min={0.25}
						max={1}
						step={0.25}
						display={`${format.number(speed)}×`}
						onChange={setSpeed}
					/>
					{!playing && duration > 0 && (
						<LabelledSlider
							label={t("time")}
							value={seconds}
							min={0}
							max={duration}
							step={0.05}
							display={`${format.number(seconds, { maximumFractionDigits: 2 })} s`}
							onChange={(s) => {
								setSeconds(s);
								seek(s);
							}}
						/>
					)}
				</div>
			)}
		</div>
	);
}
