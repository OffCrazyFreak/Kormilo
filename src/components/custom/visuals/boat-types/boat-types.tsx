import { useState } from "react";
import { useTranslations } from "use-intl";
import BoatDrawing from "@/components/custom/visuals/boat-types/boat-drawing";
import {
	BOAT_TYPE_IDS,
	BOAT_TYPES,
	type BoatTypeId,
} from "@/components/custom/visuals/boat-types/boat-shapes";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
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
	const t = useTranslations("visuals.boat-types");
	const [selected, setSelected] = useState<BoatTypeId>(type ?? "gajeta");
	const boat = BOAT_TYPES[selected];
	const name = t(`boats.${selected}.name`);

	if (hideAnswer) {
		return <BoatDrawing boat={boat} label={t("hiddenLabel")} />;
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label={t("typeLabel")}
				options={BOAT_TYPE_IDS.map((id) => ({
					value: id,
					label: t(`boats.${id}.name`),
				}))}
				value={selected}
				onChange={setSelected}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<Stage
					label={t("drawingLabel", { name })}
					model={{ id: "boat-types", kind: selected }}
				>
					<BoatDrawing boat={boat} label={t("drawingLabel", { name })} />
				</Stage>

				<StatusBox className="text-[0.9rem] leading-relaxed">
					<p className="font-serif text-lg">{name}</p>
					<p>{t(`boats.${selected}.hint`)}</p>
					<p className="mt-1 text-ink/70">{t(`boats.${selected}.feel`)}</p>
					<p className="mt-3 text-[0.8rem] text-ink/70">{t("footnote")}</p>
				</StatusBox>
			</div>
		</div>
	);
}
