import {
	Anchor,
	BookCheck,
	CalendarCheck,
	Compass,
	Flame,
	GraduationCap,
	type LucideIcon,
	Medal,
	MessageCircleQuestion,
} from "lucide-react";
import {
	allLessonsDone,
	answeredHundred,
	anyAreaDone,
	correctRunReached,
	everySubjectAt80,
	introDone,
	passedMockExam,
	studiedSevenOfFourteen,
} from "@/features/progress/utils/badge-rules";
import {
	type IBadgeContext,
	type IBadgeProgress,
	isReached,
} from "@/features/progress/utils/badge-types";
import type { BadgeId } from "@/lib/progress/badge-ids";

interface IBadge {
	id: BadgeId;
	icon: LucideIcon;
	progress: (context: IBadgeContext) => IBadgeProgress;
}

// Every badge marks something the learner can do, never time spent or a login streak (UX research section 7). Titles and descriptions are in the messages under progress.badges.<id>.
export const BADGES = [
	{ id: "uvod-gotov", icon: Compass, progress: introDone },
	{ id: "prvo-podrucje", icon: BookCheck, progress: anyAreaDone },
	{ id: "sto-pitanja", icon: MessageCircleQuestion, progress: answeredHundred },
	{ id: "serija-20", icon: Flame, progress: correctRunReached },
	{
		id: "tjedan-ucenja",
		icon: CalendarCheck,
		progress: studiedSevenOfFourteen,
	},
	{ id: "svi-predmeti-80", icon: Anchor, progress: everySubjectAt80 },
	{ id: "prvi-polozen-ispit", icon: Medal, progress: passedMockExam },
	{ id: "sve-lekcije", icon: GraduationCap, progress: allLessonsDone },
] as const satisfies readonly IBadge[];

export type { BadgeId };

/** Badges the learner has reached but not yet received, in list order. */
export function newlyEarnedBadges(context: IBadgeContext): BadgeId[] {
	return BADGES.filter(
		(badge) =>
			context.progress.badges[badge.id] === undefined &&
			isReached(badge.progress(context)),
	).map((badge) => badge.id);
}
