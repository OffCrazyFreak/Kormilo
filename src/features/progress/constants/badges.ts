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
	type IBadgeContext,
	introDone,
	passedMockExam,
	studiedSevenOfFourteen,
} from "@/features/progress/utils/badge-rules";

interface IBadge {
	/** Stored in the progress store and the user_badge table, so never rename one. */
	id: string;
	icon: LucideIcon;
	earned: (context: IBadgeContext) => boolean;
}

// Every badge marks something the learner can do, never time spent or a login streak (UX research section 7). Titles and descriptions are in the messages under progress.badges.<id>.
export const BADGES = [
	{
		id: "uvod-gotov",
		icon: Compass,
		earned: introDone,
	},
	{
		id: "prvo-podrucje",
		icon: BookCheck,
		earned: anyAreaDone,
	},
	{
		id: "sto-pitanja",
		icon: MessageCircleQuestion,
		earned: answeredHundred,
	},
	{
		id: "serija-20",
		icon: Flame,
		earned: correctRunReached,
	},
	{
		id: "tjedan-ucenja",
		icon: CalendarCheck,
		earned: studiedSevenOfFourteen,
	},
	{
		id: "svi-predmeti-80",
		icon: Anchor,
		earned: everySubjectAt80,
	},
	{
		id: "prvi-polozen-ispit",
		icon: Medal,
		earned: passedMockExam,
	},
	{
		id: "sve-lekcije",
		icon: GraduationCap,
		earned: allLessonsDone,
	},
] as const satisfies readonly IBadge[];

export type BadgeId = (typeof BADGES)[number]["id"];

/** Badges the learner has reached but not yet received, in list order. */
export function newlyEarnedBadges(context: IBadgeContext): BadgeId[] {
	return BADGES.filter(
		(badge) =>
			context.progress.badges[badge.id] === undefined && badge.earned(context),
	).map((badge) => badge.id);
}
