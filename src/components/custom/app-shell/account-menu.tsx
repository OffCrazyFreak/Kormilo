import { UserRound } from "lucide-react";
import AccountAvatar from "@/components/custom/app-shell/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu-content";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** "Prijava" for an anonymous learner, a menu with Račun and Odjava once signed in; nothing while sign-in is off. */
export default function AccountMenu() {
	const { googleSignIn, viewer } = useAuthStatus();

	if (viewer.status === "loading") {
		// The remembered viewer fills the spot while the session loads; it is not clickable until the real session arrives.
		return viewer.hint ? (
			<span className={HEADER_CIRCLE_TAP_AREA} aria-hidden="true">
				<HeaderCircle>
					<AccountAvatar user={viewer.hint} />
				</HeaderCircle>
			</span>
		) : (
			<span className="size-10" aria-hidden="true" />
		);
	}

	if (viewer.status === "anonymous") {
		if (!googleSignIn) {
			return null;
		}

		return (
			<Tooltip>
				<TooltipTrigger asChild>
					<button
						type="button"
						onClick={() => signInWithGoogle()}
						aria-label="Prijava Googleom"
						className={HEADER_CIRCLE_TAP_AREA}
					>
						<HeaderCircle>
							<UserRound className="size-4" aria-hidden="true" />
						</HeaderCircle>
					</button>
				</TooltipTrigger>
				<TooltipContent>Prijava Googleom</TooltipContent>
			</Tooltip>
		);
	}

	const { user } = viewer;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={`Račun: ${user.name}`}
				className={HEADER_CIRCLE_TAP_AREA}
			>
				<HeaderCircle>
					<AccountAvatar user={user} />
				</HeaderCircle>
			</DropdownMenuTrigger>

			<AccountMenuContent user={user} />
		</DropdownMenu>
	);
}
