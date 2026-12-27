import { AREA_SLUGS, COURSE_SLUG, INTRO_LESSON } from "@/content/active-course";
import { defineCourse } from "@/content/define-course";
import type { AreaSlug, ILesson, IQuestion } from "@/content/types";
import izbjegavanjeSudaraLessons from "./areas/izbjegavanje-sudara/lessons";
import izbjegavanjeSudaraQuestions from "./areas/izbjegavanje-sudara/questions";
import karteNavigacijaLessons from "./areas/karte-navigacija/lessons";
import karteNavigacijaQuestions from "./areas/karte-navigacija/questions";
import meteorologijaLessons from "./areas/meteorologija/lessons";
import meteorologijaQuestions from "./areas/meteorologija/questions";
import motoristikaLessons from "./areas/motoristika/lessons";
import motoristikaQuestions from "./areas/motoristika/questions";
import plovneOznakeLessons from "./areas/plovne-oznake/lessons";
import plovneOznakeQuestions from "./areas/plovne-oznake/questions";
import pomorstvoManevriranjeLessons from "./areas/pomorstvo-manevriranje/lessons";
import pomorstvoManevriranjeQuestions from "./areas/pomorstvo-manevriranje/questions";
import propisiLessons from "./areas/propisi/lessons";
import propisiQuestions from "./areas/propisi/questions";
import sigurnostPrvaPomocLessons from "./areas/sigurnost-prva-pomoc/lessons";
import sigurnostPrvaPomocQuestions from "./areas/sigurnost-prva-pomoc/questions";
import svjetlaZnakoviLessons from "./areas/svjetla-znakovi/lessons";
import svjetlaZnakoviQuestions from "./areas/svjetla-znakovi/questions";
import vhfRadioLessons from "./areas/vhf-radio/lessons";
import vhfRadioQuestions from "./areas/vhf-radio/questions";
import areasIndex from "./areas-index";
import examOffices, { EXAM_OFFICES_CHECKED_ON } from "./exam-offices";
import glossary from "./glossary";
import lectureZero from "./lecture-0";
import recurringTopics from "./recurring-topics";
import studyCards from "./study-cards";
import oralQuestionCards from "./study-cards-oral-questions";
import practicalCards from "./study-cards-practical";
import radioCards from "./study-cards-radio";
import topicCards from "./study-cards-topics";
import { SUBJECT_LABELS } from "./subjects";

const contentByArea = {
	"izbjegavanje-sudara": {
		lessons: izbjegavanjeSudaraLessons,
		questions: izbjegavanjeSudaraQuestions,
	},
	"karte-navigacija": {
		lessons: karteNavigacijaLessons,
		questions: karteNavigacijaQuestions,
	},
	meteorologija: {
		lessons: meteorologijaLessons,
		questions: meteorologijaQuestions,
	},
	motoristika: { lessons: motoristikaLessons, questions: motoristikaQuestions },
	"plovne-oznake": {
		lessons: plovneOznakeLessons,
		questions: plovneOznakeQuestions,
	},
	"pomorstvo-manevriranje": {
		lessons: pomorstvoManevriranjeLessons,
		questions: pomorstvoManevriranjeQuestions,
	},
	propisi: { lessons: propisiLessons, questions: propisiQuestions },
	"sigurnost-prva-pomoc": {
		lessons: sigurnostPrvaPomocLessons,
		questions: sigurnostPrvaPomocQuestions,
	},
	"svjetla-znakovi": {
		lessons: svjetlaZnakoviLessons,
		questions: svjetlaZnakoviQuestions,
	},
	"vhf-radio": { lessons: vhfRadioLessons, questions: vhfRadioQuestions },
} satisfies {
	[Slug in AreaSlug]: {
		lessons: ILesson<Slug>[];
		questions: IQuestion<Slug>[];
	};
};

// The app's own mock exam: the real exam is oral and has no official question count or pass mark.
const course = defineCourse({
	slug: COURSE_SLUG,
	title: "Voditelj brodice",
	subjectLabels: SUBJECT_LABELS,
	introLessonSlug: INTRO_LESSON.slug,
	areas: areasIndex,
	lessons: [
		lectureZero,
		...AREA_SLUGS.flatMap((slug): ILesson[] => contentByArea[slug].lessons),
	],
	questions: AREA_SLUGS.flatMap(
		(slug): IQuestion[] => contentByArea[slug].questions,
	),
	studyCards: [
		...studyCards,
		...topicCards,
		...oralQuestionCards,
		...practicalCards,
		...radioCards,
	],
	glossary,
	recurringTopics,
	// The harbour master's exam record cites Pravilnik o brodicama i jahtama (NN 27/2005), članak 63: written proof of a prior pass exempts item 8 (first aid) of subject IV.
	firstAidLessonSlugs: ["prva-pomoc-osnove", "prva-pomoc-postupci"],
	firstAidCardIds: ["qa-040"],
	examOffices,
	examOfficesCheckedOn: EXAM_OFFICES_CHECKED_ON,
	examFormats: {
		A: { questions: 20, minutes: 20, passPercent: 70, perSubject: false },
		B: { questionsPerSubject: 8, minutes: 45, passPerSubject: 6 },
	},
});

export default course;
