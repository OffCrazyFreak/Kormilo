import { useTranslations } from "use-intl";
import {
	SCENARIOS,
	type ScenarioId,
} from "@/components/custom/visuals/pan-pan-scenarios/scenario-data";

interface IScenarioCardProps {
	scenarioId: ScenarioId;
}

export default function ScenarioCard({ scenarioId }: IScenarioCardProps) {
	const t = useTranslations("visuals.pan-pan-scenarios.scenarios");
	const Icon = SCENARIOS[scenarioId].icon;

	return (
		<div className="flex items-center gap-3 rounded-2xl bg-tint px-4 py-3">
			<span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-brand dark:text-ink">
				<Icon className="size-5" aria-hidden />
			</span>
			<p className="font-serif text-[1.05rem] leading-snug">
				{t(`${scenarioId}.text`)}
			</p>
		</div>
	);
}
