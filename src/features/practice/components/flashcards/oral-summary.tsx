import { Link } from "@tanstack/react-router";
import { CircleCheck, RotateCcw } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import SessionActionBar from "@/features/practice/components/session/session-action-bar";

interface IOralSummaryProps {
	round: number;
	known: number;
	missed: number;
	onRepeat: () => void;
	onLeave: () => void;
}

export default function OralSummary({
	round,
	known,
	missed,
	onRepeat,
	onLeave,
}: IOralSummaryProps) {
	const t = useTranslations("practice");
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
			</PageShell>

			<SessionActionBar>
				<Button
					asChild
					variant="outline"
					className="h-12 rounded-full text-[1rem] font-semibold sm:flex-1"
				>
					<Link
						to="/vjezba/usmeno"
						search={(previous) => previous}
						onClick={onLeave}
					>
						{t("cards.back")}
					</Link>
				</Button>
				{allKnown ? null : (
					<Button
						type="button"
						onClick={onRepeat}
						className="order-first h-12 rounded-full text-[1rem] font-semibold sm:order-none sm:flex-1"
					>
						<RotateCcw className="size-4" aria-hidden="true" />
						{t("summary.repeat", { count: missed })}
					</Button>
				)}
				{allKnown && (
					<Button
						asChild
						className="order-first h-12 rounded-full text-[1rem] font-semibold sm:order-none sm:flex-1"
					>
						<Link to="/vjezba" onClick={onLeave}>
							<CircleCheck className="size-4" aria-hidden="true" />
							{t("summary.toQuestions")}
						</Link>
					</Button>
				)}
			</SessionActionBar>
		</>
	);
}
