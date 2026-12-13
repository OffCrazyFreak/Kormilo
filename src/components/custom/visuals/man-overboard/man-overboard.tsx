import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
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

export default function ManOverboard({
	side: initialSide = "desno",
	hideAnswer = false,
}: IManOverboardProps) {
	const t = useTranslations("visuals.man-overboard");
	const [side, setSide] = useState<FallSide>(initialSide);
	const [index, setIndex] = useState(0);
	const step = stepAt(side, index);
	const stepText = t(`steps.${step.id}`);
	const progress = { number: index + 1, total: STEP_COUNT };
	const label = hideAnswer
		? t("scene.hiddenLabel", progress)
		: t("scene.label", { ...progress, side, step: stepText });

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
						label={t("sidePickerLabel")}
						options={FALL_SIDES.map((value) => ({
							value,
							label: t("sideOption", { side: value }),
						}))}
						value={side}
						onChange={setSide}
						disabled={index > 0}
					/>
				)}

				<StatusBox className="min-h-20" aria-live="polite">
					<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
						{t("progress", progress)}
					</p>
					{!hideAnswer && (
						<>
							<p className="mt-1 text-[0.92rem] leading-relaxed">{stepText}</p>
							{index === 0 && (
								<p className="mt-1 text-[0.85rem] text-ink/75">
									{t("helmHint", { side })}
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
						className="inline-flex min-h-11 items-center gap-1 rounded-full border border-ink/20 px-3 text-[0.85rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						<ChevronLeft className="size-4" aria-hidden /> {t("back")}
					</button>
					<button
						type="button"
						onClick={() => setIndex(index + 1)}
						disabled={index === STEP_COUNT - 1}
						className="inline-flex min-h-11 items-center gap-1 rounded-full bg-brand px-4 text-[0.85rem] font-semibold text-white focus-visible:outline-hidden hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40"
					>
						{t("next")} <ChevronRight className="size-4" aria-hidden />
					</button>
					<ResetButton onReset={() => setIndex(0)} disabled={index === 0} />
				</div>
			</div>
		</div>
	);
}
