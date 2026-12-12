import { useId } from "react";

interface ILabelledSliderProps {
	label: string;
	value: number;
	min: number;
	max: number;
	step?: number;
	/** Text shown beside the label, usually the formatted value. */
	display: string;
	onChange: (value: number) => void;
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
	const id = useId();

	return (
		<div className={className}>
			<label
				htmlFor={id}
				className="flex justify-between gap-2 text-[0.85rem] font-medium"
			>
				<span>{label}</span>
				<span className="font-mono">{display}</span>
			</label>
			<input
				id={id}
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="mt-1 min-h-11 w-full accent-ink"
			/>
		</div>
	);
}
