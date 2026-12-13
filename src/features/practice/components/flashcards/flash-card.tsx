import { TriangleAlert } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import type { IStudyCard } from "@/content/types";
import CardTags from "@/features/practice/components/flashcards/card-tags";

interface IFlashCardProps {
	card: IStudyCard;
	subject: string;
	revealed: boolean;
	onReveal: () => void;
}

const CARD_CLASS =
	"w-full rounded-[1rem] border border-border bg-card p-4 text-left shadow-[0_1px_0_rgba(0,44,120,0.06),0_12px_32px_-18px_rgba(0,44,120,0.35)]";

export default function FlashCard({
	card,
	subject,
	revealed,
	onReveal,
}: IFlashCardProps) {
	const t = useTranslations("practice");
	const backRef = useRef<HTMLElement>(null);

	// The front button disappears on reveal, so focus goes to the answer instead of falling back to the page.
	useEffect(() => {
		if (revealed) {
			backRef.current?.focus({ preventScroll: true });
		}
	}, [revealed]);

	if (!revealed) {
		return (
			<button
				type="button"
				onClick={onReveal}
				className={`${CARD_CLASS} flex min-h-[16rem] cursor-pointer flex-col items-start focus-visible:outline-hidden hover:border-ocean/40 focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:border-[#4cc2ff]/50`}
			>
				<CardTags card={card} subject={subject} />
				<span className="mt-4 block font-serif text-[1.45rem] leading-snug sm:text-[1.7rem]">
					{card.prompt}
				</span>
				<span className="mt-4 block text-[0.9rem] text-muted-foreground">
					{t("cards.answerAloud")}
				</span>
			</button>
		);
	}

	return (
		<article
			ref={backRef}
			tabIndex={-1}
			aria-labelledby={`card-${card.id}`}
			className={`motion-fade-in ${CARD_CLASS} focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60`}
		>
			<CardTags card={card} subject={subject} />
			<h2
				id={`card-${card.id}`}
				className="mt-4 font-serif text-[1.15rem] leading-snug text-muted-foreground"
			>
				{card.prompt}
			</h2>

			<p className="mt-4 font-mono text-[0.72rem] tracking-[0.18em] text-ocean dark:text-[#4cc2ff]">
				{t("cards.answer")}
			</p>
			<p className="mt-2 whitespace-pre-line text-[1.02rem] leading-relaxed">
				{card.answer}
			</p>

			{card.correction && (
				<aside
					role="note"
					aria-label={t("cards.correction")}
					className="mt-4 rounded-2xl border-l-4 border-[#ffb43c] bg-[#fff6e6] p-4 dark:bg-[#3a2a0c]"
				>
					<p className="flex items-center gap-2 text-[0.88rem] font-semibold text-[#8a5200] dark:text-[#ffd48a]">
						<TriangleAlert className="size-4" aria-hidden="true" />
						{t("cards.correction")}
					</p>
					<p className="mt-2 text-[0.95rem] leading-relaxed">
						{card.correction}
					</p>
				</aside>
			)}
		</article>
	);
}
