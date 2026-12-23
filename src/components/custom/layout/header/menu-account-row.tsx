import { ChevronsUpDown } from "lucide-react";
import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-menu/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu/account-menu-content";
import usePreloadPreference from "@/components/custom/app-shell/account-menu/use-preload-preference";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/project-config";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

const ROW = "flex h-12 w-full items-center gap-2 rounded-lg px-3";
const AVATAR =
	"grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-tint text-ink";

/** The signed-in learner in the phone menu sheet, the same row as the sidebar footer: photo, name and e-mail, opening the account menu. Nothing for an anonymous learner, whose "Prijava" sits in the header. */
export default function MenuAccountRow() {
	const { viewer } = useAuthStatus();
	const t = useTranslations("appShell.accountMenu");
	const preloadPreference = usePreloadPreference();

	if (viewer.status === "loading" && viewer.hint) {
		return (
			<div className={cn(ROW, NO_CAPTURE_CLASS)} aria-hidden="true">
				<span className={AVATAR}>
					<AccountAvatar user={viewer.hint} />
				</span>
				<span className="min-w-0 flex-1 truncate font-semibold">
					{viewer.hint.name}
				</span>
			</div>
		);
	}

	if (viewer.status !== "signed-in") {
		return null;
	}

	const { user } = viewer;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={t("triggerLabel", { name: user.name })}
				className={cn(
					ROW,
					"text-left transition-colors hover:bg-tint",
					NO_CAPTURE_CLASS,
				)}
				{...preloadPreference}
			>
				<span className={AVATAR}>
					<AccountAvatar user={user} />
				</span>
				<span className="grid min-w-0 flex-1 leading-tight">
					<span className="truncate font-semibold text-ink">{user.name}</span>
					<span className="truncate text-xs text-ink/70">{user.email}</span>
				</span>
				<ChevronsUpDown aria-hidden="true" className="size-4 shrink-0" />
			</DropdownMenuTrigger>

			<AccountMenuContent user={user} />
		</DropdownMenu>
	);
}
