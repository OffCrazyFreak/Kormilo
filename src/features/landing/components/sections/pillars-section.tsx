import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import { pillars } from "@/features/landing/constants/landing-content";

const destinations = {
	learn: "/lekcije",
	practice: "/vjezba",
	exam: "/ispit",
} as const;

export default function PillarsSection() {
	const t = useTranslations("landing.pillars");

	return (
		<section id="lessons">
			<h2>{t.rich("title", { accent: (chunks) => <em>{chunks}</em> })}</h2>
			<div className="paths">
				{pillars.map(({ id, messageKey }) => (
					<Link key={id} id={id} to={destinations[messageKey]}>
						<h3>
							{t(`${messageKey}.name`)} <span aria-hidden="true">↗</span>
						</h3>
						<b>{t(`${messageKey}.tagline`)}</b>
						<p>{t(`${messageKey}.detail`)}</p>
					</Link>
				))}
			</div>
		</section>
	);
}
