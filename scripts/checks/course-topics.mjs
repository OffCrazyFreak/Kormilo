import "../alias-loader.mjs";
import { uniqueIds } from "./course-identifiers.mjs";

const { examPool } = await import("@/content/active-assessment");

function checkTopicQuestions(topic, eligible, label, problems) {
	const areas = new Set();

	for (const id of topic.questionIds) {
		const question = eligible.get(id);

		if (!question) {
			problems.push(
				`${label}/${id}: use an existing exam question outside the introduction`,
			);
			continue;
		}

		areas.add(question.area);
	}

	if (areas.size > 1) {
		problems.push(
			`${label}: keep the topic's exam questions in one area. Found ${[...areas].join(", ")}`,
		);
	}
}

function checkTopicCards(topic, cards, label, problems) {
	for (const id of topic.cardIds) {
		if (!cards.has(id)) {
			problems.push(
				`${label}/${id}: unknown study card. Use an existing card ID`,
			);
		}
	}
}

function checkTopicOwnership(ids, owners, topic, label, problems) {
	uniqueIds(ids, label, problems);

	for (const id of ids) {
		const owner = owners.get(id);

		if (owner !== undefined && owner !== topic) {
			problems.push(
				`${label}/${id}: already belongs to recurring topic "${owner}". Assign it to one topic`,
			);
		}

		owners.set(id, topic);
	}
}

function checkQuotaSize(topic, label, problems) {
	if (
		!Number.isSafeInteger(topic.perExam) ||
		topic.perExam < 1 ||
		topic.questionIds.length === 0
	) {
		problems.push(
			`${label}: give the topic a positive integer perExam quota and at least one question`,
		);
	}
}

export function checkTopics(course, problems) {
	const eligible = new Map(
		[...examPool(course, "A"), ...examPool(course, "B")].map((question) => [
			question.id,
			question,
		]),
	);
	const cards = new Set(course.studyCards.map((card) => card.id));
	const questionOwners = new Map();
	const cardOwners = new Map();

	for (const topic of course.recurringTopics) {
		const label = `recurringTopics/${topic.id}`;

		checkQuotaSize(topic, label, problems);
		checkTopicOwnership(
			topic.questionIds,
			questionOwners,
			topic.id,
			`${label}/questionIds`,
			problems,
		);
		checkTopicOwnership(
			topic.cardIds,
			cardOwners,
			topic.id,
			`${label}/cardIds`,
			problems,
		);
		checkTopicQuestions(topic, eligible, label, problems);
		checkTopicCards(topic, cards, label, problems);
	}
}

export function checkQuotas({ ids, applicableTopics, count, label }, problems) {
	const reserved = applicableTopics.reduce(
		(total, topic) => total + topic.perExam,
		0,
	);

	if (reserved >= count) {
		problems.push(
			`${label}: recurring quotas reserve ${reserved} of ${count} places. Lower quotas to leave room for ordinary questions`,
		);
	}

	for (const topic of applicableTopics) {
		const available = topic.questionIds.filter((id) => ids.has(id)).length;

		if (available < topic.perExam) {
			problems.push(
				`${label}/recurringTopics/${topic.id}: quota ${topic.perExam} has only ${available} eligible questions. Add eligible questions or lower perExam`,
			);
		}
	}
}
