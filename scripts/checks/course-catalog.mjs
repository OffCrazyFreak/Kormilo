import { isDeepStrictEqual } from "node:util";
import "../alias-loader.mjs";

const {
	A_SUBJECT_ID,
	AREA_SLUGS,
	COURSE_SLUG,
	EXAM_SUBJECT_IDS,
	INTRO_LESSON,
} = await import("@/content/active-course");
const { KNOWN_LESSON_SLUGS, KNOWN_QUESTIONS } = await import(
	"@/features/account/server/known-content.server"
);
const { matchesLevel } = await import("@/lib/content/course-selectors");

const { syncIdSchema, syncProfileSchema } = await import(
	"@/features/account/utils/sync-schema"
);

function checkSyncKeys(ids, schema, name, problems) {
	for (const id of ids) {
		if (!schema.safeParse(id).success) {
			problems.push(
				`${name}/${id}: shorten the ID to fit the sync limit of ${schema.maxLength} characters`,
			);
		}
	}
}

function checkAreaSubjects(areas, problems) {
	for (const { slug, subject } of areas) {
		if (!EXAM_SUBJECT_IDS.includes(subject)) {
			problems.push(
				`areas/${slug}: unknown category B subject "${subject}". Use a declared B subject`,
			);
		}
	}
}

function checkKnownIds(name, known, source, problems) {
	for (const id of new Set([...known, ...source.keys()])) {
		if (known.has(id) !== source.has(id)) {
			problems.push(
				`${name}/${id}: base catalog and server sync disagree. Derive the known IDs from the active base course`,
			);
		}
	}
}

function checkAreaCoverage(course, area, problems) {
	const lessons = course.lessons.filter(
		(lesson) =>
			lesson.area === area.slug && lesson.slug !== course.introLessonSlug,
	);
	const questions = course.questions.filter(
		(question) =>
			question.area === area.slug && question.lesson !== course.introLessonSlug,
	);

	for (const level of ["A", "B"]) {
		const teaches = lessons.some((lesson) => matchesLevel(lesson.level, level));
		const tests = questions.some((question) =>
			matchesLevel(question.level, level),
		);

		if (teaches && !tests) {
			problems.push(
				`areas/${area.slug}: no eligible category ${level} practice questions. Supply questions for each level taught`,
			);
		}
	}
}

function checkIntro(introSlug, lessons, problems) {
	const { slug, area, level } = lessons.get(introSlug) ?? {};
	if (
		!isDeepStrictEqual(
			[slug, area, level],
			[INTRO_LESSON.slug, INTRO_LESSON.area, "common"],
		)
	) {
		problems.push(
			`introLessonSlug: use the registered common lesson "${INTRO_LESSON.slug}" in area "${INTRO_LESSON.area}"`,
		);
	}
}

function checkBaseRegistration(course, problems) {
	if (COURSE_SLUG !== course.slug) {
		problems.push(`slug: expected the registered course slug "${COURSE_SLUG}"`);
	}

	if (
		!isDeepStrictEqual(
			course.areas.map((area) => area.slug),
			[...AREA_SLUGS],
		) ||
		course.areas.some((area, index) => area.order !== index + 1)
	) {
		problems.push(
			`areas: match the registered catalog order (${AREA_SLUGS.join(", ")})`,
		);
	}
}

function checkSubjectLabels(labels, problems) {
	const expected = new Set([A_SUBJECT_ID, ...EXAM_SUBJECT_IDS]);

	if (!isDeepStrictEqual(new Set(Object.keys(labels)), expected)) {
		problems.push(
			"subjectLabels: supply exactly one label for each declared exam subject",
		);
	}
}

export function checkCatalog(course, lessons, questions, problems) {
	checkBaseRegistration(course, problems);
	checkSyncKeys(lessons.keys(), syncIdSchema, "lessons", problems);
	checkSyncKeys(questions.keys(), syncIdSchema, "questions", problems);
	checkSyncKeys(
		course.examOffices.map((office) => office.id),
		syncProfileSchema.shape.examOffice.unwrap(),
		"examOffices",
		problems,
	);
	checkSubjectLabels(course.subjectLabels, problems);
	checkAreaSubjects(course.areas, problems);
	for (const area of course.areas) {
		checkAreaCoverage(course, area, problems);
	}
	checkIntro(course.introLessonSlug, lessons, problems);
	checkKnownIds(
		"questions",
		new Set(KNOWN_QUESTIONS.keys()),
		questions,
		problems,
	);
	checkKnownIds("lessons", KNOWN_LESSON_SLUGS, lessons, problems);
}
