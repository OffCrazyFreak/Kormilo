import { useTranslations } from "use-intl";
import type { Badge } from "@/features/progress/constants/badges";
import { badgeText } from "@/features/progress/utils/badge-text";
import useCourse from "@/lib/content/course-context";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IEarnedBadgeProps {
	badge: Badge;
	earnedAt: number;
}

/** An earned badge as a medal with its name and the day it was won. */
export default function EarnedBadge({ badge, earnedAt }: IEarnedBadgeProps) {
	const t = useTranslations("progress");
	const course = useCourse();
	const locale = useAppLocale();
	const Icon = badge.icon;

	return (
		<li className="flex w-24 flex-col items-center text-center">
			<span className="grid size-14 place-items-center rounded-full bg-brand text-[#ffb43c] shadow-[inset_0_0_0_3px_#ffb43c] dark:bg-[#0a63b0]">
				<Icon className="size-6" aria-hidden="true" />
			</span>
			<span className="mt-2 text-[0.82rem] font-semibold leading-snug">
				{badgeText(t, course, badge, "title")}
			</span>
			<span className="text-[0.72rem] text-muted-foreground">
				{t("badgeMedal.earnedOn", { date: formatDay(earnedAt, locale) })}
			</span>
		</li>
	);
}
