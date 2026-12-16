import { useTranslations } from "use-intl";
import type { IMark } from "@/components/custom/visuals/shared/buoy/buoy-marks";
import { buildLightSequence } from "@/components/custom/visuals/shared/light/light-sequence";
import LightTimeline from "@/components/custom/visuals/shared/light/light-timeline";
import { parseLightCode } from "@/components/custom/visuals/shared/light/parse-light-code";
import { useLightPlayback } from "@/components/custom/visuals/shared/light/use-light-playback";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import LabelledSlider from "../labelled-slider";
import { LAMP_COLORS } from "../light/light-colors";
import BuoyWaterline from "./buoy-waterline";

interface IMarkSceneProps {
	mark: IMark;
	/** Question media: no name, and a steady lamp with no rhythm timer, since the flash count names a cardinal mark. */
	hideName?: boolean;
	quiz?: boolean;
	daylight?: number;
	onDaylight?: (v: number) => void;
}

/** The mark at dusk, so its colours and its flashing light read at the same time. */
export default function MarkScene({
	mark,
	hideName = false,
	quiz = false,
	daylight = 82,
	onDaylight,
}: IMarkSceneProps) {
	const t = useTranslations("visuals.shared-buoy");
	const controls = useTranslations("visuals.iala-buoy-explorer");
	const tLight = useTranslations("visuals.shared-light");
	const { playing, setPlaying, moving, segments, progress, lit, color } =
		useMarkLight(mark, hideName);
	const label =
		hideName || quiz
			? t("scene.hiddenLabel")
			: t("scene.label", {
					name: t(`marks.${mark.id}.name`),
					color: t(`marks.${mark.id}.color`),
					topmark: t(`marks.${mark.id}.topmark`),
				});
	return (
		<div className="flex flex-col gap-2 self-start rounded-2xl bg-[#082634] text-[#eaf3ff] [--slider-accent:#ffb43c] p-2">
			<Stage
				label={label}
				model={{ id: "iala-buoy-explorer", mark }}
				moving={moving}
				frame={{
					daylight: daylight / 100,
					lit,
					color: LAMP_COLORS[color],
				}}
				disabled={hideName}
			>
				<BuoyWaterline
					mark={mark}
					lit={lit}
					label={label}
					color={color}
					daylight={daylight / 100}
				/>
			</Stage>
			{onDaylight && !hideName && (
				<LabelledSlider
					min={0}
					max={100}
					value={daylight}
					display={`${daylight}%`}
					label={controls("daylight")}
					onChange={onDaylight}
				/>
			)}

			{!hideName && (
				<div className="rounded-xl bg-[#04142e]/80 p-3">
					<LightTimeline
						segments={segments}
						progress={progress}
						playing={playing}
						onTogglePlaying={() => setPlaying(!playing)}
						label={
							quiz
								? t("scene.hiddenLabel")
								: tLight("rhythmLabel", { code: mark.light })
						}
					/>
				</div>
			)}
		</div>
	);
}

function useMarkLight(mark: IMark, hideName: boolean) {
	const [playing, setPlaying] = useAutoplay();
	const moving = playing && !hideName;
	const light = parseLightCode(mark.light);
	const segments = buildLightSequence(light);
	const { segment, progress } = useLightPlayback(segments, moving);
	const lit = hideName ? true : (segment?.on ?? true);

	const color = segment?.color ?? light.colors[0] ?? "white";
	return { playing, setPlaying, moving, segments, progress, lit, color };
}
