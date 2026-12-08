import type { IScenario } from "@/components/custom/visuals/pan-pan-scenarios/scenario-data";

interface IScenarioCardProps {
	scenario: IScenario;
}

export default function ScenarioCard({ scenario }: IScenarioCardProps) {
	const Icon = scenario.icon;

	return (
		<div className="flex items-center gap-3 rounded-2xl bg-tint px-4 py-3">
			<span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-brand dark:text-ink">
				<Icon className="size-5" aria-hidden />
			</span>
			<p className="m-0 font-serif text-[1.05rem] leading-snug">
				{scenario.text}
			</p>
		</div>
	);
}
