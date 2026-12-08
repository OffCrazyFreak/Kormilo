import { useState } from "react";
import { useTranslations } from "use-intl";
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

export default function AdriaticCurrent({
	hideAnswer = false,
}: IAdriaticCurrentProps) {
	const [index, setIndex] = useState(0);
	const step = CURRENT_STEPS[index] ?? CURRENT_STEPS[0];
	const t = useTranslations("visuals.adriatic-current");

	if (hideAnswer || !step) {
		return <CurrentMap label={t("hiddenMapLabel")} showNames={false} />;
	}

	const position = { step: index + 1, total: CURRENT_STEPS.length };
	const text = t(`steps.${step.id}.text`);
	const options = CURRENT_STEPS.map(({ id }, number) => ({
		value: String(number),
		label: t("stepOption", {
			number: number + 1,
			label: t(`steps.${id}.label`),
		}),
	}));

	return (
		<div className="mx-auto max-w-md space-y-4">
			<CurrentMap
				label={t("mapLabel", { ...position, text })}
				active={step.leg}
				showNames
			/>

			<StatusBox className="min-h-24" aria-live="polite">
				<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
					{t("stepCounter", position)}
				</p>
				<p className="mt-1 text-[0.92rem] leading-relaxed">{text}</p>
			</StatusBox>

			<div className="flex items-start gap-2">
				<OptionButtons
					className="flex-1"
					label={t("stepGroup")}
					options={options}
					value={String(index)}
					onChange={(value) => setIndex(Number(value))}
				/>
				<ResetButton onReset={() => setIndex(0)} disabled={index === 0} />
			</div>
		</div>
	);
}
