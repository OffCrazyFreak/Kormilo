import { useState } from "react";
import { useTranslations } from "use-intl";
import EmptySet from "@/features/practice/components/session/empty-set";
import PracticeSet from "@/features/practice/components/session/practice-set";
import { PRACTICE_MODE_INFO } from "@/features/practice/constants/practice-modes";
import useCourse from "@/lib/content/course-context";
import { getQuestions } from "@/lib/content/course-selectors";
import randomSeed from "@/lib/content/random-seed";
import { toStudyDay } from "@/lib/dates/study-day";
import {
	type IPracticeExclusions,
	practiceLevel,
	selectPracticeQuestions,
} from "@/lib/practice/practice-pool";
import type { IPracticeSearch } from "@/lib/practice/practice-search";
import type { ISessionAnswer } from "@/lib/practice/practice-session";
import {
	practiceSnapshotKey,
	readPracticeSnapshot,
} from "@/lib/practice/practice-snapshot";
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
	const course = useCourse();

	const { progress, level } = useProgress();
	const t = useTranslations("practice");

	const snapshotKey = practiceSnapshotKey(search);

	// A set left by the back button or a menu link continues with the same questions; it is dropped when a saved question or a picked option no longer exists.
	const [resume] = useState(() => {
		const snapshot = readPracticeSnapshot(snapshotKey);
		const ids = snapshot?.state.questionIds ?? [];
		const saved = getQuestions(course, {
			ids,
			level: practiceLevel(level, search.level),
		});

		const current = saved[snapshot?.state.index ?? 0];
		const optionIds = new Set(current?.options.map((option) => option.id));
		const pickedKnown = snapshot?.state.selected.every((id) =>
			optionIds.has(id),
		);

		return snapshot &&
			saved.length === ids.length &&
			ids.length > 0 &&
			pickedKnown
			? { snapshot, questions: saved }
			: null;
	});

	const [questions] = useState(
		() =>
			resume?.questions ??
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
			snapshotKey={snapshotKey}
			resume={resume?.snapshot ?? null}
			onAgain={onAgain}
		/>
	);
}
