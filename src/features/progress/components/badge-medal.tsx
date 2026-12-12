import { useTranslations } from "use-intl";
import BadgeProgressBar from "@/features/progress/components/badge-progress-bar";
import type { Badge } from "@/features/progress/constants/badges";
import { badgeText } from "@/features/progress/utils/badge-text";
import type { IBadgeProgress } from "@/features/progress/utils/badge-types";
import useCourse from "@/lib/content/course-context";
import { cn } from "@/lib/utils";

interface IBadgeMedalProps {
	badge: Badge;
	progress: IBadgeProgress;
	/** A smaller row for badges that are not next in line. */
	compact?: boolean;
}

/** A locked badge as a flat row: its name, the plain requirement and, with steps, a progress bar. */
export default function BadgeMedal({
	badge,
	progress,
	compact = false,
}: IBadgeMedalProps) {
	const t = useTranslations("progress");
	const course = useCourse();
	const Icon = badge.icon;

	// A badge with one step has no progress to show, only the requirement.
	const hasSteps = progress.goal > 1;

	return (
		<li
			className={cn(
				"flex gap-3 border-t border-border py-3",
				compact && "items-center",
			)}
		>
			<span
				className={cn(
					"grid shrink-0 place-items-center rounded-full border-2 border-dashed border-ink/30 text-ink/40 dark:border-white/25 dark:text-white/40",
					compact ? "size-10" : "size-14",
				)}
			>
				<Icon className={compact ? "size-5" : "size-6"} aria-hidden="true" />
			</span>

			<span className="min-w-0 flex-1">
				<span className="block font-semibold leading-snug">
					{badgeText(t, course, badge, "title")}
				</span>
				<span className="mt-1 block text-[0.85rem] leading-snug text-muted-foreground">
					{badgeText(t, course, badge, "description")}
				</span>

				{hasSteps ? (
					<BadgeProgressBar progress={progress} />
				) : (
					<span className="mt-2 block text-[0.78rem] text-muted-foreground">
						{t("badgeMedal.notEarned")}
					</span>
				)}
			</span>
		</li>
	);
}
