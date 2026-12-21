import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import NauticalFact from "@/components/custom/surprises/nautical-fact";
import { Button } from "@/components/ui/button";

export default function AppNotFoundPage() {
	const t = useTranslations("appShell.notFound");
	const tSurprises = useTranslations("surprises.notFound");
	const tLayout = useTranslations("layout");

	return (
		<PageShell width="narrow">
			<span className="grid size-14 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
				<Compass className="size-7" aria-hidden="true" />
			</span>

			<p className="mt-4 font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
				404
			</p>
			<h1 className="mt-2 font-serif text-3xl leading-tight">{t("title")}</h1>
			<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
				{tSurprises("description")}
			</p>

			<Button size="primary" asChild className="text-[1rem] mt-8 px-3">
				<Link to="/pocetna">{tLayout("backHome")}</Link>
			</Button>

			<NauticalFact />
		</PageShell>
	);
}
