import { useTranslations } from "use-intl";
import InstallCard from "@/components/custom/pwa/install-card";
import InstallPerk from "@/components/custom/pwa/install-perk";

export default function PwaSection() {
	const t = useTranslations("landing.pwa");

	return (
		<section id="phone">
			<div>
				<h2>{t("title")}</h2>
				<div className="install-perk">
					<InstallPerk />
				</div>
				<b>{t("perks.offline.title")}</b>
				<p>{t("perks.offline.description")}</p>
				<div className="install-card">
					<InstallCard permanent />
				</div>
			</div>
			<figure>
				<img
					src="/screenshots/screenshot-wide.png"
					alt={t("desktopScreenshotAlt")}
					width={1920}
					height={1080}
					loading="lazy"
				/>
				<img
					src="/screenshots/screenshot-narrow.png"
					alt={t("mobileScreenshotAlt")}
					width={390}
					height={844}
					loading="lazy"
				/>
			</figure>
		</section>
	);
}
