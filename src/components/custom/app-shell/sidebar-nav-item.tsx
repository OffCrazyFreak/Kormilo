import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import type { IAppNavItem } from "@/components/custom/app-shell/app-nav-items";
import {
	APP_NAV_LINKS,
	activeNavLink,
} from "@/components/custom/app-shell/app-nav-links";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	useSidebar,
} from "@/components/ui/sidebar";

// The global link colour would otherwise tint every row blue.
const LINK_COLOR =
	"text-sidebar-foreground hover:text-sidebar-accent-foreground";

interface ISidebarNavItemProps {
	item: IAppNavItem;
}

/** Where the learner is now: the path, plus `?mode=` on a practice set. */
function useCurrentKey() {
	return useRouterState({
		select: ({ location }) => {
			if (location.pathname !== "/vjezba/serija") {
				return location.pathname;
			}

			// A practice set without a mode is the mixed set.
			const mode = (location.search as { mode?: unknown }).mode;

			return `${location.pathname}?mode=${typeof mode === "string" ? mode : "mjesovito"}`;
		},
	});
}

/** A plain link, or an accordion of subpages for Učenje, Vježba and Ispit. */
export default function SidebarNavItem({ item }: ISidebarNavItemProps) {
	const { to, label, icon: Icon } = item;
	const links = APP_NAV_LINKS[to];
	const current = useCurrentKey();
	const { open: sidebarOpen, setOpen: setSidebarOpen } = useSidebar();
	const [chosenOpen, setChosenOpen] = useState<boolean | null>(null);

	const active = current === to || current.startsWith(`${to}/`);
	const [wasActive, setWasActive] = useState(active);

	// Arriving at or leaving a section hands its accordion back to the route.
	if (wasActive !== active) {
		setWasActive(active);
		setChosenOpen(null);
	}

	if (!links) {
		return (
			<SidebarMenuItem>
				<SidebarMenuButton asChild isActive={active} tooltip={label}>
					<Link to={to} className={LINK_COLOR}>
						<Icon aria-hidden="true" />
						<span>{label}</span>
					</Link>
				</SidebarMenuButton>
			</SidebarMenuItem>
		);
	}

	// Until the learner opens or closes it, the section is open exactly while it is the current one.
	const expanded = chosenOpen ?? active;
	const activeLink = active ? activeNavLink(links, current) : undefined;

	return (
		<Collapsible
			asChild
			open={expanded}
			onOpenChange={setChosenOpen}
			className="group/collapsible"
		>
			<SidebarMenuItem>
				<CollapsibleTrigger asChild>
					<SidebarMenuButton
						isActive={active}
						tooltip={label}
						onClick={(event) => {
							// On the icon rail the subpages have no room, so the first tap opens the sidebar instead.
							if (!sidebarOpen) {
								event.preventDefault();
								setSidebarOpen(true);
								setChosenOpen(true);
							}
						}}
					>
						<Icon aria-hidden="true" />
						<span>{label}</span>
						<ChevronRight
							aria-hidden="true"
							className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
						/>
					</SidebarMenuButton>
				</CollapsibleTrigger>

				<CollapsibleContent>
					<SidebarMenuSub>
						{links.map((entry) => (
							<SidebarMenuSubItem key={entry.matchKey}>
								<SidebarMenuSubButton
									asChild
									isActive={activeLink?.matchKey === entry.matchKey}
								>
									<Link
										{...entry.link}
										title={entry.label}
										className={LINK_COLOR}
									>
										<span>{entry.label}</span>
									</Link>
								</SidebarMenuSubButton>
							</SidebarMenuSubItem>
						))}
					</SidebarMenuSub>
				</CollapsibleContent>
			</SidebarMenuItem>
		</Collapsible>
	);
}
