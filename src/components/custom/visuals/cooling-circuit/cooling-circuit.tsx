import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	COOLING_MODES,
	type CoolingMode,
} from "@/components/custom/visuals/cooling-circuit/cooling-geometry";
import CoolingScene from "@/components/custom/visuals/cooling-circuit/cooling-scene";
import WaterLegend from "@/components/custom/visuals/cooling-circuit/water-legend";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import PlayToggle from "@/components/custom/visuals/shared/play-toggle";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface ICoolingCircuitProps {
	mode?: CoolingMode;
	/** Question media: the schematic with no labels, names, legend or text. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): ICoolingCircuitProps {
	return {
		mode: readOption(props, "mode", COOLING_MODES),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function CoolingCircuit({
	mode = "direct",
	hideAnswer = false,
}: ICoolingCircuitProps) {
	const t = useTranslations("visuals.cooling-circuit");
	const [selected, setSelected] = useState<CoolingMode>(mode);
	const [playing, setPlaying] = useAutoplay();
	const title = t(`modes.${selected}.title`);
	const description = t(`modes.${selected}.description`);

	const label = hideAnswer
		? t("hiddenLabel")
		: t("sceneLabel", { title, description });

	return (
		<div className="space-y-4">
			{!hideAnswer && (
				<div className="flex items-start justify-between gap-3">
					<OptionButtons
						tone="night"
						label={t("modeLabel")}
						options={COOLING_MODES.map((id) => ({
							value: id,
							label: t(`modes.${id}.label`),
						}))}
						value={selected}
						onChange={setSelected}
					/>
					<PlayToggle
						tone="night"
						playing={playing}
						onToggle={() => setPlaying((value) => !value)}
						playLabel={t("play")}
						pauseLabel={t("pause")}
					/>
				</div>
			)}

			<CoolingScene
				mode={selected}
				playing={playing}
				label={label}
				hideAnswer={hideAnswer}
			/>

			{!hideAnswer && (
				<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
					<WaterLegend fresh={selected === "indirect"} />
					<p className="font-serif text-lg">{title}</p>
					<p>{description}</p>
					<p className="text-[0.8rem] text-ink/70">{t("valveNote")}</p>
				</StatusBox>
			)}
		</div>
	);
}
