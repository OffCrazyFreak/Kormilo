import { useTranslations } from "use-intl";
import OralRounds from "@/features/practice/components/flashcards/oral-rounds";
import SessionTopBar from "@/features/practice/components/session/session-top-bar";
import { deckTitle } from "@/features/practice/utils/deck-title";
import useCourse from "@/lib/content/course-context";
import type { DeckId } from "@/lib/practice/flashcard-deck";
import useProgress from "@/lib/progress/use-progress";

interface IOralSessionProps {
	deck: DeckId;
	asAskedOnly: boolean;
}

/** Waits for the stored card boxes, because the order puts due and new cards first. */
export default function OralSession({ deck, asAskedOnly }: IOralSessionProps) {
	const course = useCourse();
	const { ready } = useProgress();
	const t = useTranslations("practice");

	if (!ready) {
		return (
			<SessionTopBar
				title={deckTitle(deck, course.subjectLabels, t)}
				closeTo="/vjezba/usmeno"
				closeLabel={t("cards.close")}
				position={null}
			/>
		);
	}

	return <OralRounds deck={deck} asAskedOnly={asAskedOnly} />;
}
