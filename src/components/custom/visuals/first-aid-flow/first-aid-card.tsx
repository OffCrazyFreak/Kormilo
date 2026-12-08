import { useState } from "react";
import {
	AED_NOTE,
	CARDS,
	DROWNING_FIRST,
	type FlowStep,
} from "@/components/custom/visuals/first-aid-flow/first-aid-steps";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IFirstAidCardProps {
	step: FlowStep;
}

const CASUALTIES = [
	{ value: "adult", label: "Na suhom" },
	{ value: "drowned", label: "Izvađena iz vode" },
] as const;

/** Action card for the step the learner reached; drowning only adds the first move, so it is never the default. */
export default function FirstAidCard({ step }: IFirstAidCardProps) {
	const [casualty, setCasualty] = useState<"adult" | "drowned">("adult");
	const card = CARDS[step];
	const drowned = step === "cpr" && casualty === "drowned";
	const ListTag = card.numbered ? "ol" : "ul";

	return (
		<StatusBox
			className="space-y-3 text-[0.92rem] leading-relaxed"
			aria-live="polite"
		>
			<p className="font-serif text-lg">{card.title}</p>

			{step === "cpr" && (
				<OptionButtons
					label="Gdje je osoba"
					options={CASUALTIES}
					value={casualty}
					onChange={setCasualty}
				/>
			)}

			{drowned && (
				<p className="rounded-xl bg-white p-2 font-semibold dark:bg-paper">
					{DROWNING_FIRST}
				</p>
			)}

			<ListTag
				className={
					card.numbered
						? "list-decimal space-y-1 pl-5"
						: "list-disc space-y-1 pl-5"
				}
			>
				{card.lines.map((line) => (
					<li key={line}>{line}</li>
				))}
			</ListTag>

			{step === "cpr" && (
				<p className="text-[0.85rem] text-ink/75">{AED_NOTE}</p>
			)}
		</StatusBox>
	);
}
