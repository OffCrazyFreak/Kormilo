import { useTranslations } from "use-intl";
import BadgeMedal from "@/features/progress/components/badge-medal";
import { BADGES, type BadgeId } from "@/features/progress/constants/badges";

interface IBadgesSectionProps {
	earned: Record<string, number>;
	fresh: readonly BadgeId[];
}

export default function BadgesSection({ earned, fresh }: IBadgesSectionProps) {
	const t = useTranslations("progress.badgeSection");
	const count = BADGES.filter((badge) => earned[badge.id] !== undefined).length;

	return (
		<section aria-labelledby="badges-title">
			<div className="flex items-baseline justify-between gap-3">
				<h2 id="badges-title" className="font-serif text-xl">
					{t("title")}
				</h2>
				<span className="text-[0.85rem] text-muted-foreground">
					{t("count", { count, total: BADGES.length })}
				</span>
			</div>
			<p className="mt-1 text-[0.9rem] text-muted-foreground">
				{t("description")}
			</p>

			<ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
				{BADGES.map((badge) => (
					<BadgeMedal
						key={badge.id}
						badge={badge}
						earnedAt={earned[badge.id]}
						fresh={fresh.includes(badge.id)}
					/>
				))}
			</ul>
		</section>
	);
}
