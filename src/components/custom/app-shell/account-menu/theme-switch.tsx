import { useTranslations } from "use-intl";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	saveThemeMode,
	THEME_MODES,
	useThemeMode,
} from "@/lib/theme/theme-mode";
import { cn } from "@/lib/utils";

interface IThemeSwitchProps {
	className?: string;
}

/** Svijetla, Sustav or Tamna as three segments; the choice is kept in this browser. */
export default function ThemeSwitch({ className }: IThemeSwitchProps) {
	const t = useTranslations("appShell.theme");
	const mode = useThemeMode();

	function handleChange(value: string) {
		const choice = THEME_MODES.find((candidate) => candidate === value);

		if (choice) {
			saveThemeMode(choice);
		}
	}

	return (
		<RadioGroup
			aria-label={t("title")}
			value={mode}
			onValueChange={handleChange}
			className={cn("grid-cols-3 gap-1 rounded-xl bg-muted p-1", className)}
		>
			{THEME_MODES.map((choice) => (
				<label
					key={choice}
					className={cn(
						"relative flex min-h-11 cursor-pointer items-center justify-center rounded-lg px-1 text-[0.9rem] font-semibold whitespace-nowrap text-muted-foreground has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
						mode === choice && "bg-primary text-primary-foreground",
					)}
				>
					<RadioGroupItem value={choice} className="sr-only" />
					{t(choice)}
				</label>
			))}
		</RadioGroup>
	);
}
