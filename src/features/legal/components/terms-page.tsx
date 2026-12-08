import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import LegalPage from "@/features/legal/components/legal-page";
import LegalSection from "@/features/legal/components/legal-section";
import { CONTACT_URL } from "@/features/legal/constants/legal";

const SUMMARY = ["unofficial", "estimate", "officialSources"] as const;

function contactLink(chunks: ReactNode) {
	return (
		<a href={CONTACT_URL} target="_blank" rel="noreferrer">
			{chunks}
		</a>
	);
}

export default function TermsPage() {
	const t = useTranslations("legal.terms");

	return (
		<LegalPage
			eyebrow={t("eyebrow")}
			title={t("title")}
			summary={SUMMARY.map((id) => ({ id, text: t(`summary.${id}`) }))}
		>
			<LegalSection title={t("about.title")}>
				<p>{t("about.body")}</p>
				<p>{t("about.unofficial")}</p>
			</LegalSection>

			<LegalSection title={t("estimate.title")}>
				<p>
					{t.rich("estimate.body", {
						b: (chunks) => <strong>{chunks}</strong>,
					})}
				</p>
			</LegalSection>

			<LegalSection title={t("sources.title")}>
				<ul>
					<li>{t("sources.lessons")}</li>
					<li>{t("sources.oralCards")}</li>
					<li>{t("sources.changes")}</li>
				</ul>
				<p>
					{t.rich("sources.precedence", {
						b: (chunks) => <strong>{chunks}</strong>,
					})}
				</p>
			</LegalSection>

			<LegalSection title={t("errors.title")}>
				<p>{t.rich("errors.body", { link: contactLink })}</p>
			</LegalSection>

			<LegalSection title={t("usage.title")}>
				<ul>
					<li>{t("usage.ownStudy")}</li>
					<li>{t("usage.noAbuse")}</li>
					<li>{t("usage.asIs")}</li>
					<li>{t("usage.changes")}</li>
				</ul>
				<p>
					{t.rich("usage.privacy", {
						link: (chunks) => <Link to="/privatnost">{chunks}</Link>,
					})}
				</p>
			</LegalSection>
		</LegalPage>
	);
}
