import { useTranslations } from "use-intl";
import BadgeMedal from "@/features/progress/components/badge-medal";
import { BADGES, isVisibleBadge } from "@/features/progress/constants/badges";
import type { IBadgeContext } from "@/features/progress/utils/badge-types";

interface IBadgesSectionProps {
	context: IBadgeContext;
}

// How many locked badges get a full card as "Sljedeće"; the rest are listed smaller below.
const NEXT_COUNT = 3;

const LIST_CLASS = "mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3";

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

			{earned.length > 0 && (
				<>
					<h3 className="mt-4 text-[0.9rem] font-semibold">{t("earned")}</h3>
					<ul className={LIST_CLASS}>
						{earned.map((entry) => (
							<BadgeMedal key={entry.badge.id} {...entry} />
						))}
					</ul>
				</>
			)}

			{next.length > 0 && (
				<>
					<h3 className="mt-4 text-[0.9rem] font-semibold">{t("next")}</h3>
					<ul className={LIST_CLASS}>
						{next.map((entry) => (
							<BadgeMedal key={entry.badge.id} {...entry} />
						))}
					</ul>
				</>
			)}

			{rest.length > 0 && (
				<>
					<h3 className="mt-4 text-[0.9rem] font-semibold">{t("later")}</h3>
					<ul className={LIST_CLASS}>
						{rest.map((entry) => (
							<BadgeMedal key={entry.badge.id} {...entry} compact />
						))}
					</ul>
				</>
			)}
		</section>
	);
}
