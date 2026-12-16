import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import ScenarioCard from "@/components/custom/visuals/pan-pan-scenarios/scenario-card";
import {
	SCENARIO_IDS,
	SCENARIOS,
	type ScenarioId,
} from "@/components/custom/visuals/pan-pan-scenarios/scenario-data";
import { nextSeen } from "@/components/custom/visuals/pan-pan-scenarios/scenario-deck";
import ScenarioFeedback from "@/components/custom/visuals/pan-pan-scenarios/scenario-feedback";
import SignalLadder from "@/components/custom/visuals/pan-pan-scenarios/signal-ladder";
import {
	SIGNAL_IDS,
	type SignalId,
	useSignalLevels,
} from "@/components/custom/visuals/pan-pan-scenarios/signal-levels";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import RadioStage from "../vhf-radio-call/radio-stage";

interface IPanPanScenariosProps {
	/** Question media: the situation and the three signals, with no feedback. */
	hideAnswer?: boolean;
	/** First scenario; the next ones come in random order. */
	scenario?: ScenarioId;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IPanPanScenariosProps {
	return {
		hideAnswer: readBoolean(props, "hideAnswer"),
		scenario: readOption(props, "scenario", SCENARIO_IDS),
	};
}

export default function PanPanScenarios({
	hideAnswer = false,
	scenario = "fire",
}: IPanPanScenariosProps) {
	const t = useTranslations("visuals.pan-pan-scenarios");
	const levels = useSignalLevels();
	const [seen, setSeen] = useState<ScenarioId[]>([scenario]);
	const [picked, setPicked] = useState<SignalId | null>(null);
	const [score, setScore] = useState({ right: 0, total: 0 });
	const currentId = seen.at(-1) ?? scenario;
	const current = SCENARIOS[currentId];
	const lastOne = seen.length === SCENARIO_IDS.length;

	if (hideAnswer) {
		return (
			<div className="space-y-4">
				<ScenarioCard scenarioId={currentId} />
				<p className="font-serif text-[1.02rem]">{t("question")}</p>
				<ul className="flex list-none flex-wrap gap-2 p-0">
					{SIGNAL_IDS.map((id) => (
						<li
							key={id}
							className="rounded-2xl border border-ink/15 bg-paper px-3 py-2 text-[0.88rem] font-bold"
						>
							{levels[id].name}
						</li>
					))}
				</ul>
			</div>
		);
	}

	function pick(signal: SignalId) {
		if (picked !== null) {
			return;
		}

		setPicked(signal);
		setScore({
			right: score.right + (signal === current.answer ? 1 : 0),
			total: score.total + 1,
		});
	}

	function restart() {
		setSeen([scenario]);
		setPicked(null);
		setScore({ right: 0, total: 0 });
	}

	function next() {
		setSeen(nextSeen(seen, SCENARIO_IDS));
		setPicked(null);
	}

	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-wrap items-center justify-between gap-x-3 text-[0.8rem] opacity-70">
				<span>
					{t("progress", {
						number: seen.length,
						total: SCENARIO_IDS.length,
					})}
				</span>
				{score.total > 0 && <span>{t("score", score)}</span>}
			</div>

			<ScenarioCard scenarioId={currentId} />
			<RadioStage
				id="pan-pan-scenarios"
				radio={{
					text: picked ? levels[current.answer].name : "16",
					indicator: picked ? "VHF 16" : "VHF",
					tx: !!picked,
				}}
			/>
			<SignalLadder answer={current.answer} picked={picked} onPick={pick} />
			<ScenarioFeedback scenarioId={currentId} picked={picked} />

			{picked !== null && lastOne && (
				<p className="rounded-xl bg-tint px-3 py-2 font-serif text-[1.02rem]">
					{t("finished", score)}
				</p>
			)}

			{picked !== null && (
				<button
					type="button"
					onClick={lastOne ? restart : next}
					className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-[0.88rem] font-semibold text-white focus-visible:outline-hidden hover:bg-[#0a63b0] focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
				>
					<RotateCcw className="size-4" aria-hidden />
					{lastOne ? t("restart") : t("next")}
				</button>
			)}
		</div>
	);
}
