import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { IAppNavItem } from "@/components/custom/app-shell/app-nav-items";
import {
	APP_NAV_SECTIONS,
	activeNavLink,
} from "@/components/custom/app-shell/app-nav-links";
import useNavBadges from "@/components/custom/app-shell/use-nav-badges";
import { Badge } from "@/components/ui/badge";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	SidebarMenuAction,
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
	/** Where the learner is now: the path, plus `?mode=` on a practice set. */
	current: string;
	/** Only one section is open at a time, so the sidebar decides which. */
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

/** A plain link, or a section whose label goes to its overview and whose chevron opens its subpages. */
export default function SidebarNavItem({
	item,
	current,
	open,
	onOpenChange,
}: ISidebarNavItemProps) {
	const { to, label, icon: Icon } = item;
	const section = APP_NAV_SECTIONS[to];
	const { open: sidebarOpen, setOpen: setSidebarOpen } = useSidebar();
	const badgeFor = useNavBadges();

	const active = current === to || current.startsWith(`${to}/`);

	if (!section) {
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

	const activeLink = active ? activeNavLink(section.links, current) : undefined;

	return (
		<Collapsible
			asChild
			open={open}
			onOpenChange={onOpenChange}
			className="group/collapsible"
		>
			<SidebarMenuItem>
				<SidebarMenuButton asChild isActive={active} tooltip={label}>
					<Link
						{...section.overview}
						className={LINK_COLOR}
						onClick={(event) => {
							// On the icon rail the subpages have no room, so the first tap opens the sidebar instead.
							if (!sidebarOpen) {
								event.preventDefault();
								setSidebarOpen(true);
							}

							// Going to a section's overview opens it, also when another section's chevron was used last.
							onOpenChange(true);
						}}
					>
						<Icon aria-hidden="true" />
						<span>{label}</span>
					</Link>
				</SidebarMenuButton>

				<CollapsibleTrigger asChild>
					<SidebarMenuAction
						aria-label={`${open ? "Zatvori" : "Otvori"}: ${label}`}
					>
						<ChevronRight
							aria-hidden="true"
							className="transition-transform group-data-[state=open]/collapsible:rotate-90 motion-reduce:transition-none"
						/>
					</SidebarMenuAction>
				</CollapsibleTrigger>

				<CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none">
					<SidebarMenuSub>
						{section.links.map((entry) => {
							const badge = badgeFor(entry);

							return (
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
											<span className="min-w-0 flex-1 truncate">
												{entry.label}
											</span>
											{badge && (
												<Badge
													variant="secondary"
													className="shrink-0 px-1.5 tabular-nums"
												>
													{badge}
												</Badge>
											)}
										</Link>
									</SidebarMenuSubButton>
								</SidebarMenuSubItem>
							);
						})}
					</SidebarMenuSub>
				</CollapsibleContent>
			</SidebarMenuItem>
		</Collapsible>
	);
}
