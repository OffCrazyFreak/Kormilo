import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import {
	APP_NAV_ITEMS,
	type AppNavPath,
} from "@/components/custom/app-shell/navigation/app-nav-items";
import { APP_NAV_SECTIONS } from "@/components/custom/app-shell/navigation/app-nav-links";
import useCurrentNavKey from "@/components/custom/app-shell/navigation/use-current-nav-key";
import SidebarAccount from "@/components/custom/app-shell/sidebar/sidebar-account";
import SidebarCoffeeButton from "@/components/custom/app-shell/sidebar/sidebar-coffee-button";
import SidebarNavItem from "@/components/custom/app-shell/sidebar/sidebar-nav-item";
import SidebarSearchButton from "@/components/custom/app-shell/sidebar/sidebar-search-button";
import SidebarSupportButton from "@/components/custom/app-shell/sidebar/sidebar-support-button";
import BrandMark from "@/components/custom/layout/brand/brand-mark";
import Wordmark from "@/components/custom/layout/brand/wordmark";
import ScrollFade from "@/components/custom/scroll-fade/scroll-fade";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarMenu,
	SidebarTrigger,
} from "@/components/ui/sidebar";

/** The section that holds the current page, if any. */
function sectionOf(current: string): AppNavPath | null {
	const paths = Object.keys(APP_NAV_SECTIONS) as AppNavPath[];

	return (
		paths.find((to) => current === to || current.startsWith(`${to}/`)) ?? null
	);
}

interface IAppSidebarProps {
	onSearch: (() => void) | undefined;
}

/** The left sidebar from lg: logo, name and trigger, the five sections, then coffee, support and the account slot; Preference, Postavke and the language live in the account menu or, signed out, in the account slot and Postavke. On the icon rail the trigger sits under the logo. */
export default function AppSidebar({ onSearch }: IAppSidebarProps) {
	const contentRef = useRef<HTMLDivElement>(null);
	const current = useCurrentNavKey();
	const t = useTranslations("common");
	const routeSection = sectionOf(current);
	const [wasInSection, setWasInSection] = useState(routeSection);
	// Until the learner opens or closes one, the open section is the one the page is in; entering or leaving a section hands it back to the route.
	const [chosen, setChosen] = useState<{ section: AppNavPath | null } | null>(
		null,
	);

	if (wasInSection !== routeSection) {
		setWasInSection(routeSection);
		setChosen(null);
	}

	const openSection = chosen ? chosen.section : routeSection;

	return (
		<Sidebar collapsible="icon" className="[view-transition-name:nav-rail]">
			<SidebarHeader>
				<div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
					<Link
						to="/"
						aria-label={t("homeLinkLabel")}
						className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-1.5 focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-sidebar-ring/60 group-data-[collapsible=icon]:flex-none"
					>
						<span className="hidden group-data-[collapsible=icon]:inline">
							<BrandMark />
						</span>
						<span className="overflow-hidden group-data-[collapsible=icon]:hidden">
							<Wordmark />
						</span>
					</Link>

					<SidebarTrigger className="shrink-0" />
				</div>

				{onSearch && <SidebarSearchButton onClick={onSearch} />}
			</SidebarHeader>

			<div className="relative flex min-h-0 flex-1 flex-col">
				<SidebarContent ref={contentRef} className="scroll-py-12">
					<SidebarGroup>
						<nav aria-label={t("mainNavigation")}>
							<SidebarMenu>
								{APP_NAV_ITEMS.map((item) => (
									<SidebarNavItem
										key={item.to}
										item={item}
										current={current}
										open={openSection === item.to}
										onOpenChange={(open) =>
											setChosen({ section: open ? item.to : null })
										}
									/>
								))}
							</SidebarMenu>
						</nav>
					</SidebarGroup>
				</SidebarContent>

				<ScrollFade
					targetRef={contentRef}
					side="top"
					className="from-sidebar h-12"
				/>
				<ScrollFade targetRef={contentRef} className="from-sidebar h-12" />
			</div>

			<SidebarFooter>
				<SidebarMenu>
					<SidebarCoffeeButton />
					<SidebarSupportButton />
					<SidebarAccount />
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
