import { type LucideIcon, Monitor, Moon, Sun } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useTranslations } from "use-intl";
import {
	DropdownMenuGroup,
	DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
	saveThemeMode,
	THEME_MODES,
	useThemeMode,
} from "@/lib/theme/theme-mode";
import { cn } from "@/lib/utils";

const ICONS: Record<(typeof THEME_MODES)[number], LucideIcon> = {
	light: Sun,
	auto: Monitor,
	dark: Moon,
};

/** Left and right step between the segments, as up and down do between the menu's items. */
function stepWithArrows(event: KeyboardEvent<HTMLElement>) {
	const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];

	if (!step) {
		return;
	}

	const segments = Array.from(
		event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitemradio"]'),
	);
	const index = segments.indexOf(event.target as HTMLElement);
	const next = segments[index + step];

	if (next) {
		event.preventDefault();
		next.focus();
	}
}

/** The Izgled row of the account menu: the current mode on the left, Svijetla, Sustav and Tamna as three icon segments on the right. It writes the same saved choice as `ThemeSwitch`. */
export default function AccountMenuThemeRow() {
	const t = useTranslations("appShell.theme");
	const mode = useThemeMode();
	const CurrentIcon = ICONS[mode];

	return (
		<DropdownMenuGroup
			aria-label={t("title")}
			onKeyDown={stepWithArrows}
			className="flex min-h-14 items-center justify-between gap-2 px-3 py-1"
		>
			<span className="flex items-center gap-3 text-[0.95rem] whitespace-nowrap">
				<CurrentIcon
					aria-hidden="true"
					className="size-4 shrink-0 text-muted-foreground"
				/>
				{t("title")}
			</span>

			<span className="flex gap-1 rounded-full bg-muted p-1">
				{THEME_MODES.map((choice) => {
					const Icon = ICONS[choice];
					const selected = mode === choice;

					return (
						<DropdownMenuItem
							key={choice}
							role="menuitemradio"
							aria-checked={selected}
							aria-label={t(choice)}
							textValue={t(choice)}
							title={t(choice)}
							// The menu stays open, so the change is seen where it is made.
							onSelect={(event) => {
								event.preventDefault();
								saveThemeMode(choice);
							}}
							className={cn(
								"size-11 cursor-pointer justify-center rounded-full p-0 text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60",
								selected &&
									"bg-primary text-primary-foreground focus:bg-primary focus:text-primary-foreground",
							)}
						>
							<Icon aria-hidden="true" className="size-4 text-current" />
						</DropdownMenuItem>
					);
				})}
			</span>
		</DropdownMenuGroup>
	);
}
