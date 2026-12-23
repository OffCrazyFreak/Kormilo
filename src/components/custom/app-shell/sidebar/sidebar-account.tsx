import { ChevronsUpDown } from "lucide-react";
import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-menu/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu/account-menu-content";
import usePreloadPreference from "@/components/custom/app-shell/account-menu/use-preload-preference";
import SidebarSignedOutAccount from "@/components/custom/app-shell/sidebar/sidebar-signed-out-account";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/project-config";
import useAuthStatus from "@/lib/auth/use-auth-status";

const AVATAR =
	"grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-sidebar-accent text-sidebar-accent-foreground";

/** Sign-in and a Preference link for an anonymous learner, the account menu once signed in; with sign-in off both page links stay. */
export default function SidebarAccount() {
	const { viewer } = useAuthStatus();
	const t = useTranslations("appShell");
	const preloadPreference = usePreloadPreference();

	if (viewer.status === "loading") {
		// The remembered name and photo fill the row while the session loads; only the email is still missing.
		return (
			<SidebarMenuItem>
				{viewer.hint ? (
					<div
						className={`flex h-12 items-center gap-2 px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 ${NO_CAPTURE_CLASS}`}
						aria-hidden="true"
					>
						<span className={AVATAR}>
							<AccountAvatar user={viewer.hint} />
						</span>
						<span className="min-w-0 flex-1 truncate font-semibold">
							{viewer.hint.name}
						</span>
					</div>
				) : (
					<Skeleton className="h-12 w-full rounded-md" />
				)}
			</SidebarMenuItem>
		);
	}

	if (viewer.status === "anonymous") {
		return (
			<SidebarMenuItem>
				<SidebarSignedOutAccount />
			</SidebarMenuItem>
		);
	}

	const { user } = viewer;

	return (
		<SidebarMenuItem>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<SidebarMenuButton
						size="lg"
						className={NO_CAPTURE_CLASS}
						// The tooltip is drawn outside the button, so it needs the no-capture class of its own.
						tooltip={{
							children: t("accountMenu.triggerLabel", { name: user.name }),
							className: NO_CAPTURE_CLASS,
						}}
						aria-label={t("accountMenu.triggerLabel", { name: user.name })}
						{...preloadPreference}
					>
						<span className={AVATAR}>
							<AccountAvatar user={user} />
						</span>
						<span className="grid flex-1 text-left leading-tight">
							<span className="truncate font-semibold">{user.name}</span>
							<span className="truncate text-xs text-sidebar-foreground/70">
								{user.email}
							</span>
						</span>
						<ChevronsUpDown aria-hidden="true" className="ml-auto" />
					</SidebarMenuButton>
				</DropdownMenuTrigger>

				<AccountMenuContent user={user} side="right" />
			</DropdownMenu>
		</SidebarMenuItem>
	);
}
