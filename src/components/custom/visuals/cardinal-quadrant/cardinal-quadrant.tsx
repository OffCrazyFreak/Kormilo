import { useState } from "react";
import { useTranslations } from "use-intl";
import CardinalQuiz from "@/components/custom/visuals/cardinal-quadrant/cardinal-quiz";
import QuadrantChart from "@/components/custom/visuals/cardinal-quadrant/quadrant-chart";
import {
	QUADRANT_MARK,
	QUADRANTS,
	type Quadrant,
} from "@/components/custom/visuals/cardinal-quadrant/quadrant-math";
import { MARKS } from "@/components/custom/visuals/shared/buoy/buoy-marks";
import MarkScene from "@/components/custom/visuals/shared/buoy/mark-scene";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

const MODES = ["explore", "identify", "pass", "quiz"] as const;

interface ICardinalQuadrantProps {
	/** "identify" and "quiz" ask which mark is shown, "pass" asks which side to pass it on. */
	mode?: (typeof MODES)[number];
	mark?: Quadrant;
	/** Question media: the mark only, with no name, passing side or built-in quiz. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): ICardinalQuadrantProps {
	return {
		mode: readOption(props, "mode", MODES),
		mark: readOption(props, "mark", QUADRANTS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function CardinalQuadrant({
	mode = "explore",
	mark = "N",
	hideAnswer = false,
}: ICardinalQuadrantProps) {
	const [daylight, setDaylight] = useState(82);
	const [quadrant, setQuadrant] = useState<Quadrant>(mark);
	const t = useTranslations("visuals.cardinal-quadrant");
	const tMarks = useTranslations("visuals.shared-buoy.marks");

	if (hideAnswer) {
		return (
			<div className="mx-auto max-w-md">
				<MarkScene mark={MARKS[QUADRANT_MARK[mark]]} hideName />
			</div>
		);
	}

	if (mode !== "explore") {
		return (
			<CardinalQuiz kind={mode === "pass" ? "pass" : "identify"} start={mark} />
		);
	}

	const selected = MARKS[QUADRANT_MARK[quadrant]];

	return (
		<div className="space-y-4">
			<p className="text-[0.92rem] leading-relaxed">{t("intro")}</p>

			<OptionButtons
				tone="night"
				label={t("quadrantGroup")}
				options={QUADRANTS.map((option) => ({
					value: option,
					label: tMarks(`${QUADRANT_MARK[option]}.name`),
				}))}
				value={quadrant}
				onChange={setQuadrant}
			/>

			<div className="grid gap-4 md:grid-cols-2">
				<QuadrantChart selected={quadrant} onSelect={setQuadrant} />

				<div className="space-y-4">
					<MarkScene
						key={quadrant}
						mark={selected}
						daylight={daylight}
						onDaylight={setDaylight}
					/>

					<StatusBox className="text-[0.9rem] leading-relaxed">
						<p className="font-serif text-lg">
							{tMarks(`${selected.id}.name`)}
						</p>
						<p>
							{t("markSummary", {
								color: tMarks(`${selected.id}.color`),
								topmark: tMarks(`${selected.id}.topmark`),
							})}
						</p>
						<p className="font-semibold">{tMarks(`${selected.id}.pass`)}</p>
						<p className="mt-3 text-ink/75">{t("flashNote")}</p>
					</StatusBox>
				</div>
			</div>
		</div>
	);
}
