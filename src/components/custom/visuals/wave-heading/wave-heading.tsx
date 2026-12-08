import { useState } from "react";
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
				label="Brodica odozgo i valovi koji dolaze s vrha slike"
			/>
		);
	}

	return (
		<div className="space-y-4">
			<div className="flex items-start justify-between gap-3">
				<OptionButtons
					label="Odakle dolazi val"
					options={WAVE_HEADING_IDS.map((id) => ({
						value: id,
						label: WAVE_HEADING_CASES[id].name,
					}))}
					value={selected}
					onChange={setSelected}
				/>
				<PlayToggle
					playing={playing}
					onToggle={() => setPlaying((value) => !value)}
					playLabel="Pokreni valove"
					pauseLabel="Zaustavi valove"
				/>
			</div>

			<WaveScene
				heading={current.heading}
				kind={selected}
				hideAnswer={false}
				moving={playing}
				label={`${current.name}: brodica odozgo, valovi dolaze s vrha slike`}
			/>

			<StatusBox className="text-[0.9rem] leading-relaxed">
				<div className="flex flex-wrap items-center gap-2">
					<p className="font-serif text-lg">{current.title}</p>
					{current.verdict && (
						<span
							className={cn(
								"rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium text-white",
								current.verdict.tone === "good"
									? "bg-[#14a05a]"
									: "bg-[#e0322b]",
							)}
						>
							{current.verdict.text}
						</span>
					)}
				</div>
				<p className="mt-1">{current.text}</p>
			</StatusBox>
		</div>
	);
}
