import { ChevronDown } from "lucide-react";
import { useTranslations } from "use-intl";
import BadgeGroup from "@/features/progress/components/badge-group";
import EarnedBadge from "@/features/progress/components/earned-badge";
import { BADGES, isVisibleBadge } from "@/features/progress/constants/badges";
import type { IBadgeContext } from "@/features/progress/utils/badge-types";

interface IBadgesSectionProps {
	context: IBadgeContext;
}

// How many locked badges stay in view as "Sljedeće"; the rest sit behind "Sve značke".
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
		.flatMap((entry) =>
			entry.earnedAt === undefined
				? []
				: [{ badge: entry.badge, earnedAt: entry.earnedAt }],
		)
		.sort((first, second) => second.earnedAt - first.earnedAt);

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

			{earned.length > 0 && (
				<>
					<h3 className="mt-4 text-[0.9rem] font-semibold">{t("earned")}</h3>
					<ul className="mt-3 flex flex-wrap gap-x-3 gap-y-4">
						{earned.map((entry) => (
							<EarnedBadge key={entry.badge.id} {...entry} />
						))}
					</ul>
				</>
			)}

			<BadgeGroup title={t("next")} entries={next} />

			{rest.length > 0 && (
				<details className="group mt-4">
					<summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-border px-4 font-semibold text-ocean hover:bg-accent dark:text-[#4cc2ff] [&::-webkit-details-marker]:hidden">
						{t("all", { count: rest.length })}
						<ChevronDown
							className="size-4 transition-transform group-open:rotate-180"
							aria-hidden="true"
						/>
					</summary>
					<BadgeGroup entries={rest} compact />
				</details>
			)}
		</section>
	);
}
