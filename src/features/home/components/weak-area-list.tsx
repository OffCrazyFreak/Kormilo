import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import type { IWeakArea } from "@/features/home/utils/weak-area-list";

interface IWeakAreaListProps {
	areas: IWeakArea[];
}

/** The areas under 70 percent as plain divided rows, each opening practice for that area; nothing when there are none. */
export default function WeakAreaList({ areas }: IWeakAreaListProps) {
	const t = useTranslations("home.focus");

	if (areas.length === 0) {
		return null;
	}

	return (
		<div className="mt-8">
			<h3 className="text-[0.95rem] font-semibold">{t("areasTitle")}</h3>

			<ul className="mt-2 border-t border-border">
				{areas.map(({ area, accuracy, answered }) => (
					<li key={area.slug} className="border-b border-border">
						<Link
							to="/vjezba/serija"
							search={{ mode: "podrucje", area: area.slug, length: 10 }}
							className="flex min-h-11 items-center gap-3 py-2 pl-3 text-foreground focus-visible:outline-hidden hover:bg-accent/50 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:-outline-offset-2 focus-visible:ring-inset"
						>
							<span className="min-w-0 flex-1">
								<span className="block font-semibold leading-snug">
									{area.title}
								</span>
								<span className="block text-[0.82rem] text-muted-foreground">
									{t("areaStats", {
										percent: Math.floor(accuracy * 100 + 1e-9),
										answered,
									})}
								</span>
							</span>
							<ChevronRight
								className="size-4 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
