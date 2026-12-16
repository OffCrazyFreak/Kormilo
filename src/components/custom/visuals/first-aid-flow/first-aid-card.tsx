import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	CARDS,
	type FlowStep,
} from "@/components/custom/visuals/first-aid-flow/first-aid-steps";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IFirstAidCardProps {
	step: FlowStep;
}

const CASUALTIES = ["adult", "drowned"] as const;

/** Action card for the step the learner reached; drowning only adds the first move, so it is never the default. */
export default function FirstAidCard({ step }: IFirstAidCardProps) {
	const [casualty, setCasualty] = useState<"adult" | "drowned">("adult");
	const card = CARDS[step];
	const drowned = step === "cpr" && casualty === "drowned";
	const ListTag = card.numbered ? "ol" : "ul";
	const t = useTranslations("visuals.first-aid-flow");

	return (
		<StatusBox
			className="space-y-3 text-[0.92rem] leading-relaxed"
			aria-live="polite"
		>
			<p className="font-serif text-lg">{t(`cards.${step}.title`)}</p>

			{step === "cpr" && (
				<OptionButtons
					tone="night"
					label={t("casualtyGroup")}
					options={CASUALTIES.map((value) => ({
						value,
						label: t(`casualties.${value}`),
					}))}
					value={casualty}
					onChange={setCasualty}
				/>
			)}

			{drowned && (
				<p className="border-l-4 border-ink pl-3 font-semibold">
					{t("drowningFirst")}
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
					<li key={line}>{t(line)}</li>
				))}
			</ListTag>

			{step === "cpr" && (
				<p className="text-[0.85rem] text-ink/75">{t("aedNote")}</p>
			)}
		</StatusBox>
	);
}
