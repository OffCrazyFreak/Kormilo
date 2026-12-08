import type {
	IAppNavLink,
	NavBadgeKey,
} from "@/components/custom/app-shell/app-nav-links";
import course from "@/content/voditelj-brodice";
import {
	ALL_DECKS,
	deckCards,
	deckStats,
} from "@/features/practice/utils/flashcard-deck";
import {
	type IPracticeContext,
	modeQuestionIds,
} from "@/features/practice/utils/practice-pool";
import { getLessonsByArea } from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";
import { toStudyDay } from "@/lib/dates/study-day";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface INavBadgeContext {
	progress: ReturnType<typeof useProgress>["progress"];
	level: ReturnType<typeof useProgress>["level"];
	practice: IPracticeContext;
}

function countText(key: NavBadgeKey, context: INavBadgeContext): string | null {
	const { progress, level } = context;

	if (key.kind === "area-progress") {
		const lessons = learnableLessons(
			course,
			getLessonsByArea(course, key.area, level),
			isFirstAidExempt(progress, level),
		);
		const done = lessons.filter(
			(lesson) => progress.lessonsDone[lesson.slug] !== undefined,
		).length;

		return lessons.length === 0 ? null : `${done}/${lessons.length}`;
	}

	if (key.kind === "practice-count") {
		const count = modeQuestionIds(
			course,
			{ mode: key.mode, level },
			context.practice,
		).length;

		return count > 0 ? String(count) : null;
	}

	const due = deckStats(
		deckCards(course, level, ALL_DECKS),
		progress.cardBoxes,
		context.practice.today,
	).due;

	return due > 0 ? String(due) : null;
}

/** The count to show on a sidebar link, such as "3/8" lessons done or the questions to repeat today; null shows nothing, and so does the server render. */
export default function useNavBadges(): (link: IAppNavLink) => string | null {
	const { progress, ready, level } = useProgress();
	const context: INavBadgeContext = {
		progress,
		level,
		practice: { progress, today: toStudyDay(new Date()) },
	};

	return function badgeFor(link) {
		if (!ready || !link.badge) {
			return null;
		}

		return countText(link.badge, context);
	};
}
