import { Link } from "@tanstack/react-router";
import { LogOut, Settings, SlidersHorizontal } from "lucide-react";
import { useRef } from "react";
import { useTranslations } from "use-intl";
import AccountMenuThemeRow from "@/components/custom/app-shell/account-menu/account-menu-theme-row";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import {
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/project-config";
import type { IViewer } from "@/lib/auth/auth-status-context";
import useSignOut from "@/lib/auth/use-sign-out";
import { cn } from "@/lib/utils";

const MENU_ITEM = "min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]";

const PAGE_LINKS = [
	{ to: "/preference", Icon: SlidersHorizontal, label: "preference.title" },
	{ to: "/postavke", Icon: Settings, label: "title" },
] as const;

interface IAccountMenuContentProps {
	user: IViewer;
	/** Where the menu opens from its trigger; the sidebar opens it to the side. */
	side?: "bottom" | "right";
}

/** Name, Preference, Postavke, the theme row and Odjava, the same in the app, on the landing and in the sidebar footer. */
export default function AccountMenuContent({
	user,
	side = "bottom",
}: IAccountMenuContentProps) {
	const signOut = useSignOut();
	const t = useTranslations("appShell.accountMenu");
	const tSettings = useTranslations("settings");
	const isLanding = useIsLanding();
	// Set by a page link, so closing the menu does not pull focus back to its trigger after the new page took it.
	const linkChosen = useRef(false);

	return (
		<DropdownMenuContent
			side={side}
			align="end"
			onCloseAutoFocus={(event) => {
				if (linkChosen.current) {
					event.preventDefault();
					linkChosen.current = false;
				}
			}}
			// The menu is drawn outside the landing's light wrapper, so it needs the class itself.
			className={cn(
				"w-72 rounded-2xl p-1.5",
				isLanding && "force-light riva-dropdown",
			)}
		>
			<DropdownMenuLabel className={cn("px-3 py-2", NO_CAPTURE_CLASS)}>
				<span className="block truncate font-semibold">{user.name}</span>
				<span className="block truncate text-[0.82rem] font-normal text-muted-foreground">
					{user.email}
				</span>
			</DropdownMenuLabel>

			<DropdownMenuSeparator />

			{PAGE_LINKS.map(({ to, Icon, label }) => (
				<DropdownMenuItem
					key={to}
					asChild
					className={cn(MENU_ITEM, "text-foreground")}
				>
					<Link
						to={to}
						onClick={() => {
							linkChosen.current = true;
						}}
					>
						<Icon aria-hidden="true" />
						{tSettings(label)}
					</Link>
				</DropdownMenuItem>
			))}

			<DropdownMenuSeparator />

			<AccountMenuThemeRow />

			<DropdownMenuSeparator />

			<DropdownMenuItem className={MENU_ITEM} onSelect={() => signOut()}>
				<LogOut aria-hidden="true" />
				{t("signOut")}
			</DropdownMenuItem>
		</DropdownMenuContent>
	);
}
