import { useTranslations } from "use-intl";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import { Skeleton } from "@/components/ui/skeleton";
import ClearProgressRow from "@/features/account/components/settings/clear-progress-row";
import DeleteAccountRow from "@/features/account/components/settings/delete-account-row";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** The one dangerous row: deleting the account when signed in, or the progress this browser holds when not. */
export default function DataSection() {
	const { viewer } = useAuthStatus();
	const t = useTranslations("settings.data");

	return (
		<SettingsSection
			id="podaci"
			title={t("title")}
			footer={
				viewer.status === "loading" ? (
					<Skeleton className="h-16 w-full rounded-2xl" />
				) : viewer.status === "signed-in" ? (
					<DeleteAccountRow />
				) : (
					<ClearProgressRow />
				)
			}
		/>
	);
}
