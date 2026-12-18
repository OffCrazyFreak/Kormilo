import { createFileRoute, notFound } from "@tanstack/react-router";
import AppNotFoundPage from "@/components/custom/app-shell/app-not-found-page";
import type { IArea } from "@/content/types";
import AreaPage from "@/features/learn/components/area-page";
import { loadAreas } from "@/lib/content/load-course";
import useAreas from "@/lib/content/use-areas";
import hasExtraSegments from "@/lib/has-extra-segments";
import headTranslator from "@/lib/i18n/head-translator";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import pageHead from "@/lib/seo/page-head";

// The small area index keeps the course content out of the main bundle, where route loaders end up.
function findArea(areas: IArea[], slug: string) {
	return areas.find((area) => area.slug === slug);
}

export const Route = createFileRoute("/_app/lekcije/$area/")({
	loader: async ({ params, context, location }) => {
		const area = findArea(await loadAreas(context.getLocale()), params.area);

		if (!area || hasExtraSegments(location.pathname, 2)) {
			throw notFound();
		}

		return { title: area.title, summary: area.summary };
	},
	head: ({ matches, params, loaderData }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: `/lekcije/${params.area}`,
			tabTitle: loaderData?.title,
			title: loaderData
				? t("area.title", { area: loaderData.title })
				: t("area.fallbackTitle"),
			description: loaderData?.summary ?? t("area.fallbackDescription"),
			jsonLd: loaderData
				? [
						breadcrumbJsonLd(
							[
								{ name: t("breadcrumb.learn"), path: "/lekcije" },
								{ name: loaderData.title, path: `/lekcije/${params.area}` },
							],
							t.locale,
						),
					]
				: [],
		});
	},
	notFoundComponent: AppNotFoundPage,
	component: AreaRoute,
});

function AreaRoute() {
	const { area: slug } = Route.useParams();
	const area = findArea(useAreas(), slug);

	return area ? <AreaPage area={area} /> : null;
}
