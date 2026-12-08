import { useTranslations } from "use-intl";
import LighthouseScene from "@/components/custom/visuals/light-characteristic-reader/lighthouse-scene";
import type { LightColor } from "@/components/custom/visuals/shared/light/light-code";
import { buildLightSequence } from "@/components/custom/visuals/shared/light/light-sequence";
import LightTimeline from "@/components/custom/visuals/shared/light/light-timeline";
import { parseLightCode } from "@/components/custom/visuals/shared/light/parse-light-code";
import { useLightPlayback } from "@/components/custom/visuals/shared/light/use-light-playback";

interface ILightPlayerProps {
	code: string;
	/** Colour of the sector the boat is in; alternating lights keep their own colours. */
	color: LightColor;
	playing: boolean;
	onTogglePlaying: () => void;
}

/** Lighthouse and timeline for one code; remount with a key when the code or colour changes. Play state lives in the parent so a remount keeps a pause. */
export default function LightPlayer({
	code,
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
	const { segment, progress } = useLightPlayback(segments, playing);

	return (
		<div className="space-y-2">
			<LighthouseScene
				lit={segment?.on ?? true}
				color={segment?.color ?? color}
				label={t("lighthouseLabel", { code })}
			/>
			<LightTimeline
				segments={segments}
				progress={progress}
				playing={playing}
				onTogglePlaying={onTogglePlaying}
				label={tLight("rhythmLabel", { code })}
			/>
		</div>
	);
}
