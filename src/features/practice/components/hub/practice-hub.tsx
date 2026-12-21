import { getRouteApi } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import type { ExamLevel, ICourse } from "@/content/course-types";
import ModeCard from "@/features/practice/components/hub/mode-card";
import ModeSheet from "@/features/practice/components/hub/mode-sheet";
import OralExamCard from "@/features/practice/components/hub/oral-exam-card";
import QuickStartCard from "@/features/practice/components/hub/quick-start-card";
import {
	HUB_MODES,
	PRACTICE_MODE_INFO,
} from "@/features/practice/constants/practice-modes";
import { weakAreaNames } from "@/features/practice/utils/weak-area-names";
import useCourse from "@/lib/content/course-context";
import { areaGroups } from "@/lib/content/question-groups";
import { toStudyDay } from "@/lib/dates/study-day";
import { ALL_DECKS, deckCards, deckStats } from "@/lib/practice/flashcard-deck";
import {
	type IPracticeContext,
	modeQuestionIds,
	practicePool,
} from "@/lib/practice/practice-pool";
import type { PracticeMode } from "@/lib/practice/practice-search";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

// Area and mixed sets always have questions, so their chip says how big the pool is instead of a count to clear.
function countLabel(
	course: ICourse,
	mode: PracticeMode,
	count: number,
	level: ExamLevel,
	t: ReturnType<typeof useTranslations<"practice">>,
): string {
	if (mode === "podrucje") {
		return t("hub.areaCount", { count: areaGroups(course, level).length });
	}

	return t("questionCount", { count });
}

const hubRoute = getRouteApi("/_app/vjezba/");

// Area and mixed sets always have questions, so their card opens even before the counts are known.
function isAlwaysOpen(mode: PracticeMode): boolean {
	return mode === "podrucje" || mode === "mjesovito";
}

export default function PracticeHub() {
	const course = useCourse();

	const { progress, ready, level } = useProgress();
	const t = useTranslations("practice");
	const { sheet } = hubRoute.useSearch();
	const navigate = hubRoute.useNavigate();

	// Opening adds a history entry, so Back closes the sheet; closing replaces it, so Back does not reopen it. The page must not jump to the top either way.
	function setOpenMode(mode: PracticeMode | null) {
		void navigate({
			search: { sheet: mode ?? undefined },
			replace: mode === null,
			resetScroll: false,
		});
	}

	const context: IPracticeContext = {
		progress,
		today: toStudyDay(new Date()),
	};

	const counts = Object.fromEntries(
		HUB_MODES.map((mode) => [
			mode,
			modeQuestionIds(course, { mode, level }, context).length,
		]),
	) as Record<PracticeMode, number>;

	// A link to a mode with nothing to practise leaves the sheet shut, as its card does.
	const openMode =
		sheet && ready && (isAlwaysOpen(sheet) || counts[sheet] > 0) ? sheet : null;

	const weakNames = weakAreaNames(course, level, progress);
	const cards = deckCards(course, level, ALL_DECKS);
	const cardStats = deckStats(cards, progress.cardBoxes, context.today);

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight sm:text-4xl">
				{t("title")}
			</h1>
			<p className="mt-2 text-[1rem] text-muted-foreground">
				{t("hub.intro", {
					count: practicePool(
						course,
						level,
						{},
						isFirstAidExempt(progress, level),
					).length,
					level,
				})}
			</p>

			<div className="mt-8">
				<QuickStartCard dueCount={ready ? counts.ponavljanje : 0} />
			</div>

			<h2 className="mt-8 font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
				{t("hub.modesHeading")}
			</h2>

			<ul className="motion-stagger mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{HUB_MODES.map((mode) => {
					const empty = ready && !isAlwaysOpen(mode) && counts[mode] === 0;

					return (
						<li key={mode}>
							<ModeCard
								info={PRACTICE_MODE_INFO[mode]}
								countLabel={
									ready || isAlwaysOpen(mode)
										? mode === "slabo"
											? t("hub.weakAreaCount", { count: weakNames.length })
											: countLabel(course, mode, counts[mode], level, t)
										: null
								}
								detail={
									mode === "slabo" && weakNames.length > 0
										? t("modes.weak.areas", { names: weakNames.join(", ") })
										: undefined
								}
								empty={empty}
								onOpen={() => setOpenMode(mode)}
							/>
						</li>
					);
				})}
			</ul>

			{cards.length > 0 && (
				<>
					<h2 className="mt-8 font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
						{t("hub.oralHeading")}
					</h2>

					<div className="mt-3">
						<OralExamCard
							total={cards.length}
							dueCount={ready ? cardStats.toReview : null}
						/>
					</div>
				</>
			)}

			<ModeSheet
				mode={openMode}
				learnerLevel={level}
				context={context}
				onClose={() => setOpenMode(null)}
			/>
		</PageShell>
	);
}
