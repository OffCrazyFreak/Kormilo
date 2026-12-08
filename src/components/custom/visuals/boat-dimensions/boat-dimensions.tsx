import { useState } from "react";
import { useTranslations } from "use-intl";
import DimensionDrawing from "@/components/custom/visuals/boat-dimensions/dimension-drawing";
import {
	DIMENSION_IDS,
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
	const t = useTranslations("visuals.boat-dimensions");

	if (hideAnswer) {
		return (
			<DimensionDrawing
				focus={dimension}
				showLabels={false}
				label={t("hiddenDrawingLabel")}
			/>
		);
	}

	return (
		<div className="space-y-4">
			<OptionButtons
				label={t("dimensionGroup")}
				options={DIMENSION_IDS.map((id) => ({
					value: id,
					label: t(`dimensions.${id}.name`),
				}))}
				value={selected}
				onChange={setSelected}
				onDeselect={() => setSelected(undefined)}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<DimensionDrawing
					focus={selected}
					showLabels
					label={t("drawingLabel")}
				/>

				<StatusBox className="text-[0.9rem] leading-relaxed">
					{selected ? (
						<>
							<p className="font-serif text-lg">
								{t(`dimensions.${selected}.name`)}
							</p>
							<p>{t(`dimensions.${selected}.meaning`)}</p>
						</>
					) : (
						<>
							<p className="font-serif text-lg">{t("overviewTitle")}</p>
							<p>{t("overviewHint")}</p>
						</>
					)}
					<p className="mt-3 text-[0.8rem] text-ink/70">{t("drawingNote")}</p>
				</StatusBox>
			</div>
		</div>
	);
}
