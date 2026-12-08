import { useState } from "react";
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
	const [selected, setSelected] = useState<ScaleId>(scale);

	if (hideAnswer) {
		return (
			<ScaleSheet
				scale={scale}
				showLabels={false}
				label="Isječak karte s centimetarskom mrežom, crvenim kvadratom istog dijela mora i ravnalom od 1 cm"
			/>
		);
	}

	const perCm = formatLength(metresPerCm(selected));
	const coverage = formatLength(sheetCoverageM(selected));

	return (
		<div className="space-y-4">
			<OptionButtons
				label="Mjerilo karte"
				options={SCALE_IDS.map((id) => ({ value: id, label: scaleLabel(id) }))}
				value={selected}
				onChange={setSelected}
			/>

			<div className="grid gap-4 md:grid-cols-2 md:items-center">
				<ScaleSheet
					scale={selected}
					showLabels
					label={`Isječak karte ${SHEET_CM} x ${SHEET_CM} cm u mjerilu ${scaleLabel(selected)}: 1 cm je ${perCm}, a crveni kvadrat je ${formatLength(AREA_M)} x ${formatLength(AREA_M)} mora`}
				/>

				<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
					<p className="font-serif text-2xl">1 cm = {perCm}</p>
					<p>
						{scaleLabel(selected)} znači: 1 cm na karti je{" "}
						{formatNumber(denominator(selected))} cm u prirodi, a to je {perCm}.
					</p>
					<p>
						Isječak {SHEET_CM} x {SHEET_CM} cm pokriva {coverage} x {coverage}.
						Crveni kvadrat je isti komad mora ({formatLength(AREA_M)} x{" "}
						{formatLength(AREA_M)}) na svakom mjerilu; kad je sitan kao točkica,
						označen je krugom.
					</p>
					<p className="font-medium">
						Što je broj iza dvotočke manji, karta je krupnija: pokriva manje
						područje, ali ima više detalja.
					</p>
				</StatusBox>
			</div>
		</div>
	);
}
