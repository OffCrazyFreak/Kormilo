import { useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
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
import LabelledSlider from "../shared/labelled-slider";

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
	const [selected, setSelected] = useState<DimensionId>(dimension ?? "duljina");
	const [opacity, setOpacity] = useState(21);
	const format = useFormatter();
	const t = useTranslations("visuals.boat-dimensions");

	if (hideAnswer && !dimension) {
		return (
			<div className="grid grid-cols-2 gap-1">
				{DIMENSION_IDS.map((id) => (
					<DimensionDrawing
						key={id}
						focus={id}
						showLabels={false}
						label={t("hiddenDrawingLabel")}
					/>
				))}
			</div>
		);
	}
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
			<DimensionDrawing
				focus={selected}
				showLabels
				opacity={opacity / 100}
				label={t("drawingLabel")}
			/>
			{(selected === "gaz" || selected === "visina") && (
				<div className="flex flex-wrap gap-3 text-sm">
					<span className="flex items-center gap-2">
						<span className="h-0.5 w-6 bg-[#55ffff]" />
						{t("waterline")}
					</span>
					<span className="flex items-center gap-2">
						<span className="h-0.5 w-6 bg-white" />
						{t("keel")}
					</span>
				</div>
			)}
			<OptionButtons
				tone="night"
				label={t("dimensionGroup")}
				options={DIMENSION_IDS.map((id) => ({
					value: id,
					label: t(`dimensions.${id}.name`),
				}))}
				value={selected}
				onChange={setSelected}
			/>
			<LabelledSlider
				label={t("opacity")}
				value={opacity}
				min={0}
				max={70}
				display={format.number(opacity / 100, { style: "percent" })}
				onChange={setOpacity}
			/>
			<StatusBox className="text-sm leading-relaxed">
				<p>{t(`dimensions.${selected}.meaning`)}</p>
				<p className="mt-2 text-ink/75">{t("drawingNote")}</p>
			</StatusBox>
		</div>
	);
}
