import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import ExamResultPage from "@/features/exam/components/result/exam-result-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

const searchSchema = z.object({
	pregled: z.enum(["pogreske", "sva"]).optional().catch(undefined),
});

export const Route = createFileRoute("/_app/ispit/rezultat/$sessionId")({
	validateSearch: searchSchema,
	head: ({ matches, params }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: `/ispit/rezultat/${params.sessionId}`,
			title: t("examResult.title"),
			description: t("examResult.description"),
			noindex: true,
		});
	},
	component: ExamResultRoute,
});

function ExamResultRoute() {
	const { sessionId } = Route.useParams();
	const { pregled } = Route.useSearch();

	return <ExamResultPage sessionId={sessionId} review={pregled ?? null} />;
}
