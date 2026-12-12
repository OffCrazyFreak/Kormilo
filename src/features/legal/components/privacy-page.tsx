import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import LegalPage from "@/features/legal/components/legal-page";
import LegalSection from "@/features/legal/components/legal-section";
import { CONTACT_URL } from "@/features/legal/constants/legal";

const SUMMARY = [
	"local",
	"google",
	"deletion",
	"analytics",
	"noTracking",
] as const;

function contactLink(chunks: ReactNode) {
	return (
		<a href={CONTACT_URL} target="_blank" rel="noreferrer">
			{chunks}
		</a>
	);
}

export default function PrivacyPage() {
	const t = useTranslations("legal.privacy");

	return (
		<LegalPage
			eyebrow={t("eyebrow")}
			title={t("title")}
			summary={SUMMARY.map((id) => ({ id, text: t(`summary.${id}`) }))}
		>
			<LegalSection title={t("whoWeAre.title")}>
				<p>{t("whoWeAre.body")}</p>
			</LegalSection>

			<LegalSection title={t("signedOut.title")}>
				<p>
					{t.rich("signedOut.intro", {
						b: (chunks) => <strong>{chunks}</strong>,
					})}
				</p>
				<ul>
					<li>{t("signedOut.profile")}</li>
					<li>{t("signedOut.answers")}</li>
					<li>{t("signedOut.exams")}</li>
				</ul>
				<p>{t("signedOut.browserMemory")}</p>
				<p>{t("signedOut.notSent")}</p>
			</LegalSection>

			<LegalSection title={t("signedIn.title")}>
				<p>{t("signedIn.intro")}</p>
				<ul>
					<li>{t("signedIn.identity")}</li>
					<li>{t("signedIn.progress")}</li>
					<li>{t("signedIn.tokens")}</li>
					<li>{t("signedIn.session")}</li>
					<li>{t("signedIn.reminder")}</li>
				</ul>
				<p>{t("signedIn.sync")}</p>
				<p>{t("signedIn.cookies")}</p>
			</LegalSection>

			<LegalSection title={t("analytics.title")}>
				<p>{t("analytics.intro")}</p>
				<ul>
					<li>{t("analytics.pages")}</li>
					<li>{t("analytics.clicks")}</li>
					<li>{t("analytics.steps")}</li>
					<li>{t("analytics.speed")}</li>
				</ul>
				<p>{t("analytics.server")}</p>
				<p>{t("analytics.hash")}</p>
				<p>{t("analytics.optOut")}</p>
				<p>{t("analytics.legalBasis")}</p>
			</LegalSection>

			<LegalSection title={t("retention.title")}>
				<p>{t("retention.purpose")}</p>
				<p>{t("retention.legalBasis")}</p>
			</LegalSection>

			<LegalSection title={t("processors.title")}>
				<ul>
					<li>{t("processors.google")}</li>
					<li>{t("processors.netlify")}</li>
					<li>{t("processors.database")}</li>
					<li>{t("processors.push")}</li>
					<li>{t("processors.posthog")}</li>
					<li>{t("processors.sentry")}</li>
				</ul>
				<p>{t("processors.hostingLogs")}</p>
				<p>{t("processors.outsideEu")}</p>
			</LegalSection>

			<LegalSection title={t("deletion.title")}>
				<p>
					{t.rich("deletion.intro", {
						link: (chunks) => <Link to="/racun">{chunks}</Link>,
					})}
				</p>
				<ul>
					<li>{t("deletion.unlinksGoogle")}</li>
					<li>{t("deletion.removesSessions")}</li>
					<li>{t("deletion.removesProfile")}</li>
					<li>{t("deletion.removesReminder")}</li>
					<li>{t("deletion.anonymises")}</li>
				</ul>
				<p>{t("deletion.whatStays")}</p>
				<p>{t.rich("deletion.noAccess", { link: contactLink })}</p>
			</LegalSection>

			<LegalSection title={t("rights.title")}>
				<p>{t.rich("rights.body", { link: contactLink })}</p>
				<p>
					{t.rich("rights.terms", {
						link: (chunks) => <Link to="/uvjeti">{chunks}</Link>,
					})}
				</p>
			</LegalSection>
		</LegalPage>
	);
}
