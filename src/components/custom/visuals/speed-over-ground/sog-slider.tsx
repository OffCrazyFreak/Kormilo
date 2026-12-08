import type { INumberRange } from "@/components/custom/visuals/shared/visual-props";
import { useFormatKnots } from "@/components/custom/visuals/speed-over-ground/use-format-knots";

interface ISogSliderProps {
	label: string;
	value: number;
	range: Required<INumberRange>;
	onChange: (value: number) => void;
}

export default function SogSlider({
	label,
	value,
	range,
	onChange,
}: ISogSliderProps) {
	const formatKnots = useFormatKnots();

	return (
		<label className="block space-y-1">
			<span className="flex justify-between text-[0.85rem] text-ink/80">
				<span>{label}</span>
				<span className="font-mono font-semibold text-ink">
					{formatKnots(value)}
				</span>
			</span>
			<input
				type="range"
				min={range.min}
				max={range.max}
				step={range.step}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="min-h-11 w-full accent-ink"
			/>
		</label>
	);
}
