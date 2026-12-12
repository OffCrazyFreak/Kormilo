import { useTranslations } from "use-intl";
import {
	SCENARIOS,
	type ScenarioId,
} from "@/components/custom/visuals/pan-pan-scenarios/scenario-data";
import {
	type SignalId,
	useSignalLevels,
} from "@/components/custom/visuals/pan-pan-scenarios/signal-levels";

interface IScenarioFeedbackProps {
	scenarioId: ScenarioId;
	picked: SignalId | null;
}

/** Live region so a screen reader announces the result as soon as a rung is chosen. */
export default function ScenarioFeedback({
	scenarioId,
	picked,
}: IScenarioFeedbackProps) {
	const t = useTranslations("visuals.pan-pan-scenarios");
	const { answer } = SCENARIOS[scenarioId];
	const level = useSignalLevels()[answer];

	return (
		<div aria-live="polite">
			{picked !== null && (
				<div className="space-y-2 text-[0.9rem] leading-relaxed">
					<p className="font-semibold">
						{picked === answer
							? t("feedback.correct")
							: t("feedback.incorrect", { answer: level.name })}
					</p>
					<p>{t(`scenarios.${scenarioId}.reason`)}</p>
					<p className="border-l-4 border-[#00aef3] pl-3 text-[0.84rem]">
						{t("feedback.opening", {
							opening: level.opening,
							channel: level.channel,
						})}
					</p>
				</div>
			)}
		</div>
	);
}
