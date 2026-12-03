import { FileText, PenLine } from "lucide-react";
import type { ContentSource, StudyCardSource } from "@/content/types";
import { cn } from "@/lib/utils";

interface IContentSourceBadgeProps {
	source: ContentSource | StudyCardSource;
	className?: string;
}

const BADGES: Record<
	ContentSource | StudyCardSource,
	{ label: string; hint: string; fromDocument: boolean }
> = {
	original: {
		label: "Naše pitanje",
		hint: "Ovo pitanje smo napisali mi.",
		fromDocument: false,
	},
	"qa-doc": {
		label: "Iz dokumenta",
		hint: "Pitanje i odgovor su doslovno iz dokumenta s pitanjima i odgovorima.",
		fromDocument: true,
	},
	"qa-doc-question": {
		label: "Pitanje iz dokumenta, odgovor naš",
		hint: "Pitanje je iz dokumenta s pitanjima i odgovorima, a odgovor smo napisali mi.",
		fromDocument: true,
	},
};

/** Tells the learner who wrote a question: us, or the Q&A document the owner imported. */
export default function ContentSourceBadge({
	source,
	className,
}: IContentSourceBadgeProps) {
	const badge = BADGES[source];
	const Icon = badge.fromDocument ? FileText : PenLine;

	return (
		<span
			title={badge.hint}
			className={cn(
				"inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.78rem] font-semibold",
				badge.fromDocument
					? "border border-[#ffb43c]/60 bg-[#fff6e6] text-[#8a5200] dark:bg-[#3a2a0c] dark:text-[#ffd48a]"
					: "bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]",
				className,
			)}
		>
			<Icon className="size-3.5" aria-hidden="true" />
			{badge.label}
		</span>
	);
}
