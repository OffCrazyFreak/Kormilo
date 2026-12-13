import { Search } from "lucide-react";
import { useTranslations } from "use-intl";
import useSearchShortcutHint from "@/components/custom/search/use-search-shortcut-hint";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

interface ISidebarSearchButtonProps {
	onClick: () => void;
}

/** The search row under the logo, with the shortcut of the learner's keyboard. */
export default function SidebarSearchButton({
	onClick,
}: ISidebarSearchButtonProps) {
	const t = useTranslations("search");
	const shortcutHint = useSearchShortcutHint();

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<SidebarMenuButton
					variant="outline"
					className="h-9 rounded-full border border-ink/20 px-4 shadow-none hover:shadow-none dark:border-white/20 [&>svg]:size-[18px] group-data-[collapsible=icon]:[&>svg]:size-4"
					tooltip={t("title")}
					onClick={onClick}
					aria-haspopup="dialog"
					aria-keyshortcuts="Control+K Meta+K"
				>
					<Search aria-hidden="true" />
					<span>{t("title")}</span>
					<span
						aria-hidden="true"
						className="ml-auto font-mono text-[0.7rem] text-sidebar-foreground/70 group-data-[collapsible=icon]:hidden"
					>
						{shortcutHint}
					</span>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
