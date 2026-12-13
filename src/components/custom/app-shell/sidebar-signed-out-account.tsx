import { Settings, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "use-intl";
import SidebarIconLink from "@/components/custom/app-shell/sidebar-icon-link";
import SignInButton from "@/components/custom/auth/sign-in-button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

/** One row for a learner without an account: the wide sign-in button and the two page links. On the icon rail the links stack above the Google icon. */
export default function SidebarSignedOutAccount() {
	const t = useTranslations("settings");
	const tCommon = useTranslations("common");

	return (
		<div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
			<SignInButton
				variant="row"
				className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden"
			/>

			<SidebarIconLink
				to="/preference"
				icon={SlidersHorizontal}
				label={t("preference.title")}
			/>
			<SidebarIconLink to="/postavke" icon={Settings} label={t("title")} />

			<div className="hidden group-data-[collapsible=icon]:block">
				<Tooltip>
					<TooltipTrigger asChild>
						<SignInButton variant="icon" />
					</TooltipTrigger>

					<TooltipContent side="right">{tCommon("signIn")}</TooltipContent>
				</Tooltip>
			</div>
		</div>
	);
}
