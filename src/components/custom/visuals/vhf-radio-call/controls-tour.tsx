import { useState } from "react";
import { useTranslations } from "use-intl";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	CONTROL_IDS,
	type ControlId,
} from "@/components/custom/visuals/vhf-radio-call/radio-controls";
import RadioFace, {
	type IRadioState,
} from "@/components/custom/visuals/vhf-radio-call/radio-face";

const INITIAL: IRadioState = {
	on: true,
	channel: 16,
	power: "25 W",
	squelch: 3,
	dualWatch: false,
	dim: false,
	transmitting: false,
};

/** Press any control, or step through them in order, and read what it does. */
export default function ControlsTour() {
	const t = useTranslations("visuals.vhf-radio-call");
	const [radio, setRadio] = useState(INITIAL);
	const [control, setControl] = useState<ControlId>("volume");
	const index = CONTROL_IDS.indexOf(control);
	const squelchTooHigh = control === "squelch" && radio.squelch >= 9;

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-start">
			<RadioFace
				state={radio}
				highlight={control}
				onControl={setControl}
				onChange={setRadio}
			/>

			<StatusBox className="space-y-3" aria-live="polite">
				<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
					{t("tour.position", {
						current: index + 1,
						total: CONTROL_IDS.length,
					})}
				</p>
				<p className="font-serif text-lg">{t(`controls.${control}.name`)}</p>
				<p className="text-[0.92rem] leading-relaxed">
					{t(`controls.${control}.what`)}
				</p>
				{squelchTooHigh && (
					<p className="text-[0.9rem] font-semibold text-[#b02a22] dark:text-red-300">
						{t("tour.squelchWarning")}
					</p>
				)}
				<div className="flex gap-2">
					<button
						type="button"
						onClick={() =>
							setControl(
								CONTROL_IDS[
									(index - 1 + CONTROL_IDS.length) % CONTROL_IDS.length
								] ?? "volume",
							)
						}
						className="min-h-11 rounded-full border border-ink/20 px-4 text-[0.85rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
					>
						{t("tour.previous")}
					</button>
					<button
						type="button"
						onClick={() =>
							setControl(
								CONTROL_IDS[(index + 1) % CONTROL_IDS.length] ?? "volume",
							)
						}
						className="min-h-11 rounded-full bg-brand px-4 text-[0.85rem] font-semibold text-white focus-visible:outline-hidden hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
					>
						{t("tour.next")}
					</button>
					<ResetButton
						label={t("restart")}
						onReset={() => {
							setControl("volume");
							setRadio(INITIAL);
						}}
						disabled={control === "volume" && radio === INITIAL}
					/>
				</div>
			</StatusBox>
		</div>
	);
}
