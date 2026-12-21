import { isDeepStrictEqual } from "node:util";
import { checkFormats } from "./course-formats.mjs";
import "../alias-loader.mjs";
import { checkQuotas, checkTopics } from "./course-topics.mjs";

const { A_SUBJECT_ID, EXAM_SUBJECT_IDS } = await import(
	"@/content/active-course"
);
const { subjectOfArea } = await import("@/lib/content/course-selectors");
const { examPool, questionsForExam } = await import(
	"@/content/active-assessment"
);
const SAMPLE_SEEDS = [1, 2, 42, 100];

function checkDrawCount(ids, eligible, total, label, problems) {
	if (
		ids.length !== total ||
		new Set(ids).size !== total ||
		ids.some((id) => !eligible.has(id))
	) {
		problems.push(
			`${label}: expected ${total} distinct eligible questions. Check the exam draw`,
		);
	}
}

function checkDrawPool(draw, pool, label, problems) {
	const selected = new Set(draw.filter((id) => pool.ids.has(id)));

	if (selected.size !== pool.count) {
		problems.push(
			`${label}/${pool.subject}: expected ${pool.count} questions, got ${selected.size}. Check subject grouping`,
		);
	}

	for (const topic of pool.applicableTopics) {
		const included = topic.questionIds.filter((id) => selected.has(id)).length;

		if (included < topic.perExam) {
			problems.push(
				`${label}/${pool.subject}/recurringTopics/${topic.id}: draw missed quota ${topic.perExam}. Check recurring selection`,
			);
		}
	}
}

function checkDraws(course, scenario, pools, problems) {
	const { level, options, label, count } = scenario;
	const eligible = new Set(pools.flatMap(({ ids }) => [...ids]));

	for (const seed of SAMPLE_SEEDS) {
		const location = `${label}/seed-${seed}`;
		const draw = questionsForExam(course, level, seed, options).map(
			(question) => question.id,
		);
		const repeat = questionsForExam(course, level, seed, options).map(
			(question) => question.id,
		);

		checkDrawCount(draw, eligible, count * pools.length, location, problems);

		if (!isDeepStrictEqual(draw, repeat)) {
			problems.push(
				`${location}: same seed gave a different question order. Check the exam draw`,
			);
		}

		for (const pool of pools) {
			checkDrawPool(draw, pool, location, problems);
		}
	}
}

function subjectsFor(scenario) {
	return scenario.level === "A" ? [A_SUBJECT_ID] : EXAM_SUBJECT_IDS;
}

function poolsFor(course, scenario) {
	const { level, options, label, count } = scenario;
	const normal = examPool(course, level);
	const eligible = examPool(course, level, options);

	return subjectsFor(scenario).map((subject) => {
		function inSubject(question) {
			return level === "A" || subjectOfArea(course, question.area) === subject;
		}
		const ids = new Set(
			eligible.filter(inSubject).map((question) => question.id),
		);
		const normalIds = new Set(
			normal.filter(inSubject).map((question) => question.id),
		);
		// The ordinary pool determines applicability even when an exemption removes every candidate.
		const applicableTopics = course.recurringTopics.filter((topic) =>
			topic.questionIds.some((id) => normalIds.has(id)),
		);

		return {
			subject,
			count,
			ids,
			applicableTopics,
			label: `${label}/${subject}`,
		};
	});
}

function checkScenario(course, scenario, problems) {
	const before = problems.length;
	const pools = poolsFor(course, scenario);

	for (const pool of pools) {
		if (pool.ids.size < pool.count) {
			problems.push(
				`${pool.label}: pool has ${pool.ids.size} distinct eligible questions for ${pool.count} places. Add eligible questions`,
			);
		}

		checkQuotas(pool, problems);
	}

	if (problems.length === before) {
		checkDraws(course, scenario, pools, problems);
	}
}

export function examProblems(course) {
	const problems = [];
	const { A, B } = course.examFormats;
	checkFormats(course.examFormats, problems);
	checkTopics(course, problems);

	if (problems.length > 0) {
		return problems;
	}

	for (const scenario of [
		{ level: "A", options: {}, label: "exam/A", count: A.questions },
		{ level: "B", options: {}, label: "exam/B", count: B.questionsPerSubject },
		{
			level: "B",
			options: { firstAidExempt: true },
			label: "exam/B-first-aid-exempt",
			count: B.questionsPerSubject,
		},
	]) {
		checkScenario(course, scenario, problems);
	}

	return problems;
}
