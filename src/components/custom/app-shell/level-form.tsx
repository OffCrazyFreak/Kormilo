import { Check } from "lucide-react";
import { type ChangeEvent, useId } from "react";
import { useTranslations } from "use-intl";
import ThemeSwitch from "@/components/custom/app-shell/theme-switch";
import DrivingLicenceField from "@/components/custom/exam-settings/driving-licence-field";
import ExamOfficeField from "@/components/custom/exam-settings/exam-office-field";
import LanguageSwitch from "@/components/custom/layout/language-switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import type { ExamLevel } from "@/content/course-types";
import {
	setExamDate,
	setPassed,
	setTargetLevel,
} from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";
import { cn } from "@/lib/utils";

interface ILevelFormProps {
	className?: string;
}

const LEVEL_CHOICES: ExamLevel[] = ["A", "B"];

/** The A or B choice and the optional exam settings, saved to the progress store as they change. */
export default function LevelForm({ className }: ILevelFormProps) {
	const { progress, update } = useProgress();
	const dateId = useId();
	const dateHintId = `${dateId}-hint`;
	const passedId = `${dateId}-passed`;
	const t = useTranslations("appShell");

	function handleDateChange(event: ChangeEvent<HTMLInputElement>) {
		const value = event.target.value;

		update((current) => setExamDate(current, value === "" ? null : value));
	}

	function handleLevelChange(value: string) {
		const choice = LEVEL_CHOICES.find((level) => level === value);

		if (choice) {
			update((current) => setTargetLevel(current, choice));
		}
	}

	return (
		<div className={className}>
			<fieldset className="space-y-3">
				<legend className="sr-only">{t("levelForm.category")}</legend>

				<RadioGroup
					aria-label={t("levelForm.category")}
					value={progress.targetLevel ?? ""}
					onValueChange={handleLevelChange}
					className="gap-3"
				>
					{LEVEL_CHOICES.map((level) => {
						const chosen = progress.targetLevel === level;

						return (
							<label
								key={level}
								className={cn(
									"flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border-2 bg-card p-4 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
									chosen
										? "border-primary bg-tint dark:bg-accent"
										: "border-border",
								)}
							>
								<RadioGroupItem value={level} className="sr-only" />

								<span
									aria-hidden="true"
									className={cn(
										"grid size-9 shrink-0 place-items-center rounded-full border-2 font-mono font-semibold",
										chosen
											? "border-primary bg-primary text-primary-foreground"
											: "border-ink/25 text-ocean dark:text-[#4cc2ff] dark:border-white/20",
									)}
								>
									{chosen ? <Check className="size-4" /> : level}
								</span>

								<span className="min-w-0">
									<span className="flex flex-wrap items-center gap-2 font-semibold">
										{t("categoryName", { level })}
										{level === "B" && (
											<span className="rounded-full bg-[#ffb43c]/25 px-2 py-0.5 font-mono text-[0.68rem] tracking-wider text-[#8a5200] dark:text-[#ffd48a]">
												{t("levelForm.recommended")}
											</span>
										)}
									</span>
									<span className="mt-1 block text-[0.9rem] leading-snug text-muted-foreground">
										{t(`levelForm.detail.${level}`)}
									</span>
								</span>
							</label>
						);
					})}
				</RadioGroup>
			</fieldset>

			<div className="mt-4">
				<Label
					htmlFor={dateId}
					className="block text-[0.95rem] leading-6 font-semibold"
				>
					{t("levelForm.examDate")}
				</Label>
				<p id={dateHintId} className="text-[0.85rem] text-muted-foreground">
					{t("levelForm.examDateHint")}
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

			<div className="mt-4 flex min-h-12 items-center justify-between gap-4">
				<label htmlFor={passedId} className="min-w-0">
					<span className="block font-semibold">{t("levelForm.passed")}</span>
					<span className="block text-[0.85rem] text-muted-foreground">
						{t("levelForm.passedHint")}
					</span>
				</label>
				<Switch
					id={passedId}
					checked={progress.passedAt !== null}
					onCheckedChange={(passed) =>
						update((current) => setPassed(current, passed, Date.now()))
					}
				/>
			</div>

			<DrivingLicenceField className="mt-4" />

			<ExamOfficeField className="mt-4" />

			<ThemeSwitch className="mt-4" />

			<LanguageSwitch className="mt-4" />
		</div>
	);
}
