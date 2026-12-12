import { useTranslations } from "use-intl";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import { Skeleton } from "@/components/ui/skeleton";
import AnonymousAccount from "@/features/account/components/settings/anonymous-account";
import SignedInAccount from "@/features/account/components/settings/signed-in-account";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** The account group: who is signed in and how to leave, or the way in for a learner without an account. */
export default function AccountSection() {
	const { viewer } = useAuthStatus();
	const t = useTranslations("settings.account");

	if (viewer.status === "signed-in") {
		return <SignedInAccount user={viewer.user} />;
	}

	if (viewer.status === "loading") {
		return (
			<SettingsSection id="racun" title={t("title")}>
				<Skeleton className="my-3 h-14 w-full rounded-xl" />
			</SettingsSection>
		);
	}

	return <AnonymousAccount />;
}
