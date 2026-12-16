import { Link } from "@tanstack/react-router";
import { CircleCheck, RotateCcw } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import PracticePrompt from "@/features/practice/components/session/practice-prompt";
import SessionActionBar from "@/features/practice/components/session/session-action-bar";

interface IOralSummaryProps {
	initialState: { phase: string; round: number } | undefined;
	round: number;
	known: number;
	missed: number;
	onRepeat: () => void;
}

export default function OralSummary({
	initialState,
	round,
	known,
	missed,
	onRepeat,
}: IOralSummaryProps) {
	const t = useTranslations("practice");
	const resumed =
		initialState?.phase === "summary" && initialState.round === round;
	const allKnown = missed === 0;
	const headingRef = useRef<HTMLHeadingElement>(null);

	// The grade buttons are gone with the last card, so focus starts at the round's result.
	useEffect(() => {
		headingRef.current?.focus({ preventScroll: true });
	}, []);

	return (
		<>
			<PageShell
				width="reading"
				className="pb-[calc(9rem+env(safe-area-inset-bottom))]"
			>
				<p className="font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
					{round === 1
						? t("summary.firstRound")
						: t("summary.laterRound", { round })}
				</p>
				<h1
					ref={headingRef}
					tabIndex={-1}
					className="mt-2 font-serif text-[1.9rem] leading-tight outline-none"
				>
					{allKnown
						? t("summary.allKnown")
						: t("summary.remaining", { count: missed })}
				</h1>

				<dl className="mt-8 grid grid-cols-2 gap-3">
					<div className="rounded-[0.8rem] border border-border bg-card p-4">
						<dt className="text-[0.85rem] text-muted-foreground">
							{t("cards.known")}
						</dt>
						<dd className="mt-1 font-serif text-3xl tabular-nums">{known}</dd>
					</div>
					<div className="rounded-[0.8rem] border border-border bg-card p-4">
						<dt className="text-[0.85rem] text-muted-foreground">
							{t("cards.unknown")}
						</dt>
						<dd className="mt-1 font-serif text-3xl tabular-nums">{missed}</dd>
					</div>
				</dl>

				<p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
					{allKnown ? t("summary.allKnownNote") : t("summary.missedNote")}
				</p>
				{!resumed && <PracticePrompt />}
			</PageShell>

			<SessionActionBar>
				<Button
					size="primary"
					asChild
					variant="outline"
					className="text-[1rem] sm:flex-1"
				>
					<Link to="/vjezba/usmeno" search={(previous) => previous}>
						{t("cards.back")}
					</Link>
				</Button>
				{allKnown ? null : (
					<Button
						size="primary"
						type="button"
						onClick={onRepeat}
						className="text-[1rem] order-first sm:order-none sm:flex-1"
					>
						<RotateCcw className="size-4" aria-hidden="true" />
						{t("summary.repeat", { count: missed })}
					</Button>
				)}
				{allKnown && (
					<Button
						size="primary"
						asChild
						className="text-[1rem] order-first sm:order-none sm:flex-1"
					>
						<Link to="/vjezba">
							<CircleCheck className="size-4" aria-hidden="true" />
							{t("summary.toQuestions")}
						</Link>
					</Button>
				)}
			</SessionActionBar>
		</>
	);
}
