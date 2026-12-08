import { useState } from "react";
import { useTranslations } from "use-intl";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import PlayToggle from "@/components/custom/visuals/shared/play-toggle";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import {
	WAVE_HEADING_CASES,
	WAVE_HEADING_IDS,
	type WaveHeadingId,
} from "@/components/custom/visuals/wave-heading/wave-heading-cases";
import WaveScene from "@/components/custom/visuals/wave-heading/wave-scene";
import { cn } from "@/lib/utils";

interface IWaveHeadingProps {
	heading?: WaveHeadingId;
	/** Question media: only boat and waves, with no verdict words. */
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

export default function WaveHeading({
	heading,
	hideAnswer = false,
}: IWaveHeadingProps) {
	const t = useTranslations("visuals.wave-heading");
	const [selected, setSelected] = useState<WaveHeadingId>(heading ?? "bow");
	const [playing, setPlaying] = useAutoplay();
	const current = WAVE_HEADING_CASES[selected];

	if (hideAnswer) {
		return (
			<WaveScene
				heading={current.heading}
				kind={selected}
				hideAnswer
				moving={playing}
				label={t("hiddenLabel")}
			/>
		);
	}

	return (
		<div className="space-y-4">
			<div className="flex items-start justify-between gap-3">
				<OptionButtons
					label={t("sourceLabel")}
					options={WAVE_HEADING_IDS.map((id) => ({
						value: id,
						label: t(`cases.${id}.name`),
					}))}
					value={selected}
					onChange={setSelected}
				/>
				<PlayToggle
					playing={playing}
					onToggle={() => setPlaying((value) => !value)}
					playLabel={t("play")}
					pauseLabel={t("pause")}
				/>
			</div>

			<WaveScene
				heading={current.heading}
				kind={selected}
				hideAnswer={false}
				moving={playing}
				label={t("sceneLabel", { name: t(`cases.${selected}.name`) })}
			/>

			<StatusBox className="text-[0.9rem] leading-relaxed">
				<div className="flex flex-wrap items-center gap-2">
					<p className="font-serif text-lg">{t(`cases.${selected}.title`)}</p>
					{current.verdict && (
						<span
							className={cn(
								"rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium text-white",
								current.verdict === "good" ? "bg-[#14a05a]" : "bg-[#e0322b]",
							)}
						>
							{t(`verdicts.${current.verdict}`)}
						</span>
					)}
				</div>
				<p className="mt-1">{t(`cases.${selected}.text`)}</p>
			</StatusBox>
		</div>
	);
}
