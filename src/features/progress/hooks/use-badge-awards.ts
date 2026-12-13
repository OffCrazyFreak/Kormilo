import { useNavigate } from "@tanstack/react-router";
import { useEffect, useEffectEvent, useRef } from "react";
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
import { createBadgeContext } from "@/features/progress/utils/badge-types";
import {
	hasBadgeInputs,
	lastActivityAt,
} from "@/features/progress/utils/last-activity";
import useCourse from "@/lib/content/course-context";
import { awardBadges } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

const NOTICE_DURATION_MS = 8000;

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
		// An action needs time to be read and reached; hovering or focusing the notice pauses the timer.
		duration: NOTICE_DURATION_MS,
		action: { label: t("toast.view"), onClick: openBadges },
	});
}

// Activity this recent means the learner just did what earned the badge; older activity means the data was already there, such as an account's history pulled by the sync.
const FRESH_ACTIVITY_MS = 10_000;

/** Stores each badge the moment its rule is met, on any screen, and announces it; renders nothing. */
export default function useBadgeAwards() {
	const course = useCourse();
	const navigate = useNavigate();
	const t = useTranslations("progress");

	const { progress, ready, level, update } = useProgress();

	// Read at the moment of the announcement, so a new translator never reruns the check.
	const announceBadges = useEffectEvent((ids: readonly BadgeId[]) =>
		announce(t, course, ids, () => navigate({ to: "/napredak" })),
	);

	// The first check with progress in the store finds what was earned before badges were awarded everywhere.
	const checked = useRef(false);

	useEffect(() => {
		// Hydration can show the empty store for a render, which must not count as the first check; a store holding only the passed mark can still earn a badge.
		if (!ready || !hasBadgeInputs(progress)) {
			return;
		}

		const isFirstCheck = !checked.current;
		checked.current = true;

		const earned = newlyEarnedBadges(
			createBadgeContext(progress, course, level),
		);

		if (earned.length === 0) {
			return;
		}

		const now = Date.now();
		const activityAt = lastActivityAt(progress);

		// The newest recorded activity is the event itself for a live badge, and the best known time for one found later.
		const earnedAt = Math.min(activityAt ?? now, now);

		// Another tab may have stored some already; only badges new inside the store write are announced.
		let stored: BadgeId[] = [];

		update((current) => {
			stored = earned.filter((id) => current.badges[id] === undefined);

			return awardBadges(current, stored, earnedAt);
		});

		const isLive = activityAt !== null && now - activityAt < FRESH_ACTIVITY_MS;

		if (stored.length > 0 && (isLive || isFirstCheck)) {
			announceBadges(stored);
		}
	}, [ready, progress, level, update, course]);
}
