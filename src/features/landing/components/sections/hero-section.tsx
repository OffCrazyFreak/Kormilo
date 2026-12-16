import { Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, PencilLine } from "lucide-react";
import { useTranslations } from "use-intl";
import { studyLinks } from "@/components/custom/layout/header";
import Wordmark from "@/components/custom/layout/wordmark";
import LandingCtas from "../landing-ctas";

const icons = { lessons: BookOpen, practice: PencilLine, exam: ClipboardCheck };
export default function HeroSection() {
	const t = useTranslations("landing");
	const nav = useTranslations("layout.header.nav");
	return (
		<section id="hero">
			<span className="riva-wordmark">
				<Wordmark className="text-inherit!" />
			</span>
			<div>
				<h1>
					<small>{t("hero.eyebrow")}</small>
					<span className="riva-slogan">
						{t.rich("hero.title", {
							br: () => <br />,
							accent: (chunks) => <em>{chunks}</em>,
						})}
					</span>
				</h1>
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
