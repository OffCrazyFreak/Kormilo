import type { IScenario } from "@/components/custom/visuals/pan-pan-scenarios/scenario-data";
import {
	SIGNAL_LEVELS,
	type SignalId,
} from "@/components/custom/visuals/pan-pan-scenarios/signal-levels";

interface IScenarioFeedbackProps {
	scenario: IScenario;
	picked: SignalId | null;
}

/** Live region so a screen reader announces the result as soon as a rung is chosen. */
export default function ScenarioFeedback({
	scenario,
	picked,
}: IScenarioFeedbackProps) {
	const level = SIGNAL_LEVELS[scenario.answer];

	return (
		<div aria-live="polite">
			{picked !== null && (
				<div className="space-y-2 text-[0.9rem] leading-relaxed">
					<p className="m-0 font-semibold">
						{picked === scenario.answer
							? "Točno."
							: `Nije. Točno je: ${level.name}.`}
					</p>
					<p className="m-0">{scenario.reason}</p>
					<p className="m-0 rounded-xl bg-tint px-3 py-2 text-[0.84rem]">
						Poziv počinje: "{level.opening}" {level.channel}
					</p>
				</div>
			)}
		</div>
	);
}
