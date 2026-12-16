import { useFormatter, useTranslations } from "use-intl";
import type { ITrianglesStep } from "@/components/custom/visuals/chart-triangles/triangles-steps";
import LabelledSlider from "@/components/custom/visuals/shared/labelled-slider";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import PlayToggle from "../shared/play-toggle";

interface ITrianglesStepperProps {
	steps: ITrianglesStep[];
	step: number;
	progress: number;
	playing: boolean;
	onToggle: () => void;
	onSeek: (percent: number) => void;
}
export default function TrianglesStepper({
	steps,
	step,
	progress,
	playing,
	onToggle,
	onSeek,
}: ITrianglesStepperProps) {
	const t = useTranslations("visuals.chart-triangles.stepper");
	const format = useFormatter();
	const info = steps[step];
	return (
		<div className="space-y-3">
			<div className="flex items-center justify-between gap-2">
				<h4 className="font-serif text-xl">{info?.title}</h4>
				<PlayToggle playing={playing} onToggle={onToggle} tone="night" />
			</div>
			<LabelledSlider
				label={t("slider")}
				min={0}
				max={100}
				value={Math.round(progress * 100)}
				display={format.number(progress, { style: "percent" })}
				onChange={onSeek}
			/>
			<p aria-live="polite" className="min-h-24 text-sm leading-relaxed">
				{info?.text}
			</p>
			<StatusBox as="p" className="text-sm">
				{t("note")}
			</StatusBox>
		</div>
	);
}
