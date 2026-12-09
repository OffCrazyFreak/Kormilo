import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { LOCALES } from "@/lib/i18n/locales";

const inputSchema = z.object({
	locale: z.enum(LOCALES),
	area: z.string().min(1).max(60),
});

// The course is large, so it is read on the server and the browser only gets the few questions a page shows.
export const getSampleQuestions = createServerFn({ method: "GET" })
	.validator(inputSchema)
	.handler(async ({ data }) => {
		const { loadCourse } = await import("@/lib/content/load-course");
		const { pickSampleQuestions } = await import(
			"@/lib/content/sample-questions"
		);
		const course = await loadCourse(data.locale);
		const area = course.areas.find((candidate) => candidate.slug === data.area);

		if (!area) {
			return undefined;
		}

		return {
			area: { slug: area.slug, title: area.title, subject: area.subject },
			total: course.questions.filter((question) => question.area === area.slug)
				.length,
			questions: pickSampleQuestions(course.questions, area.slug).map(
				({ id, type, prompt, options, explanation, ruleRef }) => ({
					id,
					type,
					prompt,
					options,
					explanation,
					ruleRef,
				}),
			),
		};
	});
