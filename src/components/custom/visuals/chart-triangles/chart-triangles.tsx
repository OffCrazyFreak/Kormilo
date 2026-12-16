import { useState } from "react";
import { useTranslations } from "use-intl";
import TrianglesFigure from "@/components/custom/visuals/chart-triangles/triangles-figure";
import { SLIDE } from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import TrianglesStepper from "@/components/custom/visuals/chart-triangles/triangles-stepper";
import {
	travelBearing,
	trianglesSteps,
} from "@/components/custom/visuals/chart-triangles/triangles-steps";
import { useSlideAnimation } from "@/components/custom/visuals/chart-triangles/use-slide-animation";
import {
	readBoolean,
	readNumber,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface IChartTrianglesProps {
	/** Course from A to B in degrees; the lesson's example is 070°. */
	course?: number;
	/** Shows the back course from B to A, as in the lesson example "Povratni kurs". */
	reverse?: boolean;
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IChartTrianglesProps {
	return {
		course: readNumber(props, "course", { min: 0, max: 359 }),
		reverse: readBoolean(props, "reverse"),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function ChartTriangles({
	course = 70,
	reverse = false,
	hideAnswer = false,
}: IChartTrianglesProps) {
	const t = useTranslations("visuals.chart-triangles");
	const route = { course, reverse };
	const bearing = travelBearing(route);
	const steps = trianglesSteps(route, t);
	const [step, setStep] = useState(0);
	const [offset, setOffset] = useState(0);
	const from = reverse ? "B" : "A";
	const to = reverse ? "A" : "B";

	const [manual, setManual] = useState(false);
	useSlideAnimation(step === 3 && !hideAnswer && !manual, setOffset);
	function slide(value: number) {
		setManual(true);
		setOffset(value);
	}

	function goTo(next: number) {
		setManual(false);
		setStep(next);
		setOffset(next === 4 ? SLIDE : 0);
	}

	if (hideAnswer) {
		return (
			<TrianglesFigure
				bearing={bearing}
				startLabel={from}
				endLabel={to}
				step={0}
				offset={0}
				onOffsetChange={slide}
				label={t("figure.hiddenLabel", { from, to })}
			/>
		);
	}

	return (
		<div className="grid gap-4 md:grid-cols-2 md:items-start">
			<TrianglesFigure
				bearing={bearing}
				startLabel={from}
				endLabel={to}
				step={step}
				offset={offset}
				onOffsetChange={slide}
				label={t("figure.label", {
					from,
					to,
					number: step + 1,
					title: steps[step]?.title ?? "",
				})}
			/>
			<TrianglesStepper
				steps={steps}
				step={step}
				onStepChange={goTo}
				offset={offset}
				onOffsetChange={slide}
			/>
		</div>
	);
}
