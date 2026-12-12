import { useId } from "react";
import VisualSlider from "@/components/custom/visuals/shared/visual-slider";

interface ILabelledSliderProps {
	label: string;
	value: number;
	min: number;
	max: number;
	step?: number;
	/** Text shown beside the label, usually the formatted value. */
	display: string;
	onChange: (value: number) => void;
	/** Set `[--slider-accent:<colour>]` here to recolour the slider, for example on a dark panel. */
	className?: string;
}

/** A labelled slider with its value shown on the label row. */
export default function LabelledSlider({
	label,
	value,
	min,
	max,
	step = 1,
	display,
	onChange,
	className,
}: ILabelledSliderProps) {
	const labelId = useId();

	return (
		<div className={className}>
			<div className="flex justify-between gap-2 text-[0.85rem] font-medium">
				<span id={labelId}>{label}</span>
				<span className="font-mono">{display}</span>
			</div>
			<VisualSlider
				aria-labelledby={labelId}
				aria-valuetext={display}
				value={value}
				min={min}
				max={max}
				step={step}
				onValueChange={onChange}
			/>
		</div>
	);
}
