import BadgeMedal from "@/features/progress/components/badge-medal";
import type { Badge } from "@/features/progress/constants/badges";
import type { IBadgeProgress } from "@/features/progress/utils/badge-types";

interface ILockedBadgeEntry {
	badge: Badge;
	progress: IBadgeProgress;
}

interface IBadgeGroupProps {
	title?: string;
	entries: ILockedBadgeEntry[];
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
			{title && <h3 className="mt-4 text-[0.9rem] font-semibold">{title}</h3>}
			<ul className="mt-2 md:grid md:grid-cols-2 md:gap-x-8">
				{entries.map((entry) => (
					<BadgeMedal key={entry.badge.id} {...entry} compact={compact} />
				))}
			</ul>
		</>
	);
}
