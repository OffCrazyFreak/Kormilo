import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface IModeSwitchProps<T extends string> {
	label: string;
	modes: readonly T[];
	mode: T;
	onChange: (value: T) => void;
	format?: (value: T) => string;
	className?: string;
}
export default function ModeSwitch<T extends string>({
	label,
	modes,
	mode,
	onChange,
	format,
	className,
}: IModeSwitchProps<T>) {
	function handleChange(value: string) {
		const choice = modes.find((candidate) => candidate === value);

		if (choice) {
			onChange(choice);
		}
	}

	return (
		<RadioGroup
			aria-label={label}
			value={mode}
			onValueChange={handleChange}
			className={cn(
				"grid-flow-col auto-cols-fr gap-1 rounded-xl bg-muted p-1",
				className,
			)}
		>
			{modes.map((choice) => (
				<label
					key={choice}
					className={cn(
						"relative flex min-h-11 cursor-pointer items-center justify-center rounded-lg px-1 text-[0.9rem] font-semibold whitespace-nowrap text-muted-foreground has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
						mode === choice && "bg-primary text-primary-foreground",
					)}
				>
					<RadioGroupItem value={choice} className="sr-only" />
					{format ? format(choice) : choice}
				</label>
			))}
		</RadioGroup>
	);
}
