import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import DeleteAccountDialog from "@/features/account/components/delete-account-dialog";
import DangerRow from "@/features/account/components/settings/danger-row";
import useDeleteAccount from "@/features/account/hooks/use-delete-account";

/** Deleting the account and its saved progress, behind a confirm dialog. */
export default function DeleteAccountRow() {
	const t = useTranslations("account");
	const deletion = useDeleteAccount();

	return (
		<DangerRow
			title={t("deleteDialog.confirm")}
			description={t.rich("deletion.description", {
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
	);
}
