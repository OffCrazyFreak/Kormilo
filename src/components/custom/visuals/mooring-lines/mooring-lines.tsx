import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	LEGENDS,
	MOORING_MODES,
	type MooringMode,
} from "@/components/custom/visuals/mooring-lines/mooring-data";
import MooringScene from "@/components/custom/visuals/mooring-lines/mooring-scene";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IMooringLinesProps {
	mode?: MooringMode;
	/** Question media: only the drawing, with no names of the lines. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IMooringLinesProps {
	return {
		mode: readOption(props, "mode", MOORING_MODES),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function MooringLines({
	mode = "side",
	hideAnswer = false,
}: IMooringLinesProps) {
	const [selected, setSelected] = useState<MooringMode>(mode);
	const t = useTranslations("visuals.mooring-lines");

	if (hideAnswer) {
		return <MooringScene mode={selected} hideAnswer />;
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label={t("modeGroup")}
				options={MOORING_MODES.map((id) => ({
					value: id,
					label: t(`modes.${id}.label`),
				}))}
				value={selected}
				onChange={setSelected}
			/>

			<MooringScene mode={selected} hideAnswer={false} />

			<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
				<ul className="space-y-1">
					{LEGENDS[selected].map((item) => (
						<li key={item.id} className="flex items-start gap-2">
							<span
								aria-hidden="true"
								className="mt-2 h-1.5 w-5 shrink-0 rounded-full dark:ring-1 dark:ring-ink/70"
								style={{ backgroundColor: item.color }}
							/>
							<span>
								{t.rich(`legend.${item.id}`, {
									name: (chunks) => (
										<span className="font-medium">{chunks}</span>
									),
								})}
							</span>
						</li>
					))}
				</ul>
				<p className="text-ink/70">{t(`modes.${selected}.note`)}</p>
				<p className="text-[0.8rem] text-ink/70">{t("drawingNote")}</p>
			</StatusBox>
		</div>
	);
}
