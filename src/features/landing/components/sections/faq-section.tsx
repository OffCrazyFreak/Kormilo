import { useTranslations } from "use-intl";
import { faqs } from "@/features/landing/constants/landing-content";

export default function FaqSection() {
	const t = useTranslations("landing.faq");

	return (
		<section id="faq">
			<h2>{t.rich("title", { accent: (chunks) => <em>{chunks}</em> })}</h2>
			<div>
				{faqs.map((item) => (
					<details name="landing-faq" key={item}>
						<summary>{t(`items.${item}.question`)}</summary>
						<p>{t(`items.${item}.answer`)}</p>
					</details>
				))}
			</div>
		</section>
	);
}
