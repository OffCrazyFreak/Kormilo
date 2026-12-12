import { useTranslations } from "use-intl";
import BadgeGroup from "@/features/progress/components/badge-group";
import { BADGES, isVisibleBadge } from "@/features/progress/constants/badges";
import type { IBadgeContext } from "@/features/progress/utils/badge-types";

interface IBadgesSectionProps {
	context: IBadgeContext;
}

// How many locked badges get a full card as "Sljedeće"; the rest are listed smaller below.
const NEXT_COUNT = 3;

export default function BadgesSection({ context }: IBadgesSectionProps) {
	const t = useTranslations("progress.badgeSection");
	const earnedAt = context.progress.badges;

	const visible = BADGES.filter((badge) =>
		isVisibleBadge(badge, context.level, earnedAt[badge.id] !== undefined),
	).map((badge) => ({
		badge,
		earnedAt: earnedAt[badge.id],
		progress: badge.progress(context),
	}));

	const earned = visible
		.filter((entry) => entry.earnedAt !== undefined)
		.sort((first, second) => (second.earnedAt ?? 0) - (first.earnedAt ?? 0));

	// Closest to its goal first; the sort is stable, so equal progress keeps the list order.
	const locked = visible
		.filter((entry) => entry.earnedAt === undefined)
		.sort(
			(first, second) =>
				second.progress.current / second.progress.goal -
				first.progress.current / first.progress.goal,
		);

	const next = locked.slice(0, NEXT_COUNT);
	const rest = locked.slice(NEXT_COUNT);

	return (
		<section aria-labelledby="badges-title">
			<div className="flex items-baseline justify-between gap-3">
				<h2 id="badges-title" className="font-serif text-xl">
					{t("title")}
				</h2>
				<span className="text-[0.85rem] text-muted-foreground">
					{t("count", { count: earned.length, total: visible.length })}
				</span>
			</div>
			<p className="mt-1 text-[0.9rem] text-muted-foreground">
				{t("description")}
			</p>

			<BadgeGroup title={t("earned")} entries={earned} />
			<BadgeGroup title={t("next")} entries={next} />
			<BadgeGroup title={t("later")} entries={rest} compact />
		</section>
	);
}
