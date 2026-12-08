import { useState } from "react";
import { useTranslations } from "use-intl";
import ScaleSheet from "@/components/custom/visuals/chart-scale/scale-sheet";
import {
	AREA_M,
	denominator,
	formatLength,
	formatNumber,
	metresPerCm,
	SCALE_IDS,
	type ScaleId,
	SHEET_CM,
	scaleLabel,
	sheetCoverageM,
} from "@/components/custom/visuals/chart-scale/scales";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IChartScaleProps {
	/** Scale to start on. */
	scale?: ScaleId;
	/** Question media: the sheet with the square drawn to scale, with no scale, numbers or buttons. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IChartScaleProps {
	return {
		scale: readOption(props, "scale", SCALE_IDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function ChartScale({
	scale = "100000",
	hideAnswer = false,
}: IChartScaleProps) {
	const t = useTranslations("visuals.chart-scale");
	const [selected, setSelected] = useState<ScaleId>(scale);

	if (hideAnswer) {
		return (
			<ScaleSheet scale={scale} showLabels={false} label={t("hiddenLabel")} />
		);
	}

	const perCm = formatLength(metresPerCm(selected));
	const coverage = formatLength(sheetCoverageM(selected));

	return (
		<div className="space-y-4">
			<OptionButtons
				label={t("scaleLabel")}
				options={SCALE_IDS.map((id) => ({ value: id, label: scaleLabel(id) }))}
				value={selected}
				onChange={setSelected}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<ScaleSheet
					scale={selected}
					showLabels
					label={t("sheetLabel", {
						size: SHEET_CM,
						scale: scaleLabel(selected),
						perCm,
						area: formatLength(AREA_M),
					})}
				/>

				<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
					<p className="font-serif text-2xl">{t("perCm", { perCm })}</p>
					<p>
						{t("meaning", {
							scale: scaleLabel(selected),
							real: formatNumber(denominator(selected)),
							perCm,
						})}
					</p>
					<p>
						{t("coverage", {
							size: SHEET_CM,
							coverage,
							area: formatLength(AREA_M),
						})}
					</p>
					<p className="font-medium">{t("rule")}</p>
				</StatusBox>
			</div>
		</div>
	);
}
