import { useTranslations } from "use-intl";
import type { Badge } from "@/features/progress/constants/badges";
import { badgeText } from "@/features/progress/utils/badge-text";
import useCourse from "@/lib/content/course-context";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { cn } from "@/lib/utils";

interface IBadgeMedalProps {
	badge: Badge;
	earnedAt: number | undefined;
}

export default function BadgeMedal({ badge, earnedAt }: IBadgeMedalProps) {
	const t = useTranslations("progress");
	const course = useCourse();
	const locale = useAppLocale();
	const earned = earnedAt !== undefined;
	const Icon = badge.icon;

	return (
		<li
			className={cn(
				"flex gap-3 rounded-[0.8rem] p-3",
				earned ? "bg-card ring-1 ring-border" : "opacity-80",
			)}
		>
			<span className="relative grid size-14 shrink-0 place-items-center">
				<span
					className={cn(
						"grid size-14 place-items-center rounded-full",
						earned
							? "bg-brand text-[#ffb43c] shadow-[inset_0_0_0_3px_#ffb43c] dark:bg-[#0a63b0]"
							: "border-2 border-dashed border-ink/30 text-ink/40 dark:border-white/25 dark:text-white/40",
					)}
				>
					<Icon className="size-6" aria-hidden="true" />
				</span>
			</span>

			<span className="min-w-0">
				<span className="block font-semibold leading-snug">
					{badgeText(t, course, badge, "title")}
				</span>
				<span className="mt-1 block text-[0.85rem] leading-snug text-muted-foreground">
					{badgeText(t, course, badge, "description")}
				</span>
				<span className="mt-2 block text-[0.78rem] text-muted-foreground">
					{earned
						? t("badgeMedal.earnedOn", { date: formatDay(earnedAt, locale) })
						: t("badgeMedal.notEarned")}
				</span>
			</span>
		</li>
	);
}
