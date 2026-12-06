import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ExamSubjectId } from "@/content/types";
import { pluralHr } from "@/lib/plural";

interface IExamPlanCardProps {
	/** Whole days until the exam, 0 on the day itself. */
	daysLeft: number;
	dueQuestions: number;
	dueCards: number;
	/** An exam subject id when one subject has enough answers to be the weakest. */
	weakestSubject?: ExamSubjectId;
}

const ROW_CLASS =
	"flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 text-[0.95rem] font-semibold text-foreground outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60";

function title(daysLeft: number): string {
	if (daysLeft === 0) {
		return "Ispit je danas";
	}

	if (daysLeft === 1) {
		return "Ispit je sutra";
	}

	return `Još ${daysLeft} dana do ispita`;
}

/** The last week before the exam: a short list of what is worth doing, instead of the next unread lesson. */
export default function ExamPlanCard({
	daysLeft,
	dueQuestions,
	dueCards,
	weakestSubject,
}: IExamPlanCardProps) {
	return (
		<section className="rounded-[1rem] border border-border bg-card p-5 sm:p-6">
			<p className="font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
				DO ISPITA
			</p>
			<h2 className="mt-2 font-serif text-2xl leading-tight">
				{title(daysLeft)}
			</h2>
			<p className="mt-1 text-[0.92rem] text-muted-foreground">
				{daysLeft <= 1
					? "Bez novih lekcija: ponovi i odmori se."
					: "Ovo je najkorisnije za posljednje dane."}
			</p>

			<ul className="mt-3 m-0 list-none space-y-1 p-0">
				{dueQuestions > 0 && (
					<li>
						<Link
							to="/vjezba/serija"
							search={{ mode: "ponavljanje", length: 10 }}
							className={ROW_CLASS}
						>
							<span>
								Ponovi što je na redu ({dueQuestions}{" "}
								{pluralHr(dueQuestions, "pitanje", "pitanja", "pitanja")})
							</span>
							<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
						</Link>
					</li>
				)}

				<li>
					<Link
						to="/vjezba/serija"
						search={{
							mode: "mjesovito",
							subject: weakestSubject,
							length: 10,
						}}
						className={ROW_CLASS}
					>
						<span>
							{weakestSubject
								? "Vježbaj najslabiji predmet"
								: "Deset pitanja za zagrijavanje"}
						</span>
						<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
					</Link>
				</li>

				<li>
					<Link to="/ispit" className={ROW_CLASS}>
						<span>Jedan probni ispit</span>
						<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
					</Link>
				</li>

				<li>
					<Link to="/vjezba/usmeno" className={ROW_CLASS}>
						<span>
							Usmene kartice
							{dueCards > 0
								? ` (${dueCards} ${pluralHr(dueCards, "kartica", "kartice", "kartica")} na redu)`
								: ""}
						</span>
						<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
					</Link>
				</li>
			</ul>
		</section>
	);
}
