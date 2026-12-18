import { createFileRoute, notFound } from "@tanstack/react-router";
import SampleVisualsPage from "@/features/samples/components/sample-visuals-page";
import { getSampleVisuals } from "@/features/samples/server/sample-visuals.functions";
import hasExtraSegments from "@/lib/has-extra-segments";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_site/pitanja/vizualizacije")({
	loader: ({ context, location }) => {
		if (hasExtraSegments(location.pathname, 2)) {
			throw notFound();
		}

		return getSampleVisuals({ data: context.getLocale() });
	},
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/pitanja/vizualizacije",
			tabTitle: headTranslator(matches, "samples")("tabs.visuals"),
			title: t("sampleVisuals.title"),
			description: t("sampleVisuals.description"),
			noindex: true,
		});
	},
	component: SampleVisualsRoute,
});

function SampleVisualsRoute() {
	const areas = Route.useLoaderData();

	return <SampleVisualsPage areas={areas} />;
}
