import { Link } from "@tanstack/react-router";
import { ListRestart, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import LoginNudgeSlot from "@/components/custom/login-nudge/login-nudge-slot";
import { Button } from "@/components/ui/button";
import type { IQuestion } from "@/content/types";
import AreaSplit from "@/features/practice/components/session/area-split";
import MistakesReview from "@/features/practice/components/session/mistakes-review";
import SessionActionBar from "@/features/practice/components/session/session-action-bar";
import SessionTopBar from "@/features/practice/components/session/session-top-bar";
import { sessionSummary } from "@/features/practice/utils/session-summary";
import { track } from "@/lib/analytics/track";
import type { ISessionAnswer } from "@/lib/practice/practice-session";

interface ISessionEndProps {
	title: string;
	questions: IQuestion[];
	answers: ISessionAnswer[];
	onAgain: (answers: ISessionAnswer[]) => void;
}

function verdictKey(share: number) {
	if (share >= 0.85) {
		return "end.verdictGreat";
	}

	if (share >= 0.6) {
		return "end.verdictGood";
	}

	return "end.verdictReview";
}

export default function SessionEnd({
	title,
	questions,
	answers,
	onAgain,
}: ISessionEndProps) {
	const t = useTranslations("practice");
	const [showMistakes, setShowMistakes] = useState(false);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const summary = sessionSummary(answers, questions);

	// The last "Dalje" disappears with the set, so focus starts at the score.
	useEffect(() => {
		headingRef.current?.focus({ preventScroll: true });
		track("practice_finished", {
			total: summary.total,
			correct: summary.correct,
		});
	}, [summary.total, summary.correct]);
	const share = summary.total === 0 ? 0 : summary.correct / summary.total;
	const mistakes = summary.wrongIds.length;

	return (
		<>
			<SessionTopBar
				title={title}
				closeTo="/vjezba"
				closeLabel={t("backToPractice")}
				position={null}
			/>

			<PageShell
				width="reading"
				className="pb-[calc(9rem+env(safe-area-inset-bottom))]"
			>
				<p className="font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
					{t("end.heading")}
				</p>
				<h1
					ref={headingRef}
					tabIndex={-1}
					className="mt-3 flex items-baseline gap-3 font-serif outline-none"
				>
					<span className="text-[3.4rem] leading-none tabular-nums">
						{summary.correct}
						<span className="text-muted-foreground"> / {summary.total}</span>
					</span>
					<span className="text-[1.05rem] text-muted-foreground">
						{t("end.percentCorrect", { percent: Math.round(share * 100) })}
					</span>
				</h1>
				<p className="mt-3 text-[1.02rem] leading-relaxed">
					{t(verdictKey(share))}
				</p>

				<AreaSplit scores={summary.byArea} />

				{mistakes > 0 && (
					<Button
						type="button"
						variant="outline"
						aria-expanded={showMistakes}
						onClick={() => setShowMistakes((open) => !open)}
						className="mt-8 h-12 w-full rounded-full text-[0.98rem] font-semibold"
					>
						<ListRestart className="size-4" aria-hidden="true" />
						{showMistakes
							? t("end.hideMistakes")
							: t("end.showMistakes", { count: mistakes })}
					</Button>
				)}

				{showMistakes && (
					<MistakesReview questions={questions} answers={answers} />
				)}

				<LoginNudgeSlot trigger="practice-set" />
			</PageShell>

			<SessionActionBar>
				<Button
					asChild
					variant="outline"
					className="h-12 rounded-full text-[1rem] font-semibold sm:flex-1"
				>
					<Link to="/vjezba">{t("backToPractice")}</Link>
				</Button>
				<Button
					type="button"
					onClick={() => onAgain(answers)}
					className="order-first h-12 rounded-full text-[1rem] font-semibold sm:order-none sm:flex-1"
				>
					<RotateCcw className="size-4" aria-hidden="true" />
					{t("end.again")}
				</Button>
			</SessionActionBar>
		</>
	);
}
