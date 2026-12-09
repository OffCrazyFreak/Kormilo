import { useTranslations } from "use-intl";
import ExemptBadge from "@/components/custom/content/exempt-badge";
import RecurringBadge from "@/components/custom/question/recurring-badge";
import type { IStudyCard, Level } from "@/content/types";
import useCourse from "@/lib/content/course-context";
import useFirstAidExempt from "@/lib/progress/use-first-aid-exempt";

interface ICardTagsProps {
	card: IStudyCard;
	subject: string;
}

const LEVEL_TAG_KEYS = {
	common: "cards.levelCommon",
	A: "cards.levelA",
	B: "cards.levelB",
} as const satisfies Record<Level, string>;

export default function CardTags({ card, subject }: ICardTagsProps) {
	const course = useCourse();

	const t = useTranslations("practice");
	const exempt = useFirstAidExempt();

	return (
		<span className="flex flex-wrap items-center gap-2">
			<span className="rounded-full bg-tint px-2.5 py-1 text-[0.78rem] font-semibold text-ocean dark:bg-accent dark:text-[#4cc2ff]">
				{subject}
			</span>
			<span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.72rem] tracking-wider text-muted-foreground">
				{t(LEVEL_TAG_KEYS[card.level])}
			</span>
			<RecurringBadge itemId={card.id} />
			{exempt && course.firstAidCardIds.includes(card.id) && (
				<ExemptBadge size="small" />
			)}
		</span>
	);
}
