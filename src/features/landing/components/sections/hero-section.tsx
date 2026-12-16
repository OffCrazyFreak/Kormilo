import { Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, PencilLine } from "lucide-react";
import { useTranslations } from "use-intl";
import BrandMark from "@/components/custom/layout/brand-mark";
import { studyLinks } from "@/components/custom/layout/header";
import LandingCtas from "../landing-ctas";

const icons = { lessons: BookOpen, practice: PencilLine, exam: ClipboardCheck };
export default function HeroSection() {
	const t = useTranslations("landing");
	const nav = useTranslations("layout.header.nav");
	return (
		<section id="hero">
			<h1>
				<span className="sr-only">Kormilo</span>
				<span aria-hidden>
					K<BrandMark className="inline-block" />
					rmilo
				</span>
			</h1>
			<div>
				<small>{t("hero.eyebrow")}</small>
				<h2>
					{t.rich("hero.title", {
						br: () => <br />,
						accent: (chunks) => <em>{chunks}</em>,
					})}
				</h2>
			</div>
			<div className="cta">
				<LandingCtas />
				<span>{t("cta.freeNote")}</span>
			</div>
			<nav className="shortcuts" aria-label={t("hero.try")}>
				<strong>{t("hero.try")}</strong>
				{studyLinks.map(({ to, labelKey }) => {
					const Icon = icons[labelKey];
					return (
						<Link key={to} to={to}>
							<Icon aria-hidden size={17} />
							{nav(labelKey)}
						</Link>
					);
				})}
			</nav>
		</section>
	);
}
