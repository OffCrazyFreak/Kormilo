import { useState } from "react";
import BilgeSection from "@/components/custom/visuals/bilge-ventilation/bilge-section";
import {
	BILGE_NOTE,
	BILGE_STEPS,
} from "@/components/custom/visuals/bilge-ventilation/bilge-steps";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IBilgeVentilationProps {
	/** Set by the frame before the learner answers: only the section drawing, with no ventilator, names or steps. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IBilgeVentilationProps {
	return { hideAnswer: readBoolean(props, "hideAnswer") };
}

const STEP_OPTIONS = BILGE_STEPS.map((step, index) => ({
	value: String(index),
	label: `${index + 1}. ${step.label}`,
}));

export default function BilgeVentilation({
	hideAnswer = false,
}: IBilgeVentilationProps) {
	const [index, setIndex] = useState(0);
	const step = BILGE_STEPS[index] ?? BILGE_STEPS[0];

	if (hideAnswer || !step) {
		return (
			<div className="mx-auto max-w-2xl">
				<BilgeSection
					label="Bočni presjek prostora motora s benzinskim motorom i dnom brodice."
					vapour
					blowerOn={false}
					safe={false}
					drawingOnly
				/>
			</div>
		);
	}

	return (
		<div className="mx-auto max-w-2xl space-y-4">
			<BilgeSection
				label={`Bočni presjek prostora motora, korak ${index + 1} od ${BILGE_STEPS.length}: ${step.text}`}
				vapour={step.vapour}
				blowerOn={step.blowerOn}
				safe={step.engineMayStart}
				drawingOnly={false}
			/>

			<StatusBox className="min-h-24" aria-live="polite">
				<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
					Korak {index + 1} od {BILGE_STEPS.length}
				</p>
				<p className="mt-1 text-[0.92rem] leading-relaxed">{step.text}</p>
			</StatusBox>

			<div className="flex items-start gap-2">
				<OptionButtons
					className="flex-1"
					label="Koraci prije paljenja motora"
					options={STEP_OPTIONS}
					value={String(index)}
					onChange={(value) => setIndex(Number(value))}
				/>
				<ResetButton onReset={() => setIndex(0)} disabled={index === 0} />
			</div>

			<p className="text-[0.82rem] text-ink/70">{BILGE_NOTE}</p>
		</div>
	);
}
