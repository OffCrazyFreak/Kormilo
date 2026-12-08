import { useState } from "react";
import DimensionDrawing from "@/components/custom/visuals/boat-dimensions/dimension-drawing";
import {
	DIMENSION_IDS,
	DIMENSIONS,
	type DimensionId,
} from "@/components/custom/visuals/boat-dimensions/dimensions";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IBoatDimensionsProps {
	dimension?: DimensionId;
	/** Question media: only the arrows, with no names or explanation. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IBoatDimensionsProps {
	return {
		dimension: readOption(props, "dimension", DIMENSION_IDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function BoatDimensions({
	dimension,
	hideAnswer = false,
}: IBoatDimensionsProps) {
	const [selected, setSelected] = useState<DimensionId | undefined>(dimension);
	const info = selected ? DIMENSIONS[selected] : undefined;

	if (hideAnswer) {
		return (
			<DimensionDrawing
				focus={dimension}
				showLabels={false}
				label="Brodica sa strane i odozgo sa strelicama za mjere"
			/>
		);
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label="Mjera brodice"
				options={DIMENSION_IDS.map((id) => ({
					value: id,
					label: DIMENSIONS[id].name,
				}))}
				value={selected}
				onChange={setSelected}
				onDeselect={() => setSelected(undefined)}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<DimensionDrawing
					focus={selected}
					showLabels
					label="Brodica sa strane i odozgo: duljina, širina, visina i gaz"
				/>

				<StatusBox className="text-[0.9rem] leading-relaxed">
					{info ? (
						<>
							<p className="font-serif text-lg">{info.name}</p>
							<p>{info.meaning}</p>
						</>
					) : (
						<>
							<p className="font-serif text-lg">Četiri mjere brodice</p>
							<p>Dodirni mjeru da vidiš što točno mjeri.</p>
						</>
					)}
					<p className="mt-3 text-[0.8rem] text-ink/70">
						Crtež je okviran, da vidiš gdje se koja mjera uzima.
					</p>
				</StatusBox>
			</div>
		</div>
	);
}
