import { Link } from "@tanstack/react-router";
import { LogOut, UserRound } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import type { IViewer } from "@/lib/auth/auth-status-context";
import useSignOut from "@/lib/auth/use-sign-out";

const MENU_ITEM = "min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]";

interface IAccountMenuContentProps {
	user: IViewer;
	/** Where the menu opens from its trigger; the sidebar opens it to the side. */
	side?: "bottom" | "right";
}

/** Name, Račun and Odjava, shared by the top bar menu and the sidebar footer. */
export default function AccountMenuContent({
	user,
	side = "bottom",
}: IAccountMenuContentProps) {
	const signOut = useSignOut();
	const t = useTranslations("appShell.accountMenu");

	return (
		<DropdownMenuContent
			side={side}
			align="end"
			className="w-64 rounded-2xl p-1.5"
		>
			<DropdownMenuLabel className="px-3 py-2">
				<span className="block truncate font-semibold">{user.name}</span>
				<span className="block truncate text-[0.82rem] font-normal text-muted-foreground">
					{user.email}
				</span>
			</DropdownMenuLabel>

			<DropdownMenuSeparator />

			<DropdownMenuItem asChild className={MENU_ITEM}>
				<Link to="/racun">
					<UserRound aria-hidden="true" />
					{t("account")}
				</Link>
			</DropdownMenuItem>

			<DropdownMenuSeparator />

			<DropdownMenuItem className={MENU_ITEM} onSelect={() => signOut()}>
				<LogOut aria-hidden="true" />
				{t("signOut")}
			</DropdownMenuItem>
		</DropdownMenuContent>
	);
}
