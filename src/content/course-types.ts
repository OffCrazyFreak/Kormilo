import type {
	IArea,
	ILesson,
	IQuestion,
	IStudyCard,
	Level,
} from "@/content/types";

/** The licence category a learner prepares for; content tagged "common" belongs to both. */
export type ExamLevel = Exclude<Level, "common">;

/** One pool of questions scored as a whole (category A). */
export interface IOverallExamFormat {
	questions: number;
	minutes: number;
	passPercent: number;
	perSubject: false;
}

/** A fixed number of questions per exam subject, each subject passed on its own (category B). */
export interface IPerSubjectExamFormat {
	questionsPerSubject: number;
	minutes: number;
	passPerSubject: number;
}

/** A topic the examiners ask about at (nearly) every exam; its questions and cards get a mark and a mock exam always draws some of them. */
export interface IRecurringTopic {
	id: string;
	title: string;
	/** How many of the topic's questions every mock exam contains. */
	perExam: number;
	/** All of the topic's questions come from one area, so a B exam draws them inside one subject. */
	questionIds: string[];
	cardIds: string[];
}

export interface ICourse {
	slug: string;
	title: string;
	/** The "how to get the licence" lesson, shown on its own and kept out of area lists and mock exams. */
	introLessonSlug: string;
	areas: IArea[];
	/** Lecture 0 first, then each area's lessons in area order. */
	lessons: ILesson[];
	questions: IQuestion[];
	studyCards: IStudyCard[];
	recurringTopics: IRecurringTopic[];
	examFormats: {
		A: IOverallExamFormat;
		B: IPerSubjectExamFormat;
	};
}
