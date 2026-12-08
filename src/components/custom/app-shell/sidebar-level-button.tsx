import { ChevronsUpDown } from "lucide-react";
import { useTranslations } from "use-intl";
import LevelSheet from "@/components/custom/app-shell/level-sheet";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import useProgress from "@/lib/progress/use-progress";

/** The learner's category at the foot of the sidebar; it opens the category sheet. */
export default function SidebarLevelButton() {
	const { progress, ready, level } = useProgress();
	const chosen = ready && progress.targetLevel !== null;
	const t = useTranslations("appShell");
	const title = chosen
		? t("categoryName", { level })
		: t("sidebar.chooseCategory");

	return (
		<SidebarMenuItem>
			<LevelSheet>
				<SidebarMenuButton size="lg" tooltip={title}>
					<span
						aria-hidden="true"
						className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#00aef3] font-mono text-[0.95rem] font-bold text-[#04122a]"
					>
						{chosen ? level : "?"}
					</span>
					<span className="grid flex-1 text-left leading-tight">
						<span className="truncate font-semibold">{title}</span>
						<span className="truncate text-xs text-sidebar-foreground/70">
							{chosen
								? t("sidebar.changeCategory")
								: t("sidebar.whichCategory")}
						</span>
					</span>
					<ChevronsUpDown aria-hidden="true" className="ml-auto" />
				</SidebarMenuButton>
			</LevelSheet>
		</SidebarMenuItem>
	);
}
