import { Settings } from "lucide-react";
import { useTranslations } from "use-intl";
import IconLink from "@/components/custom/app-shell/header/icon-link";
import PreferenceLink from "@/components/custom/app-shell/header/preference-link";
import SignInButton from "@/components/custom/auth/sign-in-button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** One row for a learner without an account, the reverse of the phone top bar: the sign-in pill on the left, then the Preference link (Postavke is one tab away). With sign-in off Postavke gets its own link. On the icon rail the pill is hidden and the Preference link stacks above the Google icon. */
export default function SidebarSignedOutAccount() {
	const t = useTranslations("settings");
	const tCommon = useTranslations("common");
	const { signInAvailable } = useAuthStatus();

	return (
		<div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
			<SignInButton
				variant="pill"
				className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden"
			/>

			<PreferenceLink />

			{!signInAvailable && (
				<IconLink to="/postavke" icon={Settings} label={t("title")} />
			)}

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
