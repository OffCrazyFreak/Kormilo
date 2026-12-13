import { useTranslations } from "use-intl";
import ClearProgressDialog from "@/features/account/components/settings/clear-progress-dialog";
import DangerRow from "@/features/account/components/settings/danger-row";

/** Wiping the progress this browser holds, for a learner without an account. */
export default function ClearProgressRow() {
	const t = useTranslations("settings.data.clear");

	return (
		<DangerRow title={t("title")} description={t("description")}>
			<ClearProgressDialog />
		</DangerRow>
	);
}
