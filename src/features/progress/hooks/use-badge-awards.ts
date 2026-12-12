import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import type { ICourse } from "@/content/course-types";
import {
	BADGES,
	type BadgeId,
	newlyEarnedBadges,
} from "@/features/progress/constants/badges";
import {
	type BadgeTranslator,
	badgeText,
} from "@/features/progress/utils/badge-text";
import { lastActivityAt } from "@/features/progress/utils/last-activity";
import useCourse from "@/lib/content/course-context";
import { awardBadges } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

function announce(
	t: BadgeTranslator,
	course: ICourse,
	ids: readonly BadgeId[],
	openBadges: () => void,
) {
	const only = BADGES.find((badge) => badge.id === ids[0]);

	// One notice however many badges arrive at once, such as the first run for a learner who earned several before badges were awarded everywhere.
	const message =
		ids.length === 1 && only
			? t("toast.single", { name: badgeText(t, course, only, "title") })
			: t("toast.several", { count: ids.length });

	toast(message, {
		id: `badges-${ids.join("-")}`,
		action: { label: t("toast.view"), onClick: openBadges },
	});
}

/** Stores each badge the moment its rule is met, on any screen, and announces it; renders nothing. */
export default function useBadgeAwards() {
	const course = useCourse();
	const navigate = useNavigate();
	const t = useTranslations("progress");

	const { progress, ready, level, update } = useProgress();

	// The first check of a visit finds what was earned before badges were awarded everywhere; its time is the last known activity, not the visit.
	const checked = useRef(false);

	const translate = useRef(t);
	translate.current = t;

	useEffect(() => {
		if (!ready) {
			return;
		}

		const isFirstCheck = !checked.current;
		checked.current = true;

		const earned = newlyEarnedBadges({ progress, course, level });

		if (earned.length === 0) {
			return;
		}

		const now = Date.now();
		const earnedAt = isFirstCheck ? (lastActivityAt(progress) ?? now) : now;

		update((current) => awardBadges(current, earned, Math.min(earnedAt, now)));

		announce(translate.current, course, earned, () =>
			navigate({ to: "/napredak" }),
		);
	}, [ready, progress, level, update, course, navigate]);
}
