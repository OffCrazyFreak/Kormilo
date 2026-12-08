import { useState } from "react";
import FixFigure from "@/components/custom/visuals/bearing-fix/fix-figure";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";

const STEPS = [
	"Na karti su svjetionik i zvonik, a s brodice vidiš oba.",
	"U istom trenutku izmjeriš azimut na svjetionik: 040°. Ucrtaš crtu od svjetionika prema moru, u suprotnom smjeru (220°). Negdje si na toj crti.",
	"Izmjeriš i zvonik: 310°. Crtu od zvonika ucrtaš prema moru, u smjeru 130°. I na njoj si.",
	"Na obje crte si samo tamo gdje se sijeku. Tu si.",
] as const;

const LAST_STEP = STEPS.length - 1;

const BUTTON =
	"min-h-11 rounded-full px-4 text-[0.9rem] font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60";

/** Simultaneous bearings: draw one line per object, the position is where they cross. */
export default function FixMode() {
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
					KORAK {step + 1} OD {STEPS.length}
				</p>
				<p
					className="min-h-[4.5rem] text-[0.95rem] leading-snug"
					aria-live="polite"
				>
					{STEPS[step]}
				</p>

				<div className="flex flex-wrap gap-2">
					<button
						type="button"
						onClick={() => setStep(step - 1)}
						disabled={step === 0}
						className={`${BUTTON} border border-ink/15 bg-paper text-ink enabled:hover:border-[#00aef3] disabled:opacity-40`}
					>
						Natrag
					</button>
					<button
						type="button"
						onClick={() => setStep(step < LAST_STEP ? step + 1 : 0)}
						className={`${BUTTON} bg-brand px-5 text-white hover:bg-[#0a63b0]`}
					>
						{step < LAST_STEP ? "Dalje" : "Ponovi"}
					</button>
					<ResetButton onReset={() => setStep(0)} disabled={step === 0} />
				</div>

				<StatusBox as="p" className="text-[0.85rem] leading-snug">
					Kompasni azimut prvo ispravi za devijaciju i varijaciju, pa crtaj.
					Najbolje je kad se crte sijeku blizu pravog kuta, kao ovdje.
				</StatusBox>
			</div>
		</div>
	);
}
