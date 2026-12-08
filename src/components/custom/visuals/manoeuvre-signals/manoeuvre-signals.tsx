import { useState } from "react";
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
	const [asked, setAsked] = useState<PassSide>(side);
	const [reply, setReply] = useState<AheadAnswer>(answer);

	if (hideAnswer) {
		return <PassingScene side={asked} answer={reply} hideAnswer />;
	}

	const ask = ASK_SIGNALS[asked];
	const answered = AHEAD_REPLIES[reply];

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<p className="text-[0.85rem] font-medium">Plovilo straga pita</p>
				<OptionButtons
					label="Signal plovila straga"
					options={PASS_SIDES.map((id) => ({
						value: id,
						label: ASK_SIGNALS[id].buttonLabel,
					}))}
					value={asked}
					onChange={setAsked}
				/>
				<p className="pt-2 text-[0.85rem] font-medium">
					Plovilo ispred odgovara
				</p>
				<OptionButtons
					label="Odgovor plovila ispred"
					options={AHEAD_ANSWERS.map((id) => ({
						value: id,
						label: AHEAD_REPLIES[id].buttonLabel,
					}))}
					value={reply}
					onChange={setReply}
				/>
			</div>

			<PassingScene side={asked} answer={reply} hideAnswer={false} />

			<StatusBox as="dl" className="space-y-3 text-[0.9rem] leading-relaxed">
				<div>
					<dt className="flex items-center gap-3 font-medium">
						Straga <SignalMarks marks={ask.marks} />
					</dt>
					<dd>{ask.meaning}</dd>
				</div>
				<div>
					<dt className="flex items-center gap-3 font-medium">
						Ispred <SignalMarks marks={answered.marks} />
					</dt>
					<dd>{answered.meaning}</dd>
				</div>
			</StatusBox>

			<p className="text-[0.8rem] text-ink/70">
				Crtica je dugi signal (4 do 6 sekundi), točka kratki (oko 1 sekundu).
			</p>
		</div>
	);
}
