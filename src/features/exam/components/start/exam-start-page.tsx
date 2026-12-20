import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, History, Play } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import { RadioGroup } from "@/components/ui/radio-group";
import type { ExamLevel, ICourse } from "@/content/course-types";
import ExamSkeleton from "@/features/exam/components/shared/exam-skeleton";
import ChoiceCard from "@/features/exam/components/start/choice-card";
import ExamRules from "@/features/exam/components/start/exam-rules";
import NewExamDialog from "@/features/exam/components/start/new-exam-dialog";
import PracticeHint from "@/features/exam/components/start/practice-hint";
import ResumeCard from "@/features/exam/components/start/resume-card";
import { playableExamBlocks } from "@/features/exam/utils/exam-blocks";
import {
	isExpired,
	submitActiveIfExpired,
} from "@/features/exam/utils/submit-exam";
import { trackExamSubmitted } from "@/features/exam/utils/track-exam-submitted";
import { track } from "@/lib/analytics/track";
import useCourse from "@/lib/content/course-context";
import { questionsForExam } from "@/lib/content/exam-questions";
import randomSeed from "@/lib/content/random-seed";
import {
	examEndsAt,
	type TimerChoice,
	timerMinutes,
} from "@/lib/exam/exam-timer";
import { startExamSession } from "@/lib/progress/exam/exam-session-actions";
import {
	activeExamSession,
	answeredCount,
	finishedExamSessions,
} from "@/lib/progress/exam/exam-session-selectors";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IExamSession } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";
import randomId from "@/lib/random-id";

const LEVELS: ExamLevel[] = ["A", "B"];

const TIMER_CHOICES: TimerChoice[] = ["standard", "extended", "none"];

function timerDetail(
	course: ICourse,
	level: ExamLevel,
	choice: TimerChoice,
	t: ReturnType<typeof useTranslations<"exam.start">>,
): string {
	const minutes = timerMinutes(course, level, choice);

	if (minutes === null) {
		return t("timer.noneDetail");
	}

	return choice === "extended"
		? t("timer.extendedDetail", { minutes })
		: t("timer.standardDetail", { minutes });
}

