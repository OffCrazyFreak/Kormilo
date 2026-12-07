import { useState } from "react";
import {
	WIRING_INFO,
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

export interface IBatteryWiringProps {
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
				label="Vrsta spoja"
				options={WIRINGS.map((id) => ({
					value: id,
					label: WIRING_INFO[id].label,
				}))}
				value={selected}
				onChange={setSelected}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<WiringDrawing wiring={selected} />
				<ResultTiles wiring={selected} />
			</div>

			<p className="text-[0.8rem] text-ink/70">
				Dva akumulatora od 12 V i 100 Ah. Ah je kapacitet, a ne napon.
			</p>
		</div>
	);
}
