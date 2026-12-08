import RecurringBadge from "@/components/custom/question/recurring-badge";
import type { IStudyCard, Level } from "@/content/types";
import course from "@/content/voditelj-brodice";
import ExemptBadge from "@/features/learn/components/exempt-badge";
import useFirstAidExempt from "@/features/learn/hooks/use-first-aid-exempt";

interface ICardTagsProps {
	card: IStudyCard;
	subject: string;
}

const LEVEL_TAG: Record<Level, string> = {
	common: "A i B",
	A: "Kategorija A",
	B: "Kategorija B",
};

export default function CardTags({ card, subject }: ICardTagsProps) {
	const exempt = useFirstAidExempt();

	return (
		<span className="flex flex-wrap items-center gap-2">
			<span className="rounded-full bg-tint px-2.5 py-1 text-[0.78rem] font-semibold text-ocean dark:bg-accent dark:text-[#4cc2ff]">
				{subject}
			</span>
			<span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.72rem] tracking-wider text-muted-foreground">
				{LEVEL_TAG[card.level]}
			</span>
			<RecurringBadge itemId={card.id} />
			{exempt && course.firstAidCardIds.includes(card.id) && (
				<ExemptBadge size="small" />
			)}
		</span>
	);
}
