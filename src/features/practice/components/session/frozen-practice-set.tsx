import { useState } from "react";
import { useTranslations } from "use-intl";
import course from "@/content/voditelj-brodice";
import EmptySet from "@/features/practice/components/session/empty-set";
import PracticeSet from "@/features/practice/components/session/practice-set";
import { PRACTICE_MODE_INFO } from "@/features/practice/constants/practice-modes";
import randomSeed from "@/lib/content/random-seed";
import { toStudyDay } from "@/lib/dates/study-day";
import {
	type IPracticeExclusions,
	practiceLevel,
	selectPracticeQuestions,
} from "@/lib/practice/practice-pool";
import type { IPracticeSearch } from "@/lib/practice/practice-search";
import type { ISessionAnswer } from "@/lib/practice/practice-session";
import useProgress from "@/lib/progress/use-progress";

interface IFrozenPracticeSetProps {
	search: IPracticeSearch;
	title: string;
	exclusions: IPracticeExclusions;
	onAgain: (answers: ISessionAnswer[]) => void;
}

// The questions are picked once per set, so answering a wrong question right does not pull it out mid-set.
export default function FrozenPracticeSet({
	search,
	title,
	exclusions,
	onAgain,
}: IFrozenPracticeSetProps) {
	const { progress, level } = useProgress();
	const t = useTranslations("practice");

	const [questions] = useState(() =>
		selectPracticeQuestions(
			course,
			{ ...search, level: practiceLevel(level, search.level) },
			{ progress, today: toStudyDay(new Date()) },
			randomSeed(),
			exclusions,
		),
	);

	if (questions.length === 0) {
		return (
			<EmptySet
				title={title}
				message={t(`modes.${PRACTICE_MODE_INFO[search.mode].messageKey}.empty`)}
			/>
		);
	}

	return (
		<PracticeSet
			title={title}
			questions={questions}
			deferFeedback={search.feedback === "end"}
			onAgain={onAgain}
		/>
	);
}
