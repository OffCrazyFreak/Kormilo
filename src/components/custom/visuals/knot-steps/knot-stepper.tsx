import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import KnotDrawing from "@/components/custom/visuals/knot-steps/knot-drawing";
import {
	KNOTS,
	type KnotId,
} from "@/components/custom/visuals/knot-steps/knots";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IKnotStepperProps {
	knot: KnotId;
	/** For questions: hides the name, the use and the captions that would give the answer away. */
	hideName: boolean;
}

export default function KnotStepper({ knot, hideName }: IKnotStepperProps) {
	const t = useTranslations("visuals.knot-steps");
	const startStep = hideName ? KNOTS[knot].steps.length - 1 : 0;
	const [step, setStep] = useState(startStep);
	const info = KNOTS[knot];
	const total = info.steps.length;
	const current = info.steps[step];
	const caption = current ? t(`captions.${current.caption}`) : "";
	const position = { step: step + 1, total };

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-center">
			<KnotDrawing
				knot={knot}
				step={step}
				label={
					hideName
						? t("hiddenDrawingLabel", position)
						: t("drawingLabel", {
								...position,
								name: t(`names.${knot}`),
								caption,
							})
				}
			/>

			<div className="space-y-3">
				{!hideName && (
					<div>
						<p className="font-serif text-xl">{t(`names.${knot}`)}</p>
						<p className="text-[0.9rem] text-ink/75">{t(`uses.${knot}`)}</p>
					</div>
				)}

				<StatusBox className="min-h-20" aria-live="polite">
					<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
						{t("stepCount", position)}
					</p>
					{!hideName && (
						<p className="mt-1 text-[0.92rem] leading-relaxed">{caption}</p>
					)}
				</StatusBox>

				{!hideName && info.mnemonic && (
					<p className="text-[0.85rem] italic text-ink/75">
						{t(`mnemonics.${info.mnemonic}`)}
					</p>
				)}

				<div className="flex gap-2">
					<button
						type="button"
						onClick={() => setStep(step - 1)}
						disabled={step === 0}
						className="inline-flex min-h-11 items-center gap-1 rounded-full border border-ink/20 px-3 text-[0.85rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						<ChevronLeft className="size-4" aria-hidden /> {t("back")}
					</button>
					<button
						type="button"
						onClick={() => setStep(step + 1)}
						disabled={step === total - 1}
						className="inline-flex min-h-11 items-center gap-1 rounded-full bg-brand px-4 text-[0.85rem] font-semibold text-white focus-visible:outline-hidden hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						{t("next")} <ChevronRight className="size-4" aria-hidden />
					</button>
					<ResetButton
						onReset={() => setStep(startStep)}
						disabled={step === startStep}
					/>
				</div>
			</div>
		</div>
	);
}