export default function ExamStartPage() {
	const course = useCourse();

	const navigate = useNavigate();
	const t = useTranslations("exam.start");
	const { progress, ready, level: learnerLevel, update } = useProgress();
	const [pickedLevel, setPickedLevel] = useState<ExamLevel | null>(null);
	const [timer, setTimer] = useState<TimerChoice>("standard");
	const [starting, setStarting] = useState(false);
	const [confirmingId, setConfirmingId] = useState<string | null>(null);
	const startButton = useRef<HTMLButtonElement>(null);

	const level = pickedLevel ?? learnerLevel;
	const running = activeExamSession(progress);
	const outdated = Boolean(running && !playableExamBlocks(course, running));
	const hasHistory = finishedExamSessions(progress).length > 0;

	function handleLevelChange(value: string) {
		const choice = LEVELS.find((item) => item === value);

		if (choice) {
			setPickedLevel(choice);
		}
	}

	function handleTimerChange(value: string) {
		const choice = TIMER_CHOICES.find((item) => item === value);

		if (choice) {
			setTimer(choice);
		}
	}

	// An exam whose time is up is submitted on start and stays in the history, so only a running one needs a question.
	function handleStartClick() {
		const unfinished = running !== undefined && !isExpired(running, Date.now());

		if (unfinished && !outdated) {
			setConfirmingId(running.id);
			return;
		}

		handleStart();
	}

	function handleStart(confirmedId?: string) {
		if (outdated && running) {
			void navigate({
				to: "/ispit/$sessionId",
				params: { sessionId: running.id },
			});
			return;
		}

		if (starting) {
			return;
		}

		setStarting(true);

		const id = randomId();
		const seed = randomSeed();
		const startedAt = Date.now();

		// Another tab may have submitted the expired exam already, so it is reported only when this update does it.
		let outdatedId: string | undefined;
		let changed = false;
		let submitted: IExamSession | undefined;

		update((current) => {
			const settled = submitActiveIfExpired(course, current, {
				now: startedAt,
				makeId: randomId,
			});

			const remaining = activeExamSession(settled.progress);
			if (remaining && !playableExamBlocks(course, remaining)) {
				outdatedId = remaining.id;
				return current;
			}

			// Another tab can replace the exam before its storage event arrives.
			if (remaining && remaining.id !== confirmedId) {
				changed = true;
				return current;
			}
			submitted = settled.submitted;

			return startExamSession(settled.progress, {
				id,
				level,
				seed,
				questionIds: questionsForExam(course, level, seed, {
					firstAidExempt: isFirstAidExempt(settled.progress, level),
				}).map((question) => question.id),
				startedAt,
				endsAt: examEndsAt(startedAt, timerMinutes(course, level, timer)),
			});
		});

		if (changed) {
			setStarting(false);
			return;
		}
		if (outdatedId) {
			setStarting(false);
			void navigate({
				to: "/ispit/$sessionId",
				params: { sessionId: outdatedId },
			});
			return;
		}

		if (submitted) {
			trackExamSubmitted(submitted);
		}

		track("exam_started", { level });
		void navigate({ to: "/ispit/$sessionId", params: { sessionId: id } });
	}

	return (
		<PageShell>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>

				{hasHistory && (
					<Link
						to="/ispit/povijest"
						className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold text-ocean hover:bg-accent dark:text-[#4cc2ff]"
					>
						<History className="size-4" aria-hidden="true" />
						{t("historyLink")}
					</Link>
				)}
			</div>

			{!ready ? (
				<div className="mt-8">
					<ExamSkeleton />
				</div>
			) : (
				<div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:items-start">
					<div className="space-y-4">
						{running && <ResumeCard session={running} outdated={outdated} />}

						<fieldset className="space-y-3">
							<legend className="mb-3 font-serif text-xl">
								{t("category.heading")}
							</legend>

							<RadioGroup
								aria-label={t("category.heading")}
								value={level}
								onValueChange={handleLevelChange}
								className="gap-3"
							>
								{LEVELS.map((choice) => (
									<ChoiceCard
										key={choice}
										value={choice}
										checked={level === choice}
										marker={choice}
										title={t("category.title", { level: choice })}
										detail={
											choice === learnerLevel
												? t("category.learning")
												: choice === "A"
													? t("category.detailA")
													: t("category.detailB")
										}
									/>
								))}
							</RadioGroup>
						</fieldset>

						<fieldset className="space-y-3">
							<legend className="mb-3 font-serif text-xl">
								{t("timer.heading")}
							</legend>

							<RadioGroup
								aria-label={t("timer.heading")}
								value={timer}
								onValueChange={handleTimerChange}
								className="gap-3"
							>
								{TIMER_CHOICES.map((choice) => (
									<ChoiceCard
										key={choice}
										value={choice}
										checked={timer === choice}
										marker={
											choice === "none"
												? "∞"
												: (timerMinutes(course, level, choice) ?? "")
										}
										title={t(`timer.titles.${choice}`)}
										detail={timerDetail(course, level, choice, t)}
									/>
								))}
							</RadioGroup>
						</fieldset>
					</div>

					<div className="space-y-4">
						<ExamRules
							course={course}
							level={level}
							firstAidExempt={isFirstAidExempt(progress, level)}
						/>
						<PracticeHint
							course={course}
							level={level}
							attempts={progress.attempts}
							firstAidExempt={isFirstAidExempt(progress, level)}
						/>

						<Button
							size="primary"
							ref={startButton}
							type="button"
							onClick={handleStartClick}
							disabled={starting}
							aria-label={outdated ? t("resume.viewSaved") : undefined}
							className="w-full text-[1.05rem]"
						>
							{outdated ? (
								<ArrowRight className="size-5" aria-hidden="true" />
							) : (
								<Play className="size-5" aria-hidden="true" />
							)}
							{outdated
								? t("resume.view")
								: running
									? t("startNewButton")
									: t("startButton")}
						</Button>
					</div>
				</div>
			)}

			{running && (
				<NewExamDialog
					open={!outdated && confirmingId === running.id}
					onOpenChange={(open) => setConfirmingId(open ? running.id : null)}
					answered={answeredCount(running)}
					total={running.questionIds.length}
					onConfirm={() => handleStart(confirmingId ?? undefined)}
					onCloseFocus={() => startButton.current?.focus()}
				/>
			)}
		</PageShell>
	);
}
