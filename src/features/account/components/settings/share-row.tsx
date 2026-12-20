import { useTranslations } from "use-intl";
import SettingRow from "@/components/custom/settings-list/setting-row";
import ShareButton from "@/components/custom/share/share-button";
import { withLocale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/seo/site";

/** Lets a learner pass Kormilo on to someone else who is taking the exam. */
export default function ShareRow() {
	const t = useTranslations("settings.app.share");
	const locale = useAppLocale();

	return (
		<SettingRow title={t("title")} description={t("description")}>
			<ShareButton
				variant="outline"
				subject="app"
				label={t("action")}
				title={SITE_NAME}
				text={t("text")}
				url={`${SITE_ORIGIN}${withLocale("/", locale)}`}
			/>
		</SettingRow>
	);
}
