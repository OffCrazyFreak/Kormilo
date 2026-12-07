import type {
	ExamLevel,
	ICourse,
	IRecurringTopic,
} from "@/content/course-types";
import type { ExamSubjectId, IQuestion } from "@/content/types";
import { getQuestions, subjectOfArea } from "@/lib/content/course-selectors";
import { seededShuffle } from "@/lib/content/seeded-shuffle";

export interface IExamPoolOptions {
	/** A B candidate with a driving licence is not examined on first aid. */
	firstAidExempt?: boolean;
}

// Lecture 0 questions are about getting the licence, which the exam does not ask.
export function examPool(
	course: ICourse,
	level: ExamLevel,
	{ firstAidExempt = false }: IExamPoolOptions = {},
): IQuestion[] {
	const exempt = new Set(firstAidExempt ? course.firstAidLessonSlugs : []);

	return getQuestions(course, { level }).filter(
		(question) =>
			question.lesson !== course.introLessonSlug &&
			!exempt.has(question.lesson ?? ""),
	);
}

// Each recurring topic puts its share into the draw first, the rest is filled at random, then the whole draw is mixed.
function drawWithRecurring(
	pool: IQuestion[],
	count: number,
	seed: number,
	topics: IRecurringTopic[],
): IQuestion[] {
	const recurring = topics
		.flatMap((topic, index) =>
			seededShuffle(
				pool.filter((question) => topic.questionIds.includes(question.id)),
				seed + 101 * (index + 1),
			).slice(0, topic.perExam),
		)
		.slice(0, count);

	const taken = new Set(recurring.map((question) => question.id));

	const rest = seededShuffle(
		pool.filter((question) => !taken.has(question.id)),
		seed,
	).slice(0, count - recurring.length);

	return seededShuffle([...recurring, ...rest], seed + 7);
}

function questionsForSubject(
	course: ICourse,
	subject: ExamSubjectId,
	seed: number,
	options: IExamPoolOptions,
): IQuestion[] {
	const pool = examPool(course, "B", options).filter(
		(question) => subjectOfArea(course, question.area) === subject,
	);

	return drawWithRecurring(
		pool,
		course.examFormats.B.questionsPerSubject,
		seed,
		course.recurringTopics,
	);
}

// A draws one pool for its single subject; B draws a fixed share per subject, in the order the areas list the subjects. Every draw holds each recurring topic's share.
export function questionsForExam(
	course: ICourse,
	level: ExamLevel,
	seed: number,
	options: IExamPoolOptions = {},
): IQuestion[] {
	if (level === "A") {
		return drawWithRecurring(
			examPool(course, "A", options),
			course.examFormats.A.questions,
			seed,
			course.recurringTopics,
		);
	}

	const subjects = [...new Set(course.areas.map((area) => area.subject))];

	return subjects.flatMap((subject, index) =>
		questionsForSubject(course, subject, seed + index, options),
	);
}
