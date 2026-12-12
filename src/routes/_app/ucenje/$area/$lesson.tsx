import { createFileRoute, notFound } from "@tanstack/react-router";
import AppNotFoundPage from "@/components/custom/app-shell/app-not-found-page";
import type { ICourse } from "@/content/course-types";
import LessonReader from "@/features/learn/components/reader/lesson-reader";
import useCourse from "@/lib/content/course-context";
import { getArea, getLesson } from "@/lib/content/course-selectors";
import { loadCourse } from "@/lib/content/load-course";
import headTranslator from "@/lib/i18n/head-translator";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import pageHead from "@/lib/seo/page-head";

function findLesson(content: ICourse, area: string, slug: string) {
	const lesson = getLesson(content, slug);

	return lesson?.area === area ? lesson : undefined;
}

export const Route = createFileRoute("/_app/ucenje/$area/$lesson")({
	staticData: { immersive: true },
	// Loaders are not code-split, so the course loads lazily here; only the head text goes into the page payload.
	loader: async ({ params, context, location }) => {
		const content = await loadCourse(context.getLocale());
		const lesson = findLesson(content, params.area, params.lesson);

		// Extra segments after the lesson still match this route (loosely), so the address has to be compared.
		const exactPath =
			location.pathname.replace(/\/$/, "") ===
			`/ucenje/${params.area}/${params.lesson}`;

		if (!lesson || !exactPath) {
			throw notFound();
		}

		return {
			title: lesson.title,
			summary: lesson.summary,
			// The intro lesson sits under "propisi" but is shown one level up, so its breadcrumb has no area.
			areaTitle:
				lesson.slug === content.introLessonSlug
					? undefined
					: getArea(content, lesson.area)?.title,
		};
	},
	head: ({ matches, params, loaderData }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: `/ucenje/${params.area}/${params.lesson}`,
			title: loaderData
				? t("lesson.title", { lesson: loaderData.title })
				: t("lesson.fallbackTitle"),
			description: loaderData?.summary ?? t("lesson.fallbackDescription"),
			jsonLd: loaderData
				? [
						breadcrumbJsonLd(
							[
								{ name: t("breadcrumb.learn"), path: "/ucenje" },
								...(loaderData.areaTitle
									? [
											{
												name: loaderData.areaTitle,
												path: `/ucenje/${params.area}`,
											},
										]
									: []),
								{
									name: loaderData.title,
									path: `/ucenje/${params.area}/${params.lesson}`,
								},
							],
							t.locale,
						),
					]
				: [],
		});
	},
	notFoundComponent: AppNotFoundPage,
	component: LessonRoute,
});

function LessonRoute() {
	const course = useCourse();
	const params = Route.useParams();
	const lesson = findLesson(course, params.area, params.lesson);

	return lesson ? <LessonReader key={lesson.slug} lesson={lesson} /> : null;
}
