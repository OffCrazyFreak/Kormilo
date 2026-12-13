import { Settings } from "lucide-react";
import { useTranslations } from "use-intl";
import IconLink from "@/components/custom/app-shell/icon-link";
import PreferenceLink from "@/components/custom/app-shell/preference-link";
import SignInButton from "@/components/custom/auth/sign-in-button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** One row for a learner without an account, as in the phone top bar: the Preference link, then the sign-in pill (Postavke is one tab away). With sign-in off Postavke gets its own link. On the icon rail the icons stack. */
export default function SidebarSignedOutAccount() {
	const t = useTranslations("settings");
	const tCommon = useTranslations("common");
	const { googleSignIn } = useAuthStatus();

	return (
		<div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
			<PreferenceLink />

			{!googleSignIn && (
				<IconLink to="/postavke" icon={Settings} label={t("title")} />
			)}

			<SignInButton
				variant="pill"
				className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden"
			/>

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
