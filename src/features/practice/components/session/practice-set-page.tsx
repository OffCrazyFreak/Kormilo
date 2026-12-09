import { useState } from "react";
import { useTranslations } from "use-intl";
import type { ICourse } from "@/content/course-types";
import FrozenPracticeSet from "@/features/practice/components/session/frozen-practice-set";
import SessionTopBar from "@/features/practice/components/session/session-top-bar";
import { PRACTICE_MODE_INFO } from "@/features/practice/constants/practice-modes";
import useCourse from "@/lib/content/course-context";
import { getArea, getLesson } from "@/lib/content/course-selectors";
import {
	againExclusions,
	type IPracticeExclusions,
} from "@/lib/practice/practice-pool";
import type { IPracticeSearch } from "@/lib/practice/practice-search";
import type { ISessionAnswer } from "@/lib/practice/practice-session";
import { practiceSnapshotKey } from "@/lib/practice/practice-snapshot";
import useProgress from "@/lib/progress/use-progress";
import { clearSnapshot } from "@/lib/session/session-snapshot";

interface IPracticeSetPageProps {
	search: IPracticeSearch;
	/** Switches the URL to a 10-question set for "Još 10". */
	onLengthTen: () => void;
}

function setTitle(
	course: ICourse,
	search: IPracticeSearch,
	t: ReturnType<typeof useTranslations<"practice">>,
): string {
	const lesson = search.lesson ? getLesson(course, search.lesson) : undefined;
	const area = search.area ? getArea(course, search.area) : undefined;

	if (lesson) {
		return lesson.title;
	}

	if (area) {
		return area.title;
	}

	if (search.subject) {
		return course.subjectLabels[search.subject];
	}

	return t(`modes.${PRACTICE_MODE_INFO[search.mode].messageKey}.title`);
}

/** Waits for the stored progress, because wrong, weak, flagged and due sets are built from it. */
export default function PracticeSetPage({
	search,
	onLengthTen,
}: IPracticeSetPageProps) {
	const { ready } = useProgress();
	const t = useTranslations("practice");
	const [run, setRun] = useState(0);
	const [exclusions, setExclusions] = useState<IPracticeExclusions>({});
	const course = useCourse();
	const title = setTitle(course, search, t);

	function handleAgain(answers: ISessionAnswer[]) {
		// The new set has its own address; an older unfinished set saved there must not come back with the answers just given.
		clearSnapshot(practiceSnapshotKey({ ...search, length: 10 }));
		clearSnapshot(practiceSnapshotKey(search));
		setExclusions(againExclusions(search.mode, answers));
		setRun((current) => current + 1);
		onLengthTen();
	}

	if (!ready) {
		return (
			<SessionTopBar
				title={title}
				closeTo="/vjezba"
				closeLabel={t("set.close")}
				position={null}
			/>
		);
	}

	return (
		<FrozenPracticeSet
			key={`${run}:${JSON.stringify(search)}`}
			search={search}
			title={title}
			exclusions={exclusions}
			onAgain={handleAgain}
		/>
	);
}
