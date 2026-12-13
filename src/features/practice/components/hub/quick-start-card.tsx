import { Link } from "@tanstack/react-router";
import { ArrowRight, Zap } from "lucide-react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";

interface IQuickStartCardProps {
	dueCount: number;
}

export default function QuickStartCard({ dueCount }: IQuickStartCardProps) {
	const t = useTranslations("practice");

	return (
		<section
			aria-labelledby="quick-start-title"
			className="relative overflow-hidden rounded-[1rem] bg-brand p-4 text-[#eaf3ff] dark:ring-1 dark:ring-white/15"
		>
			<p className="flex items-center gap-2 font-mono text-[0.74rem] tracking-[0.2em] text-[#ffb43c]">
				<Zap className="size-4" aria-hidden="true" />
				{t("quickStart.eyebrow")}
			</p>
			<h2
				id="quick-start-title"
				className="mt-2 font-serif text-2xl leading-tight text-white sm:text-[1.7rem]"
			>
				{t("quickSet")}
			</h2>
			<p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-[#eaf3ff]/80">
				{t("quickStart.description")}
				{dueCount > 0 && ` ${t("quickStart.due", { count: dueCount })}`}
			</p>

			<Button
				asChild
				className="mt-4 h-12 rounded-full bg-[#00aef3] px-6 text-[1rem] font-semibold text-[#002c78] hover:bg-[#4cc2ff] dark:border dark:border-[#4cc2ff]/40 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 dark:hover:text-primary-foreground"
			>
				<Link to="/vjezba/serija" search={{ mode: "mjesovito", length: 10 }}>
					{t("quickStart.start")}
					<ArrowRight className="size-4" aria-hidden="true" />
				</Link>
			</Button>
		</section>
	);
}
