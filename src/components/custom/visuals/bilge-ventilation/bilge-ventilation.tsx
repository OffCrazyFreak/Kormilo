import { useState } from "react";
import { useTranslations } from "use-intl";
import BilgeSection from "@/components/custom/visuals/bilge-ventilation/bilge-section";
import { BILGE_STEPS } from "@/components/custom/visuals/bilge-ventilation/bilge-steps";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import PlayToggle from "../shared/play-toggle";
import { useAutoplay } from "../shared/use-autoplay";

interface IBilgeVentilationProps {
	/** Set by the frame before the learner answers: only the section drawing, with no ventilator, names or steps. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IBilgeVentilationProps {
	return { hideAnswer: readBoolean(props, "hideAnswer") };
}

export default function BilgeVentilation({
	hideAnswer = false,
}: IBilgeVentilationProps) {
	const t = useTranslations("visuals.bilge-ventilation");
	const [playing, setPlaying] = useAutoplay();
	const [index, setIndex] = useState(0);
	const step = BILGE_STEPS[index] ?? BILGE_STEPS[0];

	if (hideAnswer || !step) {
		return (
			<div className="mx-auto max-w-2xl">
				<BilgeSection
					label={t("drawingLabel")}
					vapour
					blowerOn={false}
					playing={false}
					safe={false}
					drawingOnly
				/>
			</div>
		);
	}

	const progress = { number: index + 1, total: BILGE_STEPS.length };
	const stepText = t(`steps.${step.id}.text`);

	return (
		<div className="mx-auto max-w-2xl space-y-4">
			<BilgeSection
				label={t("stepDrawingLabel", { ...progress, step: stepText })}
				vapour={step.vapour}
				blowerOn={step.blowerOn}
				playing={playing}
				safe={step.engineMayStart}
				drawingOnly={false}
			/>

			{step.blowerOn && (
				<PlayToggle
					playing={playing}
					tone="night"
					onToggle={() => setPlaying(!playing)}
				/>
			)}
			<StatusBox className="min-h-24" aria-live="polite">
				<p className="font-mono text-[0.72rem] tracking-[0.14em] text-[#ffbd76] uppercase">
					{t("progress", progress)}
				</p>
				<p className="mt-1 text-[0.92rem] leading-relaxed">{stepText}</p>
			</StatusBox>

			<div className="flex items-start gap-2">
				<OptionButtons
					tone="night"
					className="flex-1"
					label={t("pickerLabel")}
					options={BILGE_STEPS.map(({ id }, position) => ({
						value: String(position),
						label: `${position + 1}. ${t(`steps.${id}.label`)}`,
					}))}
					value={String(index)}
					onChange={(value) => setIndex(Number(value))}
				/>
				<ResetButton onReset={() => setIndex(0)} disabled={index === 0} />
			</div>

			<p className="text-[0.82rem] text-ink/70">{t("note")}</p>
		</div>
	);
}
