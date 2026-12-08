import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "use-intl";
import AreaIcon from "@/components/custom/content/area-icon";
import type { IArea } from "@/content/types";

export interface IWeakArea {
	area: IArea;
	accuracy: number;
	answered: number;
}

interface IWeakAreasCardProps {
	areas: IWeakArea[];
}

export default function WeakAreasCard({ areas }: IWeakAreasCardProps) {
	const t = useTranslations("home.weakAreas");

	return (
		<section
			aria-labelledby="weak-areas-title"
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<h2 id="weak-areas-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			{areas.length === 0 ? (
				<p className="mt-2 text-[0.92rem] leading-relaxed text-muted-foreground">
					{t("empty")}
				</p>
			) : (
				<ul className="mt-3 space-y-2">
					{areas.map(({ area, accuracy, answered }) => (
						<li key={area.slug}>
							<Link
								to="/vjezba/serija"
								search={{ mode: "podrucje", area: area.slug, length: 10 }}
								className="flex min-h-14 items-center gap-3 rounded-xl border border-border px-3 py-2 text-foreground outline-none hover:border-ocean/40 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:border-[#4cc2ff]/50"
							>
								<AreaIcon
									name={area.icon}
									className="size-5 shrink-0 text-ocean dark:text-[#4cc2ff]"
								/>
								<span className="min-w-0 flex-1">
									<span className="block text-[0.95rem] font-semibold leading-snug">
										{area.title}
									</span>
									<span className="text-[0.8rem] text-muted-foreground">
										{t("stats", {
											percent: Math.round(accuracy * 100),
											answered,
										})}
									</span>
								</span>
								<ArrowRight
									className="size-4 shrink-0 text-muted-foreground"
									aria-hidden="true"
								/>
							</Link>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}
