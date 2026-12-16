import { useTranslations } from "use-intl";
import LandingCtas from "@/features/landing/components/landing-ctas";

export default function FinalCtaSection() {
	const t = useTranslations("landing.finalCta");

	return (
		<section id="end">
			<h2 id="pocni">
				{t.rich("title", {
					accent: (chunks) => (
						<>
							<br />
							<em>{chunks}</em>
						</>
					),
				})}
			</h2>
			<p>{t("description")}</p>
			<LandingCtas />
		</section>
	);
}
