import { Link } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-avatar";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import DeleteAccountDialog from "@/features/account/components/delete-account-dialog";
import DangerRow from "@/features/account/components/settings/danger-row";
import useDeleteAccount from "@/features/account/hooks/use-delete-account";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/posthog-config";
import type { IViewer } from "@/lib/auth/auth-status-context";
import useSignOut from "@/lib/auth/use-sign-out";
import { cn } from "@/lib/utils";

interface ISignedInAccountProps {
	user: IViewer;
}

/** The signed-in learner, sign out, and the account deletion in its own danger row. */
export default function SignedInAccount({ user }: ISignedInAccountProps) {
	const t = useTranslations("settings.account");
	const tMenu = useTranslations("appShell.accountMenu");
	const tAccount = useTranslations("account");
	const signOut = useSignOut();
	const deletion = useDeleteAccount();

	return (
		<SettingsSection
			id="racun"
			title={t("title")}
			footer={
				<DangerRow
					title={tAccount("deleteDialog.confirm")}
					description={tAccount.rich("deletion.description", {
						link: (chunks) => (
							<Link
								to="/pravila-privatnosti"
								className="font-medium text-ocean underline underline-offset-2 dark:text-[#4cc2ff]"
							>
								{chunks}
							</Link>
						),
					})}
				>
					<DeleteAccountDialog
						pending={deletion.pending}
						failed={deletion.failed}
						onConfirm={deletion.confirm}
					/>
				</DangerRow>
			}
		>
			<div className={cn("flex items-center gap-3 py-3", NO_CAPTURE_CLASS)}>
				<span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#00aef3] font-semibold text-[#04122a]">
					<AccountAvatar user={user} />
				</span>
				<span className="min-w-0">
					<span className="block truncate font-semibold">{user.name}</span>
					<span className="block truncate text-[0.85rem] text-muted-foreground">
						{user.email}
					</span>
				</span>
			</div>

			<button
				type="button"
				onClick={() => signOut()}
				className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-[0.95rem] font-semibold focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-hidden"
			>
				{tMenu("signOut")}
				<LogOut className="size-5 text-muted-foreground" aria-hidden="true" />
			</button>
		</SettingsSection>
	);
}
