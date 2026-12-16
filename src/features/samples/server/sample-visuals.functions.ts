import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { groupBy } from "@/lib/group-by";
import { LOCALES } from "@/lib/i18n/locales";

export const getSampleVisuals = createServerFn({ method: "GET" })
	.validator(z.enum(LOCALES))
	.handler(async ({ data: locale }) => {
		const { loadCourse } = await import("@/lib/content/load-course");
		const course = await loadCourse(locale);

		return course.areas.flatMap(({ slug, title }) => {
			const blocks = course.lessons
				.filter((lesson) => lesson.area === slug)
				.flatMap((lesson) => lesson.blocks)
				.filter((block) => block.type === "visual");
			const visuals = groupBy(blocks, (block) => block.visual);

			if (visuals.size === 0) return [];

			return [
				{
					slug,
					title,
					visuals: Array.from(visuals, ([id, variants]) => {
						const unique = new Map(
							variants.map(({ caption, props }) => [
								JSON.stringify([props ?? {}, caption]),
								{ caption, props },
							]),
						);

						return {
							id,
							variants: Array.from(unique.values()),
						};
					}),
				},
			];
		});
	});
