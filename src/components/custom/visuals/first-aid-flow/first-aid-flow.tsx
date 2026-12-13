import { useState } from "react";
import { useTranslations } from "use-intl";
import FirstAidCard from "@/components/custom/visuals/first-aid-flow/first-aid-card";
import FirstAidDiagram from "@/components/custom/visuals/first-aid-flow/first-aid-diagram";
import {
	type Answers,
	QUESTIONS,
	stepFor,
} from "@/components/custom/visuals/first-aid-flow/first-aid-steps";
import ResetButton from "@/components/custom/visuals/shared/reset-button";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import { cn } from "@/lib/utils";

interface IFirstAidFlowProps {
	/** Question media: the flow boxes and questions only, with empty end boxes and no buttons. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IFirstAidFlowProps {
	return { hideAnswer: readBoolean(props, "hideAnswer") };
}

const BUTTON =
	"min-h-11 flex-1 rounded-full border px-4 text-[0.9rem] font-semibold focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60";

const SECONDARY_BUTTON =
	"min-h-11 rounded-full border border-ink/20 px-4 text-[0.85rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:opacity-40";

export default function FirstAidFlow({
	hideAnswer = false,
}: IFirstAidFlowProps) {
	const [answers, setAnswers] = useState<Answers>([]);
	const step = stepFor(answers);
	const question = QUESTIONS[step];
	const t = useTranslations("visuals.first-aid-flow");

	if (hideAnswer) {
		return <FirstAidDiagram step="check-response" hideAnswer />;
	}

	return (
		<div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start">
			<FirstAidDiagram step={step} hideAnswer={false} />

			<div className="space-y-4">
				{question && (
					<div className="space-y-2">
						<p className="font-serif text-xl">{t(question)}</p>
						<div className="flex gap-2">
							{[
								{ id: "yes" as const, value: true },
								{ id: "no" as const, value: false },
							].map((option) => (
								<button
									key={option.id}
									type="button"
									onClick={() => setAnswers([...answers, option.value])}
									className={cn(
										BUTTON,
										"border-ink bg-brand text-white hover:bg-[#0a63b0]",
									)}
								>
									{t(option.id)}
								</button>
							))}
						</div>
					</div>
				)}

				<FirstAidCard key={step} step={step} />

				<div className="flex gap-2">
					<button
						type="button"
						disabled={answers.length === 0}
						onClick={() => setAnswers(answers.slice(0, -1))}
						className={SECONDARY_BUTTON}
					>
						{t("back")}
					</button>
					<ResetButton
						label={t("restart")}
						onReset={() => setAnswers([])}
						disabled={answers.length === 0}
					/>
				</div>
			</div>
		</div>
	);
}
