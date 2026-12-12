import {
	Anchor,
	Award,
	BookCheck,
	Boxes,
	CalendarCheck,
	CloudSun,
	Compass,
	Flag,
	Flame,
	GraduationCap,
	LifeBuoy,
	type LucideIcon,
	Medal,
	MessageCircleQuestion,
	Navigation,
	Radio,
	RotateCcw,
	Ship,
	Target,
	Trophy,
	Wrench,
} from "lucide-react";
import type { ExamLevel } from "@/content/course-types";
import type { ReadinessSubjectId } from "@/content/voditelj-brodice/subjects";
import {
	allLessonsDone,
	answeredHundred,
	anyAreaDone,
	correctRunReached,
	everySubjectAt80,
	introDone,
	studiedSevenOfFourteen,
} from "@/features/progress/utils/badge-rules";
import {
	type IBadgeContext,
	type IBadgeProgress,
	isReached,
} from "@/features/progress/utils/badge-types";
import {
	nearlyPerfectExam,
	passedMockExam,
	passedTwoMockExams,
	realExamPassed,
} from "@/features/progress/utils/exam-badge-rules";
import {
	firstTryCorrect,
	mistakesFixed,
	subjectMaster,
	topBoxItems,
} from "@/features/progress/utils/practice-badge-rules";
import type { BadgeId } from "@/lib/progress/badge-ids";

interface IBadge {
	id: BadgeId;
	icon: LucideIcon;
	progress: (context: IBadgeContext) => IBadgeProgress;
	/** Only learners of this category see the badge while it is locked; one already earned always shows. */
	appliesTo?: ExamLevel;
	/** The subject a badge is about; its text takes the subject's name. */
	subject?: ReadinessSubjectId;
}

// Every badge marks something the learner can do, never time spent or a login streak (UX research section 7). Titles and descriptions are in the messages under progress.badges.<id>, the subject badges share progress.badges.subjectMaster.
export const BADGES = [
	{ id: "uvod-gotov", icon: Compass, progress: introDone },
	{ id: "prvo-podrucje", icon: BookCheck, progress: anyAreaDone },
	{ id: "sve-lekcije", icon: GraduationCap, progress: allLessonsDone },
	{ id: "sto-pitanja", icon: MessageCircleQuestion, progress: answeredHundred },
	{ id: "prvi-put-tocno", icon: Target, progress: firstTryCorrect },
	{ id: "ispravljene-greske", icon: RotateCcw, progress: mistakesFixed },
	{ id: "serija-20", icon: Flame, progress: correctRunReached },
	{
		id: "tjedan-ucenja",
		icon: CalendarCheck,
		progress: studiedSevenOfFourteen,
	},
	{ id: "kutija-3", icon: Boxes, progress: topBoxItems },
	{ id: "svi-predmeti-80", icon: Anchor, progress: everySubjectAt80 },
	{
		id: "majstor-osnove-plovidbe",
		icon: Ship,
		appliesTo: "A",
		subject: "osnove-plovidbe",
		progress: subjectMaster("osnove-plovidbe"),
	},
	{
		id: "majstor-pomorska-plovidba",
		icon: Navigation,
		appliesTo: "B",
		subject: "pomorska-plovidba",
		progress: subjectMaster("pomorska-plovidba"),
	},
	{
		id: "majstor-motoristika",
		icon: Wrench,
		appliesTo: "B",
		subject: "motoristika",
		progress: subjectMaster("motoristika"),
	},
	{
		id: "majstor-pomorstvo-propisi-meteorologija",
		icon: CloudSun,
		appliesTo: "B",
		subject: "pomorstvo-propisi-meteorologija",
		progress: subjectMaster("pomorstvo-propisi-meteorologija"),
	},
	{
		id: "majstor-manevriranje-sigurnost-prva-pomoc",
		icon: LifeBuoy,
		appliesTo: "B",
		subject: "manevriranje-sigurnost-prva-pomoc",
		progress: subjectMaster("manevriranje-sigurnost-prva-pomoc"),
	},
	{
		id: "majstor-radiotelefonija",
		icon: Radio,
		appliesTo: "B",
		subject: "radiotelefonija",
		progress: subjectMaster("radiotelefonija"),
	},
	{ id: "prvi-polozen-ispit", icon: Medal, progress: passedMockExam },
	{ id: "dva-polozena-ispita", icon: Award, progress: passedTwoMockExams },
	{ id: "gotovo-bez-greske", icon: Trophy, progress: nearlyPerfectExam },
	{ id: "ispit-polozen", icon: Flag, progress: realExamPassed },
] as const satisfies readonly IBadge[];

export type { BadgeId };

export type Badge = (typeof BADGES)[number];

/** Locked badges of the other category stay out of sight, so a learner is never asked for a subject their exam does not have. */
export function isVisibleBadge(
	badge: IBadge,
	level: ExamLevel,
	earned: boolean,
): boolean {
	return earned || badge.appliesTo === undefined || badge.appliesTo === level;
}

/** Badges the learner has reached but not yet received, in list order. */
export function newlyEarnedBadges(context: IBadgeContext): BadgeId[] {
	return BADGES.filter(
		(badge) =>
			context.progress.badges[badge.id] === undefined &&
			isVisibleBadge(badge, context.level, false) &&
			isReached(badge.progress(context)),
	).map((badge) => badge.id);
}
