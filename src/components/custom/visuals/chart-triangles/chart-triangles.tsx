import { useTranslations } from "use-intl";
import TrianglesFigure from "@/components/custom/visuals/chart-triangles/triangles-figure";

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
	const {
		host,
		playing,
		setPlaying,
		seek,
		slide,
		elapsed,
		step,
		offset,
		progress,
	} = useSlideAnimation(!hideAnswer);
	const from = reverse ? "B" : "A";
	const to = reverse ? "A" : "B";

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
		<div ref={host} className="grid gap-4 md:grid-cols-2 md:items-start">
			<TrianglesFigure
				bearing={bearing}
				startLabel={from}
				endLabel={to}
				elapsed={elapsed}
				step={step}
				offset={offset}
				onOffsetChange={slide}
				label={t("figure.label", {
					from,
					to,

					title: steps[step]?.title ?? "",
				})}
			/>
			<TrianglesStepper
				steps={steps}
				step={step}
				progress={progress}
				playing={playing}
				onToggle={() => setPlaying(!playing)}
				onSeek={seek}
			/>
		</div>
	);
}
