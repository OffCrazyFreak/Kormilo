import {
	DIRECTIONS,
	type Direction,
} from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";
import { cn } from "@/lib/utils";

interface IDirectionPickerProps {
	label: string;
	value: Direction;
	onChange: (value: Direction) => void;
}

/** Four equal buttons that fill the panel width, so they fit two to a row on a phone. */
export default function DirectionPicker({
	label,
	value,
	onChange,
}: IDirectionPickerProps) {
	return (
		<fieldset className="m-0 min-w-0 border-0 p-0">
			<legend className="sr-only">{label}</legend>

			<div className="grid grid-cols-4 gap-1">
				{DIRECTIONS.map((direction) => {
					const selected = direction === value;

					return (
						<button
							key={direction}
							type="button"
							aria-pressed={selected}
							onClick={() => onChange(direction)}
							className={cn(
								"min-h-11 rounded-full border text-[0.9rem] font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
								selected
									? "border-ink bg-brand text-white"
									: "border-ink/15 bg-paper text-ink hover:border-[#00aef3] hover:bg-tint",
							)}
						>
							{direction}
						</button>
					);
				})}
			</div>
		</fieldset>
	);
}
