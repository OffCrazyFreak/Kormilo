import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	WIRINGS,
	type Wiring,
} from "@/components/custom/visuals/battery-wiring/battery-wiring-data";
import ResultTiles from "@/components/custom/visuals/battery-wiring/result-tiles";
import WiringDrawing from "@/components/custom/visuals/battery-wiring/wiring-drawing";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IBatteryWiringProps {
	wiring?: Wiring;
	/** Question media: only the wiring of the two batteries, with no toggle and no resulting values. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IBatteryWiringProps {
	return {
		wiring: readOption(props, "wiring", WIRINGS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function BatteryWiring({
	wiring = "serijski",
	hideAnswer = false,
}: IBatteryWiringProps) {
	const [selected, setSelected] = useState<Wiring>(wiring);
	const t = useTranslations("visuals.battery-wiring");

	if (hideAnswer) {
		return (
			<div className="mx-auto max-w-md">
				<WiringDrawing wiring={wiring} />
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label={t("wiringGroup")}
				options={WIRINGS.map((id) => ({
					value: id,
					label: t(`wirings.${id}.label`),
				}))}
				value={selected}
				onChange={setSelected}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<WiringDrawing wiring={selected} />
				<ResultTiles wiring={selected} />
			</div>

			<p className="text-[0.8rem] text-ink/70">{t("note")}</p>
		</div>
	);
}
