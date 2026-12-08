import { useState } from "react";
import { useTranslations } from "use-intl";
import QuizChoices from "@/components/custom/visuals/shared/quiz-choices";
import {
	distractors,
	QUIZ_BEARINGS,
	QUIZ_VESSELS,
} from "@/components/custom/visuals/ship-lights-viewer/lights-quiz-pool";
import NightView from "@/components/custom/visuals/ship-lights-viewer/night-view";
import type { VesselId } from "@/components/custom/visuals/ship-lights-viewer/vessel-lights";
import randomSeed from "@/lib/content/random-seed";
import { seededShuffle } from "@/lib/content/seeded-shuffle";

interface IQuestion {
	vessel: VesselId;
	bearing: number;
	choices: VesselId[];
}

function pick<T>(items: readonly T[]): T {
	return items[Math.floor(Math.random() * items.length)] as T;
}

function buildQuestion(vessel: VesselId, bearing: number): IQuestion {
	const others = seededShuffle(
		distractors(vessel, bearing),
		randomSeed(),
	).slice(0, 3);

	return {
		vessel,
		bearing,
		choices: seededShuffle([vessel, ...others], randomSeed()),
	};
}

/** Reverse mode: only the lights are shown, the learner names the vessel. */
export default function LightsQuiz() {
	const t = useTranslations("visuals.ship-lights-viewer");
	const [question, setQuestion] = useState<IQuestion>({
		vessel: "trawler",
		bearing: 90,
		choices: ["power-12-50m", "trawler", "pilot", "fishing"],
	});
	const [round, setRound] = useState(0);

	function next() {
		setQuestion(buildQuestion(pick(QUIZ_VESSELS), pick(QUIZ_BEARINGS)));
		setRound(round + 1);
	}

	return (
		<div className="space-y-4">
			<NightView
				vessel={question.vessel}
				bearing={question.bearing}
				lightsOnly
				label={t("quiz.viewLabel")}
			/>

			<QuizChoices
				key={round}
				prompt={t("quiz.prompt")}
				choices={question.choices.map((id) => ({
					value: id,
					label: t(`vessels.${id}.name`),
				}))}
				answer={question.vessel}
				explanation={t(`vessels.${question.vessel}.note`)}
				onNext={next}
			/>
		</div>
	);
}
