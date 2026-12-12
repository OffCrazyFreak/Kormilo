import BadgeMedal from "@/features/progress/components/badge-medal";
import type { Badge } from "@/features/progress/constants/badges";
import type { IBadgeProgress } from "@/features/progress/utils/badge-types";

interface IBadgeEntry {
	badge: Badge;
	earnedAt: number | undefined;
	progress: IBadgeProgress;
}

interface IBadgeGroupProps {
	title: string;
	entries: IBadgeEntry[];
	compact?: boolean;
}

export default function BadgeGroup({
	title,
	entries,
	compact = false,
}: IBadgeGroupProps) {
	if (entries.length === 0) {
		return null;
	}

	return (
		<>
			<h3 className="mt-4 text-[0.9rem] font-semibold">{title}</h3>
			<ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{entries.map((entry) => (
					<BadgeMedal key={entry.badge.id} {...entry} compact={compact} />
				))}
			</ul>
		</>
	);
}
