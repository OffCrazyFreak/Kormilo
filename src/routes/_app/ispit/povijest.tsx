import { createFileRoute } from "@tanstack/react-router";
import ExamHistoryPage from "@/features/exam/components/history/exam-history-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/ispit/povijest")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/ispit/povijest",
			title: t("examHistory.title"),
			description: t("examHistory.description"),
			noindex: true,
		});
	},
	component: ExamHistoryPage,
});
