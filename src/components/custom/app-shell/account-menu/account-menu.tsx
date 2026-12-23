import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-menu/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu/account-menu-content";
import usePreloadPreference from "@/components/custom/app-shell/account-menu/use-preload-preference";
import {
	HEADER_CIRCLE,
	HEADER_CIRCLE_STATIC,
} from "@/components/custom/app-shell/header/header-control";
import SignInButton from "@/components/custom/auth/sign-in-button";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/project-config";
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
			<span className={HEADER_CIRCLE_STATIC} aria-hidden="true">
				<AccountAvatar user={viewer.hint} />
			</span>
		) : (
			<span className="size-8 md:size-9" aria-hidden="true" />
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
				className={cn(HEADER_CIRCLE, NO_CAPTURE_CLASS)}
				{...preloadPreference}
			>
				<AccountAvatar user={user} />
			</DropdownMenuTrigger>

			<AccountMenuContent user={user} />
		</DropdownMenu>
	);
}
