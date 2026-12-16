import areas from "@/content/voditelj-brodice/translations/hu/areas";
import cardsOral from "@/content/voditelj-brodice/translations/hu/cards-oral";
import cardsPractical from "@/content/voditelj-brodice/translations/hu/cards-practical";
import cardsQa from "@/content/voditelj-brodice/translations/hu/cards-qa";
import cardsRadio from "@/content/voditelj-brodice/translations/hu/cards-radio";
import cardsTopics from "@/content/voditelj-brodice/translations/hu/cards-topics";
import glossary from "@/content/voditelj-brodice/translations/hu/glossary";
import introLesson from "@/content/voditelj-brodice/translations/hu/intro-lesson";
import izbjegavanjeSudaraLessons from "@/content/voditelj-brodice/translations/hu/izbjegavanje-sudara-lessons";
import izbjegavanjeSudaraQuestions from "@/content/voditelj-brodice/translations/hu/izbjegavanje-sudara-questions";
import karteNavigacijaLessons from "@/content/voditelj-brodice/translations/hu/karte-navigacija-lessons";
import karteNavigacijaQuestions from "@/content/voditelj-brodice/translations/hu/karte-navigacija-questions";
import meta from "@/content/voditelj-brodice/translations/hu/meta";
import meteorologijaLessons from "@/content/voditelj-brodice/translations/hu/meteorologija-lessons";
import meteorologijaQuestions from "@/content/voditelj-brodice/translations/hu/meteorologija-questions";
import motoristikaLessons from "@/content/voditelj-brodice/translations/hu/motoristika-lessons";
import motoristikaQuestions from "@/content/voditelj-brodice/translations/hu/motoristika-questions";
import plovneOznakeLessons from "@/content/voditelj-brodice/translations/hu/plovne-oznake-lessons";
import plovneOznakeQuestions from "@/content/voditelj-brodice/translations/hu/plovne-oznake-questions";
import pomorstvoManevriranjeLessons from "@/content/voditelj-brodice/translations/hu/pomorstvo-manevriranje-lessons";
import pomorstvoManevriranjeQuestions from "@/content/voditelj-brodice/translations/hu/pomorstvo-manevriranje-questions";
import propisiLessons from "@/content/voditelj-brodice/translations/hu/propisi-lessons";
import propisiQuestions from "@/content/voditelj-brodice/translations/hu/propisi-questions";
import sigurnostPrvaPomocLessons from "@/content/voditelj-brodice/translations/hu/sigurnost-prva-pomoc-lessons";
import sigurnostPrvaPomocQuestions from "@/content/voditelj-brodice/translations/hu/sigurnost-prva-pomoc-questions";
import svjetlaZnakoviLessons from "@/content/voditelj-brodice/translations/hu/svjetla-znakovi-lessons";
import svjetlaZnakoviQuestions from "@/content/voditelj-brodice/translations/hu/svjetla-znakovi-questions";
import vhfRadioLessons from "@/content/voditelj-brodice/translations/hu/vhf-radio-lessons";
import vhfRadioQuestions from "@/content/voditelj-brodice/translations/hu/vhf-radio-questions";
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
