import { cn } from "@/lib/utils";

interface IOption<T extends string> {
	value: T;
	label: string;
}

interface IOptionButtonsProps<T extends string> {
	label: string;
	options: readonly IOption<T>[];
	value: T | undefined;
	onChange: (value: T) => void;
	/** When given, pressing the selected option again clears the choice, so the learner can go back to the overview. */
	onDeselect?: () => void;
	/** Locks every option, for a choice that no longer applies once the run has started. */
	disabled?: boolean;
	tone?: "day" | "night";
	className?: string;
}

/** A row of toggle buttons for picking one option; wraps on narrow screens instead of scrolling. */
export default function OptionButtons<T extends string>({
	label,
	options,
	value,
	onChange,
	onDeselect,
	disabled = false,
	tone = "day",
	className,
}: IOptionButtonsProps<T>) {
	return (
		<fieldset className={cn("min-w-0 border-0 p-0", className)}>
			<legend className="sr-only">{label}</legend>

			<div className="flex flex-wrap gap-2">
				{options.map((option) => {
					const selected = option.value === value;

					return (
						<button
							key={option.value}
							type="button"
							aria-pressed={selected}
							disabled={disabled}
							onClick={() =>
								selected && onDeselect ? onDeselect() : onChange(option.value)
							}
							className={cn(
								"min-h-11 rounded-full border px-3 py-1 text-[0.82rem] font-medium focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 disabled:pointer-events-none disabled:opacity-60",
								tone === "day" &&
									(selected
										? "border-ink bg-brand text-white"
										: "border-ink/15 bg-paper text-ink hover:border-[#00aef3] hover:bg-tint"),
								tone === "night" &&
									(selected
										? "border-[#ffb43c] bg-[#ffb43c] text-[#04142e]"
										: "border-white/20 bg-white/5 text-[#eaf3ff] hover:border-[#ffb43c]/70"),
							)}
						>
							{option.label}
						</button>
					);
				})}
			</div>
		</fieldset>
	);
}
