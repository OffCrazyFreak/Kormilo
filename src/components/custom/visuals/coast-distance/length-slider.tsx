import { useId } from "react";
import { LENGTH_RANGE } from "@/components/custom/visuals/coast-distance/coast-rules";

interface ILengthSliderProps {
	value: number;
	onChange: (value: number) => void;
}

export default function LengthSlider({ value, onChange }: ILengthSliderProps) {
	const id = useId();

	return (
		<div>
			<label
				htmlFor={id}
				className="flex justify-between gap-2 text-[0.85rem] font-medium"
			>
				<span>Duljina plovila</span>
				<span className="font-mono">{value} m</span>
			</label>
			<input
				id={id}
				type="range"
				min={LENGTH_RANGE.min}
				max={LENGTH_RANGE.max}
				step={LENGTH_RANGE.step}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="mt-1 h-11 w-full accent-ink"
			/>
		</div>
	);
}
