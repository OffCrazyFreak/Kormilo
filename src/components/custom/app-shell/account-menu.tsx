import { UserRound } from "lucide-react";
import AccountAvatar from "@/components/custom/app-shell/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu-content";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";

const ROUND_BUTTON =
	"grid size-11 place-items-center overflow-hidden rounded-full border border-ink/20 bg-card text-primary outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:border-white/20";

/** "Prijava" for an anonymous learner, a menu with Račun and Odjava once signed in; nothing while sign-in is off. */
export default function AccountMenu() {
	const { googleSignIn, viewer } = useAuthStatus();

	if (viewer.status === "loading") {
		return <span className="size-11" aria-hidden="true" />;
	}

	if (viewer.status === "anonymous") {
		if (!googleSignIn) {
			return null;
		}

		return (
			<button
				type="button"
				onClick={() => signInWithGoogle()}
				aria-label="Prijava Googleom"
				title="Prijava Googleom"
				className={ROUND_BUTTON}
			>
				<UserRound className="size-5" aria-hidden="true" />
			</button>
		);
	}

	const { user } = viewer;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={`Račun: ${user.name}`}
				className={ROUND_BUTTON}
			>
				<AccountAvatar user={user} />
			</DropdownMenuTrigger>

			<AccountMenuContent user={user} />
		</DropdownMenu>
	);
}
