// The committed answer key makes a changed correct answer fail the check, because a wrong flag repeated in every language is otherwise valid data.
// Run directly (`pnpm answers:confirm`), it lists the differences and records the current answers.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { loadModules, ROOT } from "../lib-load-content.mjs";

const ANSWER_KEY_PATH = `${ROOT}/answer-key.json`;

function readConfirmedAnswers() {
	return existsSync(ANSWER_KEY_PATH)
		? JSON.parse(readFileSync(ANSWER_KEY_PATH, "utf8"))
		: {};
}

function currentAnswers(course) {
	return Object.fromEntries(
		course.questions.map((question) => [
			question.id,
			question.options
				.filter((option) => option.correct)
				.map((option) => option.id)
				.sort()
				.join(","),
		]),
	);
}

function answerChanges(confirmed, current) {
	const ids = new Set([...Object.keys(confirmed), ...Object.keys(current)]);

	return [...ids]
		.filter((id) => confirmed[id] !== current[id])
		.map(
			(id) =>
				`questions/${id}: correct answer ${confirmed[id] ?? "(new question)"} -> ${current[id] ?? "(removed question)"}`,
		);
}

export function answerProblems(course) {
	return answerChanges(readConfirmedAnswers(), currentAnswers(course)).map(
		(change) =>
			`${change} is not confirmed. Check it against the official source, then run pnpm answers:confirm`,
	);
}

if (import.meta.main) {
	const { base } = await loadModules();
	const current = currentAnswers(base);
	const changes = answerChanges(readConfirmedAnswers(), current);

	writeFileSync(ANSWER_KEY_PATH, `${JSON.stringify(current, null, "\t")}\n`);
	console.log(
		changes.length > 0
			? changes.join("\n")
			: "Every correct answer is already confirmed.",
	);
}
