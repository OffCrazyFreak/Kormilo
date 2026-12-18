import { createFileRoute, notFound } from "@tanstack/react-router";
import NotFoundPage from "@/components/custom/layout/not-found-page";
import SampleAreaPage from "@/features/samples/components/sample-area-page";
import { getSampleQuestions } from "@/features/samples/server/sample-questions.functions";
import hasExtraSegments from "@/lib/has-extra-segments";
import headTranslator from "@/lib/i18n/head-translator";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_site/pitanja/$area")({
	loader: async ({ params, context, location }) => {
		const samples = await getSampleQuestions({
			data: { locale: context.getLocale(), area: params.area },
		});

		if (!samples || hasExtraSegments(location.pathname, 2)) {
			throw notFound();
		}

		return samples;
	},
	head: ({ matches, params, loaderData }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: `/pitanja/${params.area}`,
			tabTitle: loaderData
				? `${headTranslator(matches, "layout")("footer.samples")} - ${loaderData.area.title}`
				: undefined,
			title: loaderData
				? t("sampleArea.title", { area: loaderData.area.title })
				: t("sampleArea.fallbackTitle"),
			description: loaderData
				? t("sampleArea.description", { area: loaderData.area.title })
				: t("sampleArea.fallbackDescription"),
			jsonLd: loaderData
				? [
						breadcrumbJsonLd(
							[
								{ name: t("samples.breadcrumb"), path: "/pitanja" },
								{
									name: loaderData.area.title,
									path: `/pitanja/${params.area}`,
								},
							],
							t.locale,
						),
					]
				: [],
		});
	},
	notFoundComponent: NotFoundPage,
	component: SampleAreaRoute,
});

function SampleAreaRoute() {
	const { area, total, questions } = Route.useLoaderData();

	return <SampleAreaPage area={area} total={total} questions={questions} />;
}
