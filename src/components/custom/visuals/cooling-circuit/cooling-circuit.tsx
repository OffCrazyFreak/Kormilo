import { useState } from "react";
import {
	COOLING_MODES,
	type CoolingMode,
	MODE_INFO,
	MODE_LABELS,
	VALVE_NOTE,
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
	const [selected, setSelected] = useState<CoolingMode>(mode);
	const [playing, setPlaying] = useAutoplay();
	const info = MODE_INFO[selected];

	const label = hideAnswer
		? "Shema hlađenja motora u trupu brodice sa cijevima i strelicama toka"
		: `${info.title}: ${info.lines.join(" ")}`;

	return (
		<div className="space-y-4">
			{!hideAnswer && (
				<div className="flex items-start justify-between gap-3">
					<OptionButtons
						label="Vrsta hlađenja"
						options={COOLING_MODES.map((id) => ({
							value: id,
							label: MODE_LABELS[id],
						}))}
						value={selected}
						onChange={setSelected}
					/>
					<PlayToggle
						playing={playing}
						onToggle={() => setPlaying((value) => !value)}
						playLabel="Pokreni tok vode"
						pauseLabel="Zaustavi tok vode"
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
					<p className="font-serif text-lg">{info.title}</p>
					<p>{info.lines.join(" ")}</p>
					<p className="text-[0.8rem] text-ink/70">{VALVE_NOTE}</p>
				</StatusBox>
			)}
		</div>
	);
}
