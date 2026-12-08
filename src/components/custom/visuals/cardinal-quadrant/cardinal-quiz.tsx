import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	QUADRANT_MARK,
	QUADRANTS,
	type Quadrant,
} from "@/components/custom/visuals/cardinal-quadrant/quadrant-math";
import { MARKS } from "@/components/custom/visuals/shared/buoy/buoy-marks";
import MarkScene from "@/components/custom/visuals/shared/buoy/mark-scene";
import QuizChoices from "@/components/custom/visuals/shared/quiz-choices";

interface ICardinalQuizProps {
	/** "identify" asks which mark this is; "pass" asks which side to pass it on. */
	kind: "identify" | "pass";
	start: Quadrant;
}

export default function CardinalQuiz({ kind, start }: ICardinalQuizProps) {
	const [quadrant, setQuadrant] = useState<Quadrant>(start);
	const [round, setRound] = useState(0);
	const mark = MARKS[QUADRANT_MARK[quadrant]];
	const t = useTranslations("visuals.cardinal-quadrant.quiz");
	const tMarks = useTranslations("visuals.shared-buoy.marks");

	function next() {
		const others = QUADRANTS.filter((option) => option !== quadrant);

		setQuadrant(others[Math.floor(Math.random() * others.length)] ?? "N");
		setRound(round + 1);
	}

	return (
		<div className="grid gap-4 md:grid-cols-2">
			<MarkScene key={quadrant} mark={mark} hideName={kind === "identify"} />

			<QuizChoices
				key={`${quadrant}-${round}`}
				prompt={
					kind === "identify"
						? t("identifyPrompt")
						: t("passPrompt", { quadrant })
				}
				choices={QUADRANTS.map((option) => ({
					value: option,
					label:
						kind === "identify"
							? t(`names.${option}`)
							: t("passChoice", { quadrant: option }),
				}))}
				answer={quadrant}
				explanation={t("explanation", {
					color: tMarks(`${mark.id}.color`),
					topmark: tMarks(`${mark.id}.topmark`),
					pass: tMarks(`${mark.id}.pass`),
				})}
				onNext={next}
			/>
		</div>
	);
}
