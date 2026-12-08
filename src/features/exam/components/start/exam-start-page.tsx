import { Link, useNavigate } from "@tanstack/react-router";
import { History, Play } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup } from "@/components/ui/radio-group";
import type { ExamLevel } from "@/content/course-types";
import course from "@/content/voditelj-brodice";
import ExamSkeleton from "@/features/exam/components/shared/exam-skeleton";
import ChoiceCard from "@/features/exam/components/start/choice-card";
import ExamRules from "@/features/exam/components/start/exam-rules";
import NewExamDialog from "@/features/exam/components/start/new-exam-dialog";
import PracticeHint from "@/features/exam/components/start/practice-hint";
import ResumeCard from "@/features/exam/components/start/resume-card";
import {
	examEndsAt,
	type TimerChoice,
	timerMinutes,
} from "@/features/exam/utils/exam-timer";
import { isExpired, submitIfExpired } from "@/features/exam/utils/submit-exam";
import { track } from "@/lib/analytics/track";
import { questionsForExam } from "@/lib/content/exam-questions";
import randomSeed from "@/lib/content/random-seed";
import { startExamSession } from "@/lib/progress/exam-session-actions";
import {
	activeExamSession,
	answeredCount,
	finishedExamSessions,
} from "@/lib/progress/exam-session-selectors";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";
import randomId from "@/lib/random-id";

const LEVELS: { level: ExamLevel; title: string }[] = [
	{ level: "A", title: "Kategorija A" },
	{ level: "B", title: "Kategorija B" },
];

const TIMER_TITLES: Record<TimerChoice, string> = {
	standard: "Standardno",
	extended: "Produlji",
	none: "Bez vremena",
};

function timerDetail(level: ExamLevel, choice: TimerChoice): string {
	const minutes = timerMinutes(course, level, choice);

	if (minutes === null) {
		return "Rješavaj svojim tempom, sat ne teče.";
	}

	return choice === "extended"
		? `${minutes} minuta, dvostruko vrijeme.`
		: `${minutes} minuta, kao u našoj simulaciji.`;
}

export default function ExamStartPage() {
	const navigate = useNavigate();
	const { progress, ready, level: learnerLevel, update } = useProgress();
	const [pickedLevel, setPickedLevel] = useState<ExamLevel | null>(null);
	const [timer, setTimer] = useState<TimerChoice>("standard");
	const [starting, setStarting] = useState(false);
	const [confirmingNew, setConfirmingNew] = useState(false);
	const startButton = useRef<HTMLButtonElement>(null);

	const level = pickedLevel ?? learnerLevel;
	const running = activeExamSession(progress);
	const hasHistory = finishedExamSessions(progress).length > 0;
	const timerChoices = Object.keys(TIMER_TITLES) as TimerChoice[];

	function handleLevelChange(value: string) {
		const choice = LEVELS.find((item) => item.level === value);

		if (choice) {
			setPickedLevel(choice.level);
		}
	}

	function handleTimerChange(value: string) {
		const choice = timerChoices.find((item) => item === value);

		if (choice) {
			setTimer(choice);
		}
	}

	// An exam whose time is up is submitted on start and stays in the history, so only a running one needs a question.
	function handleStartClick() {
		const unfinished = running !== undefined && !isExpired(running, Date.now());

		if (unfinished) {
			setConfirmingNew(true);
			return;
		}

		handleStart();
	}

	function handleStart() {
		if (starting) {
			return;
		}

		setStarting(true);

		const id = randomId();
		const seed = randomSeed();
		const startedAt = Date.now();

		update((current) => {
			const previous = activeExamSession(current);
			const settled = previous
				? submitIfExpired(course, current, previous.id, {
						now: startedAt,
						makeId: randomId,
					})
				: current;

			return startExamSession(settled, {
				id,
				level,
				seed,
				questionIds: questionsForExam(course, level, seed, {
					firstAidExempt: isFirstAidExempt(settled, level),
				}).map((question) => question.id),
				startedAt,
				endsAt: examEndsAt(startedAt, timerMinutes(course, level, timer)),
			});
		});

		track("exam_started", { level });
		void navigate({ to: "/ispit/$sessionId", params: { sessionId: id } });
	}

	return (
		<main className="mx-auto max-w-5xl px-4 pt-6 pb-8 sm:px-6 lg:pt-10">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<h1 className="font-serif text-3xl leading-tight">Probni ispit</h1>

				{hasHistory && (
					<Link
						to="/ispit/povijest"
						className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold text-ocean hover:bg-accent dark:text-[#4cc2ff]"
					>
						<History className="size-4" aria-hidden="true" />
						Povijest ispita
					</Link>
				)}
			</div>

			{!ready ? (
				<div className="mt-5">
					<ExamSkeleton />
				</div>
			) : (
				<div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:items-start">
					<div className="space-y-4">
						{running && <ResumeCard session={running} />}

						<fieldset className="space-y-2.5">
							<legend className="mb-2.5 font-serif text-xl">Kategorija</legend>

							<RadioGroup
								aria-label="Kategorija"
								value={level}
								onValueChange={handleLevelChange}
								className="gap-2.5"
							>
								{LEVELS.map((choice) => (
									<ChoiceCard
										key={choice.level}
										value={choice.level}
										checked={level === choice.level}
										marker={choice.level}
										title={choice.title}
										detail={
											choice.level === learnerLevel
												? "Za ovu kategoriju učiš."
												: choice.level === "A"
													? "Samo osnove plovidbe."
													: "Svih pet predmeta."
										}
									/>
								))}
							</RadioGroup>
						</fieldset>

						<fieldset className="space-y-2.5">
							<legend className="mb-2.5 font-serif text-xl">Vrijeme</legend>

							<RadioGroup
								aria-label="Vrijeme"
								value={timer}
								onValueChange={handleTimerChange}
								className="gap-2.5"
							>
								{timerChoices.map((choice) => (
									<ChoiceCard
										key={choice}
										value={choice}
										checked={timer === choice}
										marker={
											choice === "none"
												? "∞"
												: (timerMinutes(course, level, choice) ?? "")
										}
										title={TIMER_TITLES[choice]}
										detail={timerDetail(level, choice)}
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
							ref={startButton}
							type="button"
							onClick={handleStartClick}
							disabled={starting}
							className="h-14 w-full rounded-full text-[1.05rem] font-semibold"
						>
							<Play className="size-5" aria-hidden="true" />
							{running ? "Započni novi ispit" : "Započni ispit"}
						</Button>
					</div>
				</div>
			)}

			{running && (
				<NewExamDialog
					open={confirmingNew}
					onOpenChange={setConfirmingNew}
					answered={answeredCount(running)}
					total={running.questionIds.length}
					onConfirm={handleStart}
					onCloseFocus={() => startButton.current?.focus()}
				/>
			)}
		</main>
	);
}
