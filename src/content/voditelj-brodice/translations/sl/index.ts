import areas from "@/content/voditelj-brodice/translations/sl/areas";
import cardsOral from "@/content/voditelj-brodice/translations/sl/cards-oral";
import cardsPractical from "@/content/voditelj-brodice/translations/sl/cards-practical";
import cardsQa from "@/content/voditelj-brodice/translations/sl/cards-qa";
import cardsRadio from "@/content/voditelj-brodice/translations/sl/cards-radio";
import cardsTopics from "@/content/voditelj-brodice/translations/sl/cards-topics";
import glossary from "@/content/voditelj-brodice/translations/sl/glossary";
import introLesson from "@/content/voditelj-brodice/translations/sl/intro-lesson";
import izbjegavanjeSudaraLessons from "@/content/voditelj-brodice/translations/sl/izbjegavanje-sudara-lessons";
import izbjegavanjeSudaraQuestions from "@/content/voditelj-brodice/translations/sl/izbjegavanje-sudara-questions";
import karteNavigacijaLessons from "@/content/voditelj-brodice/translations/sl/karte-navigacija-lessons";
import karteNavigacijaQuestions from "@/content/voditelj-brodice/translations/sl/karte-navigacija-questions";
import meta from "@/content/voditelj-brodice/translations/sl/meta";
import meteorologijaLessons from "@/content/voditelj-brodice/translations/sl/meteorologija-lessons";
import meteorologijaQuestions from "@/content/voditelj-brodice/translations/sl/meteorologija-questions";
import motoristikaLessons from "@/content/voditelj-brodice/translations/sl/motoristika-lessons";
import motoristikaQuestions from "@/content/voditelj-brodice/translations/sl/motoristika-questions";
import plovneOznakeLessons from "@/content/voditelj-brodice/translations/sl/plovne-oznake-lessons";
import plovneOznakeQuestions from "@/content/voditelj-brodice/translations/sl/plovne-oznake-questions";
import pomorstvoManevriranjeLessons from "@/content/voditelj-brodice/translations/sl/pomorstvo-manevriranje-lessons";
import pomorstvoManevriranjeQuestions from "@/content/voditelj-brodice/translations/sl/pomorstvo-manevriranje-questions";
import propisiLessons from "@/content/voditelj-brodice/translations/sl/propisi-lessons";
import propisiQuestions from "@/content/voditelj-brodice/translations/sl/propisi-questions";
import sigurnostPrvaPomocLessons from "@/content/voditelj-brodice/translations/sl/sigurnost-prva-pomoc-lessons";
import sigurnostPrvaPomocQuestions from "@/content/voditelj-brodice/translations/sl/sigurnost-prva-pomoc-questions";
import svjetlaZnakoviLessons from "@/content/voditelj-brodice/translations/sl/svjetla-znakovi-lessons";
import svjetlaZnakoviQuestions from "@/content/voditelj-brodice/translations/sl/svjetla-znakovi-questions";
import vhfRadioLessons from "@/content/voditelj-brodice/translations/sl/vhf-radio-lessons";
import vhfRadioQuestions from "@/content/voditelj-brodice/translations/sl/vhf-radio-questions";
import type { ICourseTranslation } from "@/content/voditelj-brodice/translations/types";

const translation: ICourseTranslation = {
	...areas,
	...meta,
	glossary,
	lessons: [
		introLesson,
		...karteNavigacijaLessons,
		...plovneOznakeLessons,
		...svjetlaZnakoviLessons,
		...izbjegavanjeSudaraLessons,
		...meteorologijaLessons,
		...pomorstvoManevriranjeLessons,
		...sigurnostPrvaPomocLessons,
		...propisiLessons,
		...motoristikaLessons,
		...vhfRadioLessons,
	],
	questions: [
		...karteNavigacijaQuestions,
		...plovneOznakeQuestions,
		...svjetlaZnakoviQuestions,
		...izbjegavanjeSudaraQuestions,
		...meteorologijaQuestions,
		...pomorstvoManevriranjeQuestions,
		...sigurnostPrvaPomocQuestions,
		...propisiQuestions,
		...motoristikaQuestions,
		...vhfRadioQuestions,
	],
	studyCards: [
		...cardsQa,
		...cardsTopics,
		...cardsOral,
		...cardsPractical,
		...cardsRadio,
	],
};

export default translation;
