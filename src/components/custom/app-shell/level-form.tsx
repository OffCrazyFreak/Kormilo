import { Check } from "lucide-react";
import { type ChangeEvent, useId } from "react";
import DrivingLicenceField from "@/components/custom/exam-settings/driving-licence-field";
import ExamOfficeField from "@/components/custom/exam-settings/exam-office-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { ExamLevel } from "@/content/course-types";
import { setExamDate, setTargetLevel } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";
import { cn } from "@/lib/utils";

interface ILevelFormProps {
	className?: string;
}

const LEVEL_CHOICES: { level: ExamLevel; title: string; detail: string }[] = [
	{
		level: "A",
		title: "Kategorija A",
		detail: "Od 15 godina. Brodica do 7 m i 15 kW, do 6 NM od obale.",
	},
	{
		level: "B",
		title: "Kategorija B",
		detail:
			"Od 16 godina. Brodice do 15 m i jahte do 18 m, do 12 NM. Pokriva i sve iz A.",
	},
];

/** The A or B choice and the optional exam settings, saved to the progress store as they change. */
export default function LevelForm({ className }: ILevelFormProps) {
	const { progress, update } = useProgress();
	const dateId = useId();
	const dateHintId = `${dateId}-hint`;

	function handleDateChange(event: ChangeEvent<HTMLInputElement>) {
		const value = event.target.value;

		update((current) => setExamDate(current, value === "" ? null : value));
	}

	function handleLevelChange(value: string) {
		const choice = LEVEL_CHOICES.find((item) => item.level === value);

		if (choice) {
			update((current) => setTargetLevel(current, choice.level));
		}
	}

	return (
		<div className={className}>
			<fieldset className="space-y-2.5">
				<legend className="sr-only">Kategorija</legend>

				<RadioGroup
					aria-label="Kategorija"
					value={progress.targetLevel ?? ""}
					onValueChange={handleLevelChange}
					className="gap-2.5"
				>
					{LEVEL_CHOICES.map((choice) => {
						const chosen = progress.targetLevel === choice.level;

						return (
							<label
								key={choice.level}
								className={cn(
									"flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border-2 bg-card p-4 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
									chosen
										? "border-primary bg-tint dark:bg-accent"
										: "border-border",
								)}
							>
								<RadioGroupItem value={choice.level} className="sr-only" />

								<span
									aria-hidden="true"
									className={cn(
										"grid size-9 shrink-0 place-items-center rounded-full border-2 font-mono font-semibold",
										chosen
											? "border-primary bg-primary text-primary-foreground"
											: "border-ink/25 text-ocean dark:text-[#4cc2ff] dark:border-white/20",
									)}
								>
									{chosen ? <Check className="size-4" /> : choice.level}
								</span>

								<span className="min-w-0">
									<span className="flex flex-wrap items-center gap-2 font-semibold">
										{choice.title}
										{choice.level === "B" && (
											<span className="rounded-full bg-[#ffb43c]/25 px-2 py-0.5 font-mono text-[0.68rem] tracking-wider text-[#8a5200] dark:text-[#ffd48a]">
												PREPORUKA
											</span>
										)}
									</span>
									<span className="mt-0.5 block text-[0.9rem] leading-snug text-muted-foreground">
										{choice.detail}
									</span>
								</span>
							</label>
						);
					})}
				</RadioGroup>
			</fieldset>

			<div className="mt-5">
				<Label
					htmlFor={dateId}
					className="block text-[0.95rem] leading-6 font-semibold"
				>
					Datum ispita
				</Label>
				<p id={dateHintId} className="text-[0.85rem] text-muted-foreground">
					Ako ga već znaš, računamo koliko je dana ostalo.
				</p>
				<Input
					id={dateId}
					type="date"
					aria-describedby={dateHintId}
					value={progress.examDate ?? ""}
					onChange={handleDateChange}
					className="mt-2 h-12 rounded-xl border-2 border-border bg-card text-[1rem] shadow-none md:text-[1rem] dark:bg-card"
				/>
			</div>

			<DrivingLicenceField className="mt-5" />

			<ExamOfficeField className="mt-5" />
		</div>
	);
}
