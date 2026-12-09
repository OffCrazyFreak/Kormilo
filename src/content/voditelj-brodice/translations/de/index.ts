import { SUBJECT_LABELS } from "@/content/voditelj-brodice/subjects";
import areas from "@/content/voditelj-brodice/translations/de/areas";
import type { ICourseTranslation } from "@/content/voditelj-brodice/translations/types";

// Filled in with the translated lessons, questions and cards; an item missing here is shown in Croatian.
const translation: ICourseTranslation = {
	...areas,
	subjectLabels: SUBJECT_LABELS,
	lessons: [],
	questions: [],
	studyCards: [],
	recurringTopics: [],
	examOffices: [],
};

export default translation;
