import { useState } from "react";
import { useTranslations } from "use-intl";
import FuelDockDrawing from "@/components/custom/visuals/fuelling-order/fuel-dock-drawing";
import FuellingBoard from "@/components/custom/visuals/fuelling-order/fuelling-board";
import FuellingPool from "@/components/custom/visuals/fuelling-order/fuelling-pool";
import {
	FUELLING_STEPS,
	SHUFFLED_ORDER,
} from "@/components/custom/visuals/fuelling-order/fuelling-steps";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IFuellingOrderProps {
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
	const t = useTranslations("visuals.fuelling-order");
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
			<FuelDockDrawing placed={placed} />
			<FuellingBoard placed={placed} />

			<ol className="grid list-none gap-2 p-0" aria-label={t("placedLabel")}>
				{FUELLING_STEPS.slice(0, placed).map((step, index) => (
					<li
						key={step}
						className="flex gap-2 rounded-xl bg-tint px-3 py-2 text-[0.92rem] leading-snug"
					>
						<span className="min-w-7 shrink-0 whitespace-nowrap font-mono font-semibold text-ocean">
							{index + 1}.
						</span>
						<span>{t(`steps.${step}.text`)}</span>
					</li>
				))}
			</ol>

			<div aria-live="polite">
				{miss && wrongStep && (
					<p className="rounded-xl bg-[#e0322b]/10 p-3 text-[0.9rem] leading-relaxed">
						{t.rich("miss", {
							number: placed + 1,
							step: t(`steps.${wrongStep}.text`),
							why: t(`steps.${wrongStep}.why`),
							b: (chunks) => <strong>{chunks}</strong>,
						})}
					</p>
				)}

				{done && (
					<StatusBox as="p" className="text-[0.92rem] leading-relaxed">
						{t("done", { mistakes })}
					</StatusBox>
				)}
			</div>

			{!done && (
				<div className="space-y-2">
					<p className="text-[0.85rem] text-ink/75">
						{t("prompt", { number: placed + 1, total })}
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

			<ResetButton
				label={t("restart")}
				onReset={restart}
				disabled={placed === 0 && mistakes === 0}
			/>
		</div>
	);
}
