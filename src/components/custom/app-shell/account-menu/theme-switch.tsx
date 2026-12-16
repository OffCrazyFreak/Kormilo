import { useTranslations } from "use-intl";
import ModeSwitch from "@/components/custom/settings-list/mode-switch";
import {
	saveThemeMode,
	THEME_MODES,
	useThemeMode,
} from "@/lib/theme/theme-mode";

interface IThemeSwitchProps {
	className?: string;
}

/** Svijetla, Sustav or Tamna as three segments; the choice is kept in this browser. */
export default function ThemeSwitch({ className }: IThemeSwitchProps) {
	const t = useTranslations("appShell.theme");
	const mode = useThemeMode();

	return (
		<ModeSwitch
			label={t("title")}
			modes={THEME_MODES}
			mode={mode}
			onChange={saveThemeMode}
			format={(choice) => t(choice)}
			className={className}
		/>
	);
}
