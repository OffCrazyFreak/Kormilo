import { useTranslations } from "use-intl";
import { procedure } from "@/features/landing/constants/landing-content";

export default function ProcedureSection() {
	const t = useTranslations("landing.procedure");

	return (
		<section id="route">
			<div>
				<h2>{t.rich("title", { accent: (chunks) => <em>{chunks}</em> })}</h2>
				<ol>
					{procedure.map(({ id }) => (
						<li key={id}>
							<b>{t(`steps.${id}.title`)}</b>
							<p>{t(`steps.${id}.detail`)}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
