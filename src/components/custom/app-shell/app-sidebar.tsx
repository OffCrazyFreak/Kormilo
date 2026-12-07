import { Link } from "@tanstack/react-router";
import { APP_NAV_ITEMS } from "@/components/custom/app-shell/app-nav-items";
import SidebarAccount from "@/components/custom/app-shell/sidebar-account";
import SidebarLevelButton from "@/components/custom/app-shell/sidebar-level-button";
import SidebarNavItem from "@/components/custom/app-shell/sidebar-nav-item";
import BrandMark from "@/components/custom/layout/brand-mark";
import Wordmark from "@/components/custom/layout/wordmark";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarMenu,
	SidebarTrigger,
} from "@/components/ui/sidebar";

/** The left sidebar from lg: logo, name and trigger, the five sections, then category and account. On the icon rail the trigger sits under the logo. */
export default function AppSidebar() {
	return (
		<Sidebar collapsible="icon" className="[view-transition-name:nav-rail]">
			<SidebarHeader>
				<div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
					<Link
						to="/"
						aria-label="eInstruktor, naslovnica"
						className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-1.5 outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-ring/60 group-data-[collapsible=icon]:flex-none"
					>
						<BrandMark />
						<span className="truncate group-data-[collapsible=icon]:hidden">
							<Wordmark />
						</span>
					</Link>

					<SidebarTrigger className="shrink-0" />
				</div>
			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<nav aria-label="Glavna navigacija">
						<SidebarMenu>
							{APP_NAV_ITEMS.map((item) => (
								<SidebarNavItem key={item.to} item={item} />
							))}
						</SidebarMenu>
					</nav>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<SidebarMenu>
					<SidebarLevelButton />
					<SidebarAccount />
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
