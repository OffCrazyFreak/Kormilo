import { getRouteApi } from "@tanstack/react-router";
import PageShell from "@/components/custom/layout/page-shell";
import type { ExamLevel } from "@/content/course-types";
import course from "@/content/voditelj-brodice";
import ModeCard from "@/features/practice/components/hub/mode-card";
import ModeSheet from "@/features/practice/components/hub/mode-sheet";
import OralExamCard from "@/features/practice/components/hub/oral-exam-card";
import QuickStartCard from "@/features/practice/components/hub/quick-start-card";
import {
	HUB_MODES,
	PRACTICE_MODE_INFO,
} from "@/features/practice/constants/practice-modes";
import { areaGroups } from "@/lib/content/question-groups";
import { toStudyDay } from "@/lib/dates/study-day";
import { pluralHr } from "@/lib/plural";
import { ALL_DECKS, deckCards, deckStats } from "@/lib/practice/flashcard-deck";
import {
	type IPracticeContext,
	modeQuestionIds,
	practicePool,
} from "@/lib/practice/practice-pool";
import type { PracticeMode } from "@/lib/practice/practice-search";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

function questionCount(count: number): string {
	return `${count} ${pluralHr(count, "pitanje", "pitanja", "pitanja")}`;
}

// Area and mixed sets always have questions, so their chip says how big the pool is instead of a count to clear.
function countLabel(
	mode: PracticeMode,
	count: number,
	level: ExamLevel,
): string {
	if (mode === "podrucje") {
		return `${areaGroups(course, level).length} područja`;
	}

	return questionCount(count);
}

const hubRoute = getRouteApi("/_app/vjezba/");

// Area and mixed sets always have questions, so their card opens even before the counts are known.
function isAlwaysOpen(mode: PracticeMode): boolean {
	return mode === "podrucje" || mode === "mjesovito";
}

export default function PracticeHub() {
	const { progress, ready, level } = useProgress();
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

	const cards = deckCards(course, level, ALL_DECKS);
	const cardStats = deckStats(cards, progress.cardBoxes, context.today);

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight sm:text-4xl">Vježba</h1>
			<p className="mt-2 text-[1rem] text-muted-foreground">
				{questionCount(
					practicePool(course, level, {}, isFirstAidExempt(progress, level))
						.length,
				)}{" "}
				za kategoriju {level}. Svaki odgovor ide u tvoju procjenu spremnosti.
			</p>

			<div className="mt-8">
				<QuickStartCard dueCount={ready ? counts.ponavljanje : 0} />
			</div>

			<h2 className="mt-8 font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
				NAČINI VJEŽBE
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
										? countLabel(mode, counts[mode], level)
										: null
								}
								empty={empty}
								onOpen={() => setOpenMode(mode)}
							/>
						</li>
					);
				})}
			</ul>

			<h2 className="mt-8 font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
				USMENI ISPIT
			</h2>

			<div className="mt-3">
				<OralExamCard
					total={cards.length}
					dueCount={ready ? cardStats.due : null}
				/>
			</div>

			<ModeSheet
				mode={openMode}
				learnerLevel={level}
				context={context}
				onClose={() => setOpenMode(null)}
			/>
		</PageShell>
	);
}
