import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useId, useState } from "react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import type { ExamLevel } from "@/content/course-types";
import type { AreaSlug } from "@/content/types";
import AreaChoiceList from "@/features/practice/components/hub/area-choice-list";
import ChoiceChips from "@/features/practice/components/hub/choice-chips";
import { PRACTICE_MODE_INFO } from "@/features/practice/constants/practice-modes";
import { weakAreaNames } from "@/features/practice/utils/weak-area-names";
import useCourse from "@/lib/content/course-context";
import {
	type IPracticeContext,
	modeQuestionIds,
} from "@/lib/practice/practice-pool";
import type {
	PracticeMode,
	SessionLength,
} from "@/lib/practice/practice-search";

interface IModeSheetBodyProps {
	mode: PracticeMode;
	learnerLevel: ExamLevel;
	context: IPracticeContext;
}

export default function ModeSheetBody({
	mode,
	learnerLevel,
	context,
}: IModeSheetBodyProps) {
	const course = useCourse();

	const t = useTranslations("practice");
	const info = PRACTICE_MODE_INFO[mode];
	const switchId = useId();
	const [pickedArea, setArea] = useState<AreaSlug | undefined>(undefined);
	const [length, setLength] = useState<SessionLength>(10);
	const [level, setLevel] = useState<ExamLevel>(learnerLevel);
	const [endFeedback, setEndFeedback] = useState(false);

	const needsArea = mode === "podrucje";
	const areaChoices = needsArea
		? course.areas
				.map((candidate) => ({
					area: candidate,
					count: modeQuestionIds(
						course,
						{ mode, level, area: candidate.slug },
						context,
					).length,
				}))
				.filter((choice) => choice.count > 0)
		: [];

	// A level switch can leave the picked area with no questions, so it no longer counts as picked.
	const area = areaChoices.some((choice) => choice.area.slug === pickedArea)
		? pickedArea
		: undefined;
	const available = modeQuestionIds(course, { mode, level, area }, context);
	const count =
		length === "sve" ? available.length : Math.min(length, available.length);
	const weakNames =
		mode === "slabo" ? weakAreaNames(course, level, context.progress) : [];
	const waitsForArea = needsArea && area === undefined;

	const canStart = count > 0 && !waitsForArea;

	return (
		<>
			<SheetTitle className="pr-10 font-serif text-xl">
				{t(`modes.${info.messageKey}.title`)}
			</SheetTitle>
			<SheetDescription className="mt-1">
				{t(`modes.${info.messageKey}.description`)}
			</SheetDescription>
			{weakNames.length > 0 && (
				<p className="mt-1 text-[0.9rem] font-medium">
					{t("modes.weak.areas", { names: weakNames.join(", ") })}
				</p>
			)}

			<div className="mt-4 space-y-4">
				{needsArea && (
					<AreaChoiceList
						choices={areaChoices}
						value={area}
						onChange={setArea}
					/>
				)}

				<ChoiceChips
					legend={t("modeSheet.lengthLegend")}
					value={length}
					onChange={setLength}
					choices={[
						{ value: 10, label: "10" },
						{ value: 20, label: "20" },
						{
							value: "sve",
							label: waitsForArea
								? t("modeSheet.all")
								: t("modeSheet.allCount", { count: available.length }),
						},
					]}
				/>

				{learnerLevel === "B" ? (
					<ChoiceChips
						legend={t("modeSheet.levelLegend")}
						value={level}
						onChange={setLevel}
						choices={[
							{ value: "B", label: t("modeSheet.levelB") },
							{ value: "A", label: t("modeSheet.levelAOnly") },
						]}
					/>
				) : (
					<p className="text-[0.9rem] text-muted-foreground">
						{t("modeSheet.levelANote")}
					</p>
				)}

				<div className="flex items-start justify-between gap-4 rounded-2xl border border-border p-4">
					<label htmlFor={switchId} className="min-w-0 cursor-pointer">
						<span className="block text-[0.95rem] font-semibold">
							{t("modeSheet.endFeedback")}
						</span>
						<span className="mt-1 block text-[0.85rem] leading-snug text-muted-foreground">
							{t("modeSheet.endFeedbackDescription")}
						</span>
					</label>
					<Switch
						id={switchId}
						checked={endFeedback}
						onCheckedChange={setEndFeedback}
						className="mt-1"
					/>
				</div>
			</div>

			<div className="sticky z-20 -bottom-[calc(1.25rem+env(safe-area-inset-bottom))] -mx-5 mt-4 -mb-[calc(1.25rem+env(safe-area-inset-bottom))] border-t border-border bg-background px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
				<Button
					asChild={canStart}
					disabled={!canStart}
					className="h-12 w-full rounded-full text-[1rem] font-semibold"
				>
					{canStart ? (
						<Link
							to="/vjezba/serija"
							search={{
								mode,
								area,
								length,
								level,
								feedback: endFeedback ? "end" : "instant",
							}}
						>
							{t("modeSheet.start", { count })}
							<ArrowRight className="size-4" aria-hidden="true" />
						</Link>
					) : (
						<span>
							{waitsForArea
								? t("modeSheet.pickArea")
								: t("modeSheet.noQuestions")}
						</span>
					)}
				</Button>
			</div>
		</>
	);
}
