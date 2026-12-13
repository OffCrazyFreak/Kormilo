import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import type { IPlanRow } from "@/features/home/utils/plan-rows";

interface IPlanSectionProps {
	/** The rows after the one that is the band's button. */
	rows: IPlanRow[];
}

/** The rest of the plan as numbered rows on the page, the first of them being number 2 because the band holds number 1. */
export default function PlanSection({ rows }: IPlanSectionProps) {
	const t = useTranslations("home.plan");

	return (
		<section aria-labelledby="plan-title">
			<h2 id="plan-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			<ol className="mt-3 border-t border-border">
				{rows.map((row, index) => (
					<li key={row.id} className="border-b border-border">
						<Link
							{...row.link}
							className="flex min-h-14 items-center gap-3 py-2 text-foreground focus-visible:outline-hidden hover:bg-accent/50 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:-outline-offset-2 focus-visible:ring-inset"
						>
							<span
								aria-hidden="true"
								className="grid size-8 shrink-0 place-items-center rounded-full bg-tint text-[0.9rem] font-semibold text-brand dark:bg-accent dark:text-foreground"
							>
								{index + 2}
							</span>
							<span className="min-w-0 flex-1">
								<span className="block font-semibold leading-snug">
									{row.title}
								</span>
								{row.detail && (
									<span className="block text-[0.85rem] text-muted-foreground">
										{row.detail}
									</span>
								)}
							</span>
							<ChevronRight
								className="size-4 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
						</Link>
					</li>
				))}
			</ol>
		</section>
	);
}
