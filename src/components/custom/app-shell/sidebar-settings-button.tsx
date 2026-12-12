import { Link } from "@tanstack/react-router";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "use-intl";
import useCurrentNavKey from "@/components/custom/app-shell/use-current-nav-key";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

/** The Postavke row at the foot of the sidebar, for everyone. */
export default function SidebarSettingsButton() {
	const t = useTranslations("appShell.sidebar");
	const current = useCurrentNavKey();

	return (
		<SidebarMenuItem>
			<SidebarMenuButton
				asChild
				size="sm"
				isActive={current === "/postavke"}
				tooltip={t("settings")}
				className="text-sidebar-foreground/70 hover:text-sidebar-foreground"
			>
				<Link to="/postavke">
					<SlidersHorizontal aria-hidden="true" />
					<span>{t("settings")}</span>
				</Link>
			</SidebarMenuButton>
		</SidebarMenuItem>
	);
}
