import { useState } from "react";
import FuelDockDrawing from "@/components/custom/visuals/fuelling-order/fuel-dock-drawing";
import FuellingBoard from "@/components/custom/visuals/fuelling-order/fuelling-board";
import FuellingPool from "@/components/custom/visuals/fuelling-order/fuelling-pool";
import {
	FUELLING_STEPS,
	SHUFFLED_ORDER,
} from "@/components/custom/visuals/fuelling-order/fuelling-steps";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

export interface IFuellingOrderProps {
	/** Set by the frame before the learner answers: the steps show shuffled and unnumbered. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IFuellingOrderProps {
	return { hideAnswer: readBoolean(props, "hideAnswer") };
}

interface IMiss {
	tapped: number;
	key: number;
}

export default function FuellingOrder({
	hideAnswer = false,
}: IFuellingOrderProps) {
	const [placed, setPlaced] = useState(0);
	const [miss, setMiss] = useState<IMiss | undefined>();
	const [mistakes, setMistakes] = useState(0);

	if (hideAnswer) {
		return <FuelDockDrawing />;
	}

	const total = FUELLING_STEPS.length;
	const done = placed === total;
	const remaining = SHUFFLED_ORDER.filter((index) => index >= placed);
	const wrongStep = miss ? FUELLING_STEPS[placed] : undefined;

	function pick(index: number) {
		if (index === placed) {
			setPlaced(placed + 1);
			setMiss(undefined);
			return;
		}

		setMistakes(mistakes + 1);
		setMiss({ tapped: index, key: (miss?.key ?? 0) + 1 });
	}

	function restart() {
		setPlaced(0);
		setMiss(undefined);
		setMistakes(0);
	}

	return (
		<div className="space-y-4">
			<FuellingBoard placed={placed} />

			<ol className="grid list-none gap-2 p-0" aria-label="Poredano">
				{FUELLING_STEPS.slice(0, placed).map((step, index) => (
					<li
						key={step.text}
						className="flex gap-2 rounded-2xl bg-tint px-3 py-2 text-[0.92rem] leading-snug"
					>
						<span className="min-w-7 shrink-0 whitespace-nowrap font-mono font-semibold text-ocean">
							{index + 1}.
						</span>
						<span>{step.text}</span>
					</li>
				))}
			</ol>

			<div aria-live="polite">
				{miss && wrongStep && (
					<p className="rounded-2xl border border-[#e0322b]/40 bg-[#e0322b]/8 p-3 text-[0.9rem] leading-relaxed">
						Po redoslijedu lekcije sada je na redu korak {placed + 1}:{" "}
						<strong>{wrongStep.text}</strong> {wrongStep.why}
					</p>
				)}

				{done && (
					<p className="rounded-2xl bg-tint p-3 text-[0.92rem] leading-relaxed">
						{mistakes === 0
							? "Redoslijed je točan, bez pogreške."
							: `Redoslijed je točan. Pogrešnih dodira: ${mistakes}.`}
					</p>
				)}
			</div>

			{!done && (
				<div className="space-y-2">
					<p className="text-[0.85rem] text-ink/75">
						Dodirni korak koji ide sljedeći ({placed + 1} od {total}). Koraci 2
						do 7 slijede redoslijed lekcije, a bitno je da su svi gotovi prije
						točenja.
					</p>
					<FuellingPool
						remaining={remaining}
						shaken={miss?.tapped}
						shakeKey={miss?.key ?? 0}
						hint={miss ? placed : undefined}
						onPick={pick}
					/>
				</div>
			)}

			{(placed > 0 || mistakes > 0) && (
				<button
					type="button"
					onClick={restart}
					className="min-h-11 rounded-full border border-ink/20 px-4 text-[0.85rem] outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
				>
					Ispočetka
				</button>
			)}
		</div>
	);
}
