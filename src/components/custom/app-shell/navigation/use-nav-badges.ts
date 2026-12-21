import type {
	IAppNavLink,
	NavBadgeKey,
} from "@/components/custom/app-shell/navigation/app-nav-links";
import type { ICourse } from "@/content/course-types";
import useCourse from "@/lib/content/course-context";
import { getLessonsByArea } from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";
import { toStudyDay } from "@/lib/dates/study-day";
import { ALL_DECKS, deckCards, deckStats } from "@/lib/practice/flashcard-deck";
import {
	type IPracticeContext,
	modeQuestionIds,
} from "@/lib/practice/practice-pool";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type useProgress from "@/lib/progress/use-progress";

interface INavBadgeContext {
	progress: ReturnType<typeof useProgress>["progress"];
	level: ReturnType<typeof useProgress>["level"];
	practice: IPracticeContext;
	course: ICourse;
}

function countText(key: NavBadgeKey, context: INavBadgeContext): string | null {
	const { course, progress, level } = context;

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
	).toReview;

	return due > 0 ? String(due) : null;
}

/** The count to show on a sidebar link, such as "3/8" lessons done or the questions to repeat today; null shows nothing, and so does the server render. */
export default function useNavBadges({
	progress,
	ready,
	level,
}: ReturnType<typeof useProgress>): (link: IAppNavLink) => string | null {
	const course = useCourse();
	const context: INavBadgeContext = {
		course,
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
