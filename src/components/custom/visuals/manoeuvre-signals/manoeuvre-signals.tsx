import { useState } from "react";
import { useTranslations } from "use-intl";
import PassingScene from "@/components/custom/visuals/manoeuvre-signals/passing-scene";
import {
	AHEAD_ANSWERS,
	AHEAD_REPLIES,
	type AheadAnswer,
	ASK_SIGNALS,
	PASS_SIDES,
	type PassSide,
} from "@/components/custom/visuals/manoeuvre-signals/passing-signals";
import SignalMarks from "@/components/custom/visuals/manoeuvre-signals/signal-marks";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IManoeuvreSignalsProps {
	side?: PassSide;
	answer?: AheadAnswer;
	/** Question media: only the channel and the two vessels, with no track, side or signal meaning. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IManoeuvreSignalsProps {
	return {
		side: readOption(props, "side", PASS_SIDES),
		answer: readOption(props, "answer", AHEAD_ANSWERS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function ManoeuvreSignals({
	side = "starboard",
	answer = "agree",
	hideAnswer = false,
}: IManoeuvreSignalsProps) {
	const t = useTranslations("visuals.manoeuvre-signals");
	const [asked, setAsked] = useState<PassSide>(side);
	const [reply, setReply] = useState<AheadAnswer>(answer);

	if (hideAnswer) {
		return <PassingScene side={asked} answer={reply} hideAnswer />;
	}

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<p className="text-[0.85rem] font-medium">{t("askHeading")}</p>
				<OptionButtons
					label={t("askLabel")}
					options={PASS_SIDES.map((id) => ({
						value: id,
						label: t(`ask.${id}.button`),
					}))}
					value={asked}
					onChange={setAsked}
				/>
				<p className="pt-2 text-[0.85rem] font-medium">{t("replyHeading")}</p>
				<OptionButtons
					label={t("replyLabel")}
					options={AHEAD_ANSWERS.map((id) => ({
						value: id,
						label: t(`replies.${id}.button`),
					}))}
					value={reply}
					onChange={setReply}
				/>
			</div>

			<PassingScene side={asked} answer={reply} hideAnswer={false} />

			<StatusBox as="dl" className="space-y-3 text-[0.9rem] leading-relaxed">
				<div>
					<dt className="flex items-center gap-3 font-medium">
						{t("astern")} <SignalMarks marks={ASK_SIGNALS[asked]} />
					</dt>
					<dd>{t(`ask.${asked}.meaning`)}</dd>
				</div>
				<div>
					<dt className="flex items-center gap-3 font-medium">
						{t("ahead")} <SignalMarks marks={AHEAD_REPLIES[reply]} />
					</dt>
					<dd>{t(`replies.${reply}.meaning`)}</dd>
				</div>
			</StatusBox>

			<p className="text-[0.8rem] text-ink/70">{t("marksNote")}</p>
		</div>
	);
}
