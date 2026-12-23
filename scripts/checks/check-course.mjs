import { COURSE_SLUG, loadModules } from "../lib-load-content.mjs";
import { checkContentTranslations } from "./check-content-i18n.mjs";
import { answerProblems } from "./course-answers.mjs";
import { identifierProblems } from "./course-identifiers.mjs";

const modules = await loadModules();
const course = modules.base;
const problems = identifierProblems(modules);

if (problems.length > 0) {
	for (const problem of problems) {
		console.error(problem);
	}
	process.exit(1);
}

const { referenceProblems } = await import("./course-references.mjs");
problems.push(...referenceProblems(course));

if (problems.length === 0) {
	const { examProblems } = await import("./course-exams.mjs");
	problems.push(...examProblems(course));
}

problems.push(...answerProblems(course));

if (!checkContentTranslations(modules)) {
	process.exitCode = 1;
}

for (const problem of problems) {
	console.error(`${COURSE_SLUG}: ${problem}`);
}

if (problems.length > 0) {
	process.exitCode = 1;
}

if (!process.exitCode) {
	const checks = course.lessons
		.flatMap((lesson) => lesson.blocks)
		.filter((block) => block.type === "check").length;
	console.log(
		`${COURSE_SLUG}: ${course.areas.length} areas, ${course.lessons.length} lessons, ${course.questions.length} questions, ${course.studyCards.length} cards and ${checks} lesson checks passed validation.`,
	);
}
