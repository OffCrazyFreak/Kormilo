import { Link } from "@tanstack/react-router";
import { LifeBuoy } from "lucide-react";
import { useTranslations } from "use-intl";
import NauticalFact from "@/components/custom/surprises/nautical-fact";
import { Button } from "@/components/ui/button";

/** Lost at sea, gently: what went wrong, the way home and a bit of trivia for the trouble. */
export default function NotFoundPage() {
	const t = useTranslations("layout");
	const tSurprises = useTranslations("surprises.notFound");

	return (
		<main className="mx-auto flex min-h-svh max-w-xl flex-col items-start justify-center px-4 py-10 sm:px-6">
			<span className="grid size-14 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
				<LifeBuoy className="size-7" aria-hidden="true" />
			</span>

			<p className="mt-4 font-mono text-[0.8rem] tracking-[0.2em] text-muted-foreground">
				404
			</p>
			<h1 className="mt-1 font-serif text-3xl leading-tight">
				{tSurprises("title")}
			</h1>
			<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
				{tSurprises("description")}
			</p>

			<Button size="primary" asChild className="mt-8 px-3 text-[1rem]">
				<Link to="/">{t("backHome")}</Link>
			</Button>

			<NauticalFact />
		</main>
	);
}
