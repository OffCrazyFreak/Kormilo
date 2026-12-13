import { useState } from "react";
import { useTranslations } from "use-intl";
import FixFigure from "@/components/custom/visuals/bearing-fix/fix-figure";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";

const STEPS = ["marks", "lighthouse", "church", "cross"] as const;

const LAST_STEP = STEPS.length - 1;

const BUTTON =
	"min-h-11 rounded-full px-4 text-[0.9rem] font-semibold focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60";

/** Simultaneous bearings: draw one line per object, the position is where they cross. */
export default function FixMode() {
	const t = useTranslations("visuals.bearing-fix.fix");
	const [step, setStep] = useState(0);

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-start">
			<FixFigure
				lines={Math.min(step, 2)}
				showPosition={step === LAST_STEP}
				showLabels
			/>

			<div className="space-y-3">
				<p className="mb-1 font-mono text-[0.72rem] tracking-[0.18em] text-ocean">
					{t("stepCounter", { current: step + 1, total: STEPS.length })}
				</p>
				<p
					className="min-h-[4.5rem] text-[0.95rem] leading-snug"
					aria-live="polite"
				>
					{t(`steps.${STEPS[step] ?? "marks"}`)}
				</p>

				<div className="flex flex-wrap gap-2">
					<button
						type="button"
						onClick={() => setStep(step - 1)}
						disabled={step === 0}
						className={`${BUTTON} border border-ink/15 bg-paper text-ink enabled:hover:border-[#00aef3] disabled:opacity-40`}
					>
						{t("back")}
					</button>
					<button
						type="button"
						onClick={() => setStep(step < LAST_STEP ? step + 1 : 0)}
						className={`${BUTTON} bg-brand px-5 text-white hover:bg-[#0a63b0]`}
					>
						{step < LAST_STEP ? t("next") : t("repeat")}
					</button>
					<ResetButton onReset={() => setStep(0)} disabled={step === 0} />
				</div>

				<StatusBox as="p" className="text-[0.85rem] leading-snug">
					{t("note")}
				</StatusBox>
			</div>
		</div>
	);
}
