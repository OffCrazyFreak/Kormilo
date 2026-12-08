import { useState } from "react";
import BoatDrawing from "@/components/custom/visuals/boat-types/boat-drawing";
import {
	BOAT_TYPE_IDS,
	BOAT_TYPES,
	type BoatTypeId,
} from "@/components/custom/visuals/boat-types/boat-shapes";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IBoatTypesProps {
	type?: BoatTypeId;
	/** Question media: only the hull, with no name or hint. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IBoatTypesProps {
	return {
		type: readOption(props, "type", BOAT_TYPE_IDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function BoatTypes({
	type,
	hideAnswer = false,
}: IBoatTypesProps) {
	const [selected, setSelected] = useState<BoatTypeId>(type ?? "gajeta");
	const boat = BOAT_TYPES[selected];

	if (hideAnswer) {
		return (
			<BoatDrawing
				boat={boat}
				label="Brodica sa strane i odozgo, pramac desno"
			/>
		);
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label="Tip brodice"
				options={BOAT_TYPE_IDS.map((id) => ({
					value: id,
					label: BOAT_TYPES[id].name,
				}))}
				value={selected}
				onChange={setSelected}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<BoatDrawing
					boat={boat}
					label={`${boat.name} sa strane i odozgo, pramac desno`}
				/>

				<StatusBox className="text-[0.9rem] leading-relaxed">
					<p className="font-serif text-lg">{boat.name}</p>
					<p>{boat.hint}</p>
					<p className="mt-1 text-ink/70">{boat.feel}</p>
					<p className="mt-3 text-[0.8rem] text-ink/70">
						Crteži su okvirni, da vidiš oblik trupa, a ne točne mjere.
					</p>
				</StatusBox>
			</div>
		</div>
	);
}
