import { type LucideIcon, Monitor, Moon, Sun } from "lucide-react";
import { useId } from "react";
import { useTranslations } from "use-intl";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	saveThemeMode,
	THEME_MODES,
	type ThemeMode,
	useThemeMode,
} from "@/lib/theme/theme-mode";
import { cn } from "@/lib/utils";

interface IThemeSwitchProps {
	className?: string;
}

const ICONS: Record<ThemeMode, LucideIcon> = {
	light: Sun,
	auto: Monitor,
	dark: Moon,
};

/** Svijetla, Sustav or Tamna as three tabs; the choice is kept in this browser. */
export default function ThemeSwitch({ className }: IThemeSwitchProps) {
	const t = useTranslations("appShell.theme");
	const mode = useThemeMode();
	const labelId = useId();

	function handleChange(value: string) {
		const choice = THEME_MODES.find((candidate) => candidate === value);

		if (choice) {
			saveThemeMode(choice);
		}
	}

	return (
		<div className={className}>
			<Label
				id={labelId}
				className="block text-[0.95rem] leading-6 font-semibold"
			>
				{t("title")}
			</Label>
			<p className="text-[0.85rem] text-muted-foreground">{t("hint")}</p>

			<RadioGroup
				aria-labelledby={labelId}
				value={mode}
				onValueChange={handleChange}
				className="mt-2 grid-cols-3 gap-1 rounded-full bg-muted p-1"
			>
				{THEME_MODES.map((choice) => {
					const Icon = ICONS[choice];

					return (
						<label
							key={choice}
							className={cn(
								"relative flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-2 text-[0.9rem] font-semibold text-muted-foreground has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
								mode === choice && "bg-primary text-primary-foreground",
							)}
						>
							<RadioGroupItem value={choice} className="sr-only" />
							<Icon className="size-4 shrink-0" aria-hidden="true" />
							{t(choice)}
						</label>
					);
				})}
			</RadioGroup>
		</div>
	);
}
