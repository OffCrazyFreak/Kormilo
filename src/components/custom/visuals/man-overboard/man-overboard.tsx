import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import MobScene from "@/components/custom/visuals/man-overboard/mob-scene";
import {
	FALL_SIDES,
	type FallSide,
	STEP_COUNT,
	stepAt,
} from "@/components/custom/visuals/man-overboard/mob-steps";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IManOverboardProps {
	side?: FallSide;
	/** For questions: only the track and the positions, no step text. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IManOverboardProps {
	return {
		side: readOption(props, "side", FALL_SIDES),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

const SIDE_OPTIONS = [
	{ value: "desno", label: "Pala je s desnog boka" },
	{ value: "lijevo", label: "Pala je s lijevog boka" },
] as const;

const HELM_HINT: Record<FallSide, string> = {
	desno:
		"Pala je s desnog boka, pa kormilo ide do kraja udesno. Krma i vijak se odmiču od osobe.",
	lijevo:
		"Pala je s lijevog boka, pa kormilo ide do kraja ulijevo. Krma i vijak se odmiču od osobe.",
};

export default function ManOverboard({
	side: initialSide = "desno",
	hideAnswer = false,
}: IManOverboardProps) {
	const [side, setSide] = useState<FallSide>(initialSide);
	const [index, setIndex] = useState(0);
	const step = stepAt(side, index);
	const sideName = side === "desno" ? "desnog" : "lijevog";
	const label = hideAnswer
		? `Brodica i osoba u moru, korak ${index + 1} od ${STEP_COUNT}`
		: `Osoba je pala s ${sideName} boka. Korak ${index + 1} od ${STEP_COUNT}: ${step.text}`;

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-center">
			<MobScene
				side={side}
				step={step}
				label={label}
				showLabels={!hideAnswer}
			/>

			<div className="space-y-3">
				{!hideAnswer && (
					<OptionButtons
						label="Na koju je stranu osoba pala"
						options={SIDE_OPTIONS}
						value={side}
						onChange={setSide}
					/>
				)}

				<StatusBox className="min-h-20" aria-live="polite">
					<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
						Korak {index + 1} od {STEP_COUNT}
					</p>
					{!hideAnswer && (
						<>
							<p className="mt-1 text-[0.92rem] leading-relaxed">{step.text}</p>
							{index === 0 && (
								<p className="mt-1 text-[0.85rem] text-ink/75">
									{HELM_HINT[side]}
								</p>
							)}
						</>
					)}
				</StatusBox>

				<div className="flex gap-2">
					<button
						type="button"
						onClick={() => setIndex(index - 1)}
						disabled={index === 0}
						className="inline-flex min-h-11 items-center gap-1 rounded-full border border-ink/20 px-3 text-[0.85rem] outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						<ChevronLeft className="size-4" aria-hidden /> Natrag
					</button>
					<button
						type="button"
						onClick={() => setIndex(index + 1)}
						disabled={index === STEP_COUNT - 1}
						className="inline-flex min-h-11 items-center gap-1 rounded-full bg-brand px-4 text-[0.85rem] font-semibold text-white outline-none hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						Sljedeći korak <ChevronRight className="size-4" aria-hidden />
					</button>
					<ResetButton onReset={() => setIndex(0)} disabled={index === 0} />
				</div>
			</div>
		</div>
	);
}
