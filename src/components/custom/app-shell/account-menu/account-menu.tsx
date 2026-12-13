import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-menu/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu/account-menu-content";
import usePreloadPreference from "@/components/custom/app-shell/account-menu/use-preload-preference";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header/header-circle";
import SignInButton from "@/components/custom/auth/sign-in-button";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/posthog-config";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

/** "Prijava" for an anonymous learner, a menu with Preference, Postavke and Odjava once signed in; nothing while sign-in is off. */
export default function AccountMenu() {
	const { viewer } = useAuthStatus();
	const t = useTranslations("appShell.accountMenu");
	const preloadPreference = usePreloadPreference();

	if (viewer.status === "loading") {
		// The remembered viewer fills the spot while the session loads; it is not clickable until the real session arrives.
		return viewer.hint ? (
			<span className={HEADER_CIRCLE_TAP_AREA} aria-hidden="true">
				<HeaderCircle>
					<AccountAvatar user={viewer.hint} />
				</HeaderCircle>
			</span>
		) : (
			<span className="size-11" aria-hidden="true" />
		);
	}

	if (viewer.status === "anonymous") {
		return <SignInButton variant="pill" />;
	}

	const { user } = viewer;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={t("triggerLabel", { name: user.name })}
				className={cn(HEADER_CIRCLE_TAP_AREA, NO_CAPTURE_CLASS)}
				{...preloadPreference}
			>
				<HeaderCircle>
					<AccountAvatar user={user} />
				</HeaderCircle>
			</DropdownMenuTrigger>

			<AccountMenuContent user={user} />
		</DropdownMenu>
	);
}
