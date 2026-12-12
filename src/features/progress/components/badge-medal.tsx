import { useTranslations } from "use-intl";
import type { Badge } from "@/features/progress/constants/badges";
import { badgeText } from "@/features/progress/utils/badge-text";
import type { IBadgeProgress } from "@/features/progress/utils/badge-types";
import useCourse from "@/lib/content/course-context";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { cn } from "@/lib/utils";

interface IBadgeMedalProps {
	badge: Badge;
	earnedAt: number | undefined;
	progress: IBadgeProgress;
	/** A smaller card for badges that are not next in line. */
	compact?: boolean;
}

export default function BadgeMedal({
	badge,
	earnedAt,
	progress,
	compact = false,
}: IBadgeMedalProps) {
	const t = useTranslations("progress");
	const course = useCourse();
	const locale = useAppLocale();
	const earned = earnedAt !== undefined;
	const Icon = badge.icon;

	// A badge with one step has no progress to show, only the requirement.
	const hasSteps = !earned && progress.goal > 1;

	return (
		<li
			className={cn(
				"flex gap-3 rounded-[0.8rem] bg-card p-3 ring-1 ring-border",
				compact && "items-center",
			)}
		>
			<span
				className={cn(
					"grid shrink-0 place-items-center rounded-full",
					compact ? "size-10" : "size-14",
					earned
						? "bg-brand text-[#ffb43c] shadow-[inset_0_0_0_3px_#ffb43c] dark:bg-[#0a63b0]"
						: "border-2 border-dashed border-ink/30 text-ink/40 dark:border-white/25 dark:text-white/40",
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
					<span className="mt-2 block">
						<span
							aria-hidden="true"
							className="block h-1.5 overflow-hidden rounded-full bg-border"
						>
							<span
								className="block h-full rounded-full bg-brand dark:bg-[#4cc2ff]"
								style={{
									width: `${(progress.current / progress.goal) * 100}%`,
								}}
							/>
						</span>
						<span className="mt-1 block text-[0.78rem] text-muted-foreground">
							{t(`badgeMedal.${progress.unit}`, {
								current: progress.current,
								goal: progress.goal,
							})}
						</span>
					</span>
				) : (
					<span className="mt-2 block text-[0.78rem] text-muted-foreground">
						{earned
							? t("badgeMedal.earnedOn", { date: formatDay(earnedAt, locale) })
							: t("badgeMedal.notEarned")}
					</span>
				)}
			</span>
		</li>
	);
}
