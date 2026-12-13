import { useState } from "react";
import { useTranslations } from "use-intl";
import DividersFigure from "@/components/custom/visuals/chart-dividers/dividers-figure";
import {
	type DividersStep,
	STEP_COUNT,
} from "@/components/custom/visuals/chart-dividers/dividers-steps";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import type { VisualProps } from "@/components/custom/visuals/shared/visual-props";

// The route and the numbers are fixed, so there is nothing to read from props.
export function fromVisualProps(_props: VisualProps | undefined): object {
	return {};
}

const LAST_STEP = STEP_COUNT - 1;

export default function ChartDividers() {
	const t = useTranslations("visuals.chart-dividers");
	const [step, setStep] = useState<DividersStep>(0);

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-start">
			<DividersFigure step={step} />

			<div className="space-y-3">
				<p className="mb-1 font-mono text-[0.72rem] tracking-[0.18em] text-ocean">
					{t("stepCount", { step: step + 1, total: STEP_COUNT })}
				</p>
				<h4 className="mb-1 font-serif text-[1.15rem] leading-snug">
					{t(`steps.${step}.title`)}
				</h4>
				<p className="min-h-[5.5rem] text-[0.95rem] leading-snug text-ink">
					{t(`steps.${step}.text`)}
				</p>

				<div className="flex flex-wrap gap-2">
					<button
						type="button"
						onClick={() => setStep((step - 1) as DividersStep)}
						disabled={step === 0}
						className="min-h-11 rounded-full border border-ink/15 bg-paper px-4 text-[0.9rem] font-semibold text-ink focus-visible:outline-hidden enabled:hover:border-[#00aef3] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						{t("back")}
					</button>
					{step < LAST_STEP ? (
						<button
							type="button"
							onClick={() => setStep((step + 1) as DividersStep)}
							className="min-h-11 rounded-full bg-brand px-5 text-[0.9rem] font-semibold text-white focus-visible:outline-hidden hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
						>
							{t("next")}
						</button>
					) : (
						<button
							type="button"
							onClick={() => setStep(0)}
							className="min-h-11 rounded-full bg-brand px-5 text-[0.9rem] font-semibold text-white focus-visible:outline-hidden hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
						>
							{t("repeat")}
						</button>
					)}
					<ResetButton onReset={() => setStep(0)} disabled={step === 0} />
				</div>

				<StatusBox as="p" className="text-[0.85rem] leading-snug text-ink">
					{t("scaleNote")}
				</StatusBox>
			</div>
		</div>
	);
}
