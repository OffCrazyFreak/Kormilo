import { Link } from "@tanstack/react-router";
import { WifiOff } from "lucide-react";
import { useTranslations } from "use-intl";
import NauticalFact from "@/components/custom/surprises/nautical-fact";
import { Button } from "@/components/ui/button";

/** What the service worker shows for a page that is neither online nor opened before. */
export default function OfflinePage() {
	const t = useTranslations("pwaPage");

	return (
		<main className="mx-auto flex min-h-svh max-w-xl flex-col items-start justify-center px-4 py-10 sm:px-6">
			<span className="grid size-14 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
				<WifiOff className="size-7" aria-hidden="true" />
			</span>

			<h1 className="mt-4 font-serif text-3xl leading-tight">{t("title")}</h1>
			<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
				{t("description")}
			</p>

			<div className="mt-8 flex flex-col gap-2 sm:flex-row">
				<Button
					size="primary"
					type="button"
					onClick={() => window.location.reload()}
					className="text-[1rem] px-3"
				>
					{t("retry")}
				</Button>
				<Button
					size="primary"
					asChild
					variant="ghost"
					className="text-[1rem] px-3"
				>
					<Link to="/pocetna">{t("home")}</Link>
				</Button>
			</div>

			<NauticalFact />
		</main>
	);
}
