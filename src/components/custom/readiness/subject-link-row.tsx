import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import useSubjectLabel from "@/components/custom/readiness/use-subject-label";
import { isExamSubjectId } from "@/content/voditelj-brodice/subjects";
import {
	type ISubjectReadiness,
	MIN_ANSWERS,
	READY_ACCURACY,
	READY_COVERAGE,
} from "@/lib/progress/readiness";
import { cn } from "@/lib/utils";

interface ISubjectLinkRowProps {
	subject: ISubjectReadiness;
	/** Questions the subject has for the learner's category. */
	questionTotal: number;
	weakest: boolean;
}

/** A flat row that opens practice for its subject and explains its label with accuracy and coverage. */
export default function SubjectLinkRow({
	subject,
	questionTotal,
	weakest,
}: ISubjectLinkRowProps) {
	const subjectLabel = useSubjectLabel();
	const t = useTranslations("readiness");

	// A subject that is already ready is never the one to work on.
	const flagged = weakest && subject.label !== "spreman";
	const measured =
		subject.label !== "premalo-podataka" && subject.accuracy !== null;

	const seen = Math.round(subject.coverage * questionTotal);
	const missingToReady = Math.max(
		1,
		Math.ceil(READY_COVERAGE * questionTotal) - seen,
	);
	const needsCoverage =
		measured &&
		(subject.accuracy ?? 0) >= READY_ACCURACY &&
		subject.coverage < READY_COVERAGE;

	return (
		<li className="border-b border-border">
			<Link
				to="/vjezba/serija"
				search={{
					mode: "mjesovito",
					subject: isExamSubjectId(subject.id) ? subject.id : undefined,
					length: 10,
				}}
				className={cn(
					"flex min-h-11 items-center gap-3 py-3 text-foreground hover:bg-accent/50",
					flagged ? "border-l-4 border-l-[#ffb43c] pl-2" : "pl-3",
				)}
			>
				<span className="min-w-0 flex-1">
					<span className="flex items-baseline justify-between gap-3">
						<span className="min-w-0 font-semibold leading-snug">
							<span className="sr-only">{t("practiseCue")} </span>
							{subjectLabel(subject.id)}
						</span>
						<span className="shrink-0 font-semibold tabular-nums">
							{measured ? (
								t("accuracy", {
									// Floor (with a float margin), so 11 of 13 (84.6 %) never reads 85 % next to a verdict below the goal.
									percent: Math.floor((subject.accuracy ?? 0) * 100 + 1e-9),
								})
							) : (
								<>
									<span aria-hidden="true">
										{subject.answered}/{MIN_ANSWERS}
									</span>
									<span className="sr-only">
										{t("answersOf", {
											answered: subject.answered,
											min: MIN_ANSWERS,
										})}
									</span>
								</>
							)}
						</span>
					</span>

					<span
						aria-hidden="true"
						className="relative mt-2 block h-2 rounded-full bg-tint dark:bg-accent"
					>
						{measured && (
							<span
								className="motion-bar-grow block h-full rounded-full bg-[#0a63b0] dark:bg-[#4cc2ff]"
								style={{ width: `${(subject.accuracy ?? 0) * 100}%` }}
							/>
						)}
						<span
							title={t("target")}
							className="absolute -top-1 block h-4 w-0.5 rounded-full bg-brand/50 dark:bg-white/50"
							style={{ left: `${READY_ACCURACY * 100}%` }}
						/>
					</span>

					<span className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-[0.82rem] text-muted-foreground">
						<span>
							{flagged && (
								<span className="font-semibold text-[#a35f00] dark:text-[#ffd48a]">
									{t(
										subject.label === "premalo-podataka"
											? "startHere"
											: "weakest",
									)}{" "}
								</span>
							)}
							{t(`label.${subject.label}`)}
						</span>
						<span>
							{t("seen", {
								seen,
								total: questionTotal,
								// Floor, so 199 of 200 never reads as 100 %.
								percent: Math.floor(subject.coverage * 100),
							})}
						</span>
					</span>

					{needsCoverage && (
						<span className="mt-1 block text-[0.82rem] text-muted-foreground">
							{t("needMore", { count: missingToReady })}
						</span>
					)}
				</span>

				<ChevronRight
					className="size-4 shrink-0 text-muted-foreground"
					aria-hidden="true"
				/>
			</Link>
		</li>
	);
}
