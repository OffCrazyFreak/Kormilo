import { useState } from "react";
import { CURRENT_STEPS } from "@/components/custom/visuals/adriatic-current/current-legs";
import CurrentMap from "@/components/custom/visuals/adriatic-current/current-map";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IAdriaticCurrentProps {
	/** Set by the frame before the learner answers: outline and arrows only, with no labels, steps or text. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IAdriaticCurrentProps {
	return { hideAnswer: readBoolean(props, "hideAnswer") };
}

const STEP_OPTIONS = CURRENT_STEPS.map((step, index) => ({
	value: String(index),
	label: `${index + 1}. ${step.label}`,
}));

export default function AdriaticCurrent({
	hideAnswer = false,
}: IAdriaticCurrentProps) {
	const [index, setIndex] = useState(0);
	const step = CURRENT_STEPS[index] ?? CURRENT_STEPS[0];

	if (hideAnswer || !step) {
		return (
			<CurrentMap
				label="Obris Jadrana sa strelicama morske struje."
				showNames={false}
			/>
		);
	}

	return (
		<div className="mx-auto max-w-md space-y-4">
			<CurrentMap
				label={`Jadran sa strujom, korak ${index + 1} od ${CURRENT_STEPS.length}: ${step.text}`}
				active={step.leg}
				showNames
			/>

			<StatusBox className="min-h-24" aria-live="polite">
				<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
					Korak {index + 1} od {CURRENT_STEPS.length}
				</p>
				<p className="mt-1 text-[0.92rem] leading-relaxed">{step.text}</p>
			</StatusBox>

			<div className="flex items-start gap-2">
				<OptionButtons
					className="flex-1"
					label="Dionice struje"
					options={STEP_OPTIONS}
					value={String(index)}
					onChange={(value) => setIndex(Number(value))}
				/>
				<ResetButton onReset={() => setIndex(0)} disabled={index === 0} />
			</div>
		</div>
	);
}
